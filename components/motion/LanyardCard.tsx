"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Strap length above the clip. On desktop it's fitted to the space above the card once measured. */
const LEN = { lg: 220, sm: 110 };
/** Rope points (more = smoother curve) */
const SEG = 14;
/** Physics, per 60 Hz step: gravity (px/step²), air damping, constraint passes */
const GRAVITY = 0.6;
const DAMP = 0.984;
const PASSES = 18;
/** The card is heavier than the strap (inverse mass) */
const CARD_INV = 0.22;
const MAX_SPEED = 42;
/** The lamp's reflection when the card faces you: band direction (deg) and position along it (%) */
const LA0 = 135;
const LP0 = 34;

type Env = "lg" | "lg-touch" | "sm";
const LG = "(min-width: 1024px)";
const COARSE = "(pointer: coarse)";
const subscribe = (cb: () => void) => {
  const a = window.matchMedia(LG);
  const b = window.matchMedia(COARSE);
  a.addEventListener("change", cb);
  b.addEventListener("change", cb);
  return () => {
    a.removeEventListener("change", cb);
    b.removeEventListener("change", cb);
  };
};
const getEnv = (): Env =>
  window.matchMedia(LG).matches ? (window.matchMedia(COARSE).matches ? "lg-touch" : "lg") : "sm";

// Reduced motion, read so the server and the first browser render agree (false), then it updates
const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type P = { x: number; y: number; px: number; py: number; inv: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const f1 = (v: number) => v.toFixed(1);

/** Rope points → a smooth SVG path (quadratic curves through the midpoints) */
function ropePath(pts: P[]) {
  let d = `M${f1(pts[0].x)} ${f1(pts[0].y)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    d += `Q${f1(a.x)} ${f1(a.y)} ${f1((a.x + b.x) / 2)} ${f1((a.y + b.y) / 2)}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${f1(last.x)} ${f1(last.y)}`;
}

const restPath = (len: number) => `M0 ${-len}L0 0`;

/**
 * A badge hanging from a simulated lanyard.
 * - The strap is a Verlet rope: it bends, goes slack when you lift the card
 *   and pulls taut when you drag it away. The name runs along it.
 * - Grab the card anywhere and throw it: it keeps its momentum, swings,
 *   and twists in 3D with its speed. A light breeze keeps it moving.
 * - With a mouse it leans a little toward the cursor.
 * - Light comes from a fixed lamp and the card reflects it: the reflection glides with
 *   the cursor (your viewpoint) and as the card turns (swing, twist, flip). Left alone,
 *   the card slowly turns on its strap, so the reflection drifts. The faces read --la/--lp (band direction and
 *   position; --lab/--lpb for the mirrored back) and --g (strength).
 *   (where the light is and how strong) for their glare and foil.
 * - Click, Enter or Space flips it (a transparent button over the card).
 *   The hidden face is inert and aria-hidden.
 * - Touch: vertical swipes still scroll the page (touch-action: pan-y).
 * - Reduced motion: no physics; a straight strap and an instant flip.
 * - The loop runs only while the card is on screen and writes straight to
 *   the DOM, so React doesn't re-render per frame.
 */
export function LanyardCard({
  front,
  back,
  strapText,
  toBack,
  toFront,
  className,
}: {
  front: ReactNode;
  back: ReactNode;
  strapText: string;
  toBack: string;
  toFront: string;
  className?: string;
}) {
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCE).matches, () => false);
  const env = useSyncExternalStore(subscribe, getEnv, () => "lg" as Env);
  // Distance from the top of the page to the clip (layout, ignoring transforms)
  const [space, setSpace] = useState<number | null>(null);
  // Desktop: the strap starts just under the nav, so its whole curve shows
  const len = env === "sm" ? LEN.sm : space ? clamp(space - 40, 160, 480) : LEN.lg;
  // How much strap above the clip is visible (the rest fades out, clear of the nav)
  const reach = env === "sm" ? 90 : space ? clamp(space - 110, 30, len) : 120;

  const [flipped, setFlipped] = useState(false);
  const flippedRef = useRef(false);
  const dragged = useRef(false);

  const root = useRef<HTMLDivElement>(null);
  const rig = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const flip = useRef<HTMLDivElement>(null);
  const strap = useRef<SVGGElement>(null);

  useEffect(() => {
    flippedRef.current = flipped;
  }, [flipped]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // offsetTop, not getBoundingClientRect: the hero's entrance and scroll effects transform it
    const measure = () => {
      let top = 0;
      for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
      setSpace(top);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    const rigEl = rig.current;
    const tiltEl = tilt.current;
    const flipEl = flip.current;
    const paths = strap.current?.querySelectorAll("path");
    if (!el || !rigEl || !tiltEl || !flipEl || !paths) return;

    const rest = len / SEG;
    const pts: P[] = Array.from({ length: SEG + 1 }, (_, i) => {
      const y = -len + i * rest;
      return { x: 0, y, px: 0, py: y, inv: i === 0 ? 0 : i === SEG ? CARD_INV : 1 };
    });
    const card = pts[SEG];
    // A push to the side, so it swings in on load from where the server drew it (no jump)
    card.px = card.x + (env === "sm" ? 4 : 11);

    let ang = 0, angV = 0; // swing (deg)
    let tw = 0, twV = 0; // twist around the vertical axis
    let fl = flippedRef.current ? 180 : 0, flV = 0; // flip
    let tx = 0, ty = 0; // lean toward the cursor
    let eyeX = 0, eyeY = 0, eyeXV = 0, eyeYV = 0; // where you look from (the cursor), with a little lag
    let lpF = LP0, lpB = LP0, la = LA0, g = 0.75; // the lamp's reflection (see below)
    let hover: { x: number; y: number } | null = null;
    let drag: { id: number; ox: number; oy: number; tx: number; ty: number; sx: number; sy: number; live: boolean } | null = null;
    let calmUntil = 0; // no breeze right after a throw
    let t = 0;

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: e.clientX - (r.left + r.width / 2), y: e.clientY - r.top };
    };

    const step = () => {
      t += 1 / 60;
      const breeze =
        drag?.live || performance.now() < calmUntil
          ? 0
          : (Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9 + 1) * 0.25) * (env === "sm" ? 0.012 : 0.03);

      for (let i = 1; i <= SEG; i++) {
        const p = pts[i];
        if (i === SEG && drag?.live) {
          p.px = p.x;
          p.py = p.y;
          p.x = drag.tx;
          p.y = drag.ty;
          continue;
        }
        let vx = (p.x - p.px) * DAMP;
        let vy = (p.y - p.py) * DAMP;
        const s = Math.hypot(vx, vy);
        if (s > MAX_SPEED) {
          vx *= MAX_SPEED / s;
          vy *= MAX_SPEED / s;
        }
        p.px = p.x;
        p.py = p.y;
        p.x += vx + (i === SEG ? breeze : 0);
        p.y += vy + GRAVITY;
      }

      card.inv = drag?.live ? 0 : CARD_INV;
      for (let k = 0; k < PASSES; k++) {
        for (let i = 0; i < SEG; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.0001;
          const w = a.inv + b.inv;
          if (!w) continue;
          const diff = (d - rest) / d / w;
          a.x += dx * diff * a.inv;
          a.y += dy * diff * a.inv;
          b.x -= dx * diff * b.inv;
          b.y -= dy * diff * b.inv;
        }
      }

      // The card turns with the strap only while it's pulled taut (slack, it stays upright), a beat late
      const prev = pts[SEG - 1];
      const taut = clamp((Math.hypot(card.x, card.y + len) / len - 0.82) / 0.16, 0, 1);
      const target = clamp((-Math.atan2(card.x - prev.x, card.y - prev.y) * 180) / Math.PI, -36, 36) * taut * taut * (3 - 2 * taut);
      angV = (angV + (target - ang) * 0.09) * 0.82;
      ang += angV;
      // Twist with sideways speed. Left alone it slowly turns back and forth on the strap, like a real badge.
      const vx = card.x - card.px;
      const idle = drag?.live ? 0 : (Math.sin(t * 0.42) * 5 + Math.sin(t * 1.07 + 2) * 1.8) * (env === "sm" ? 0.6 : 1);
      twV = (twV + (clamp(-vx * 1.8 + idle, -42, 42) - tw) * 0.05) * 0.86;
      tw += twV;
      // Flip on a spring, with a little overshoot
      flV = (flV + ((flippedRef.current ? 180 : 0) - fl) * 0.06) * 0.8;
      fl += flV;
      // Lean toward the cursor
      const leaning = hover && !drag?.live;
      tx += ((leaning ? (0.5 - hover!.y) * 10 : 0) - tx) * 0.08;
      ty += ((leaning ? (hover!.x - 0.5) * 12 : 0) - ty) * 0.08;
      // The lamp stays put (up and to the left) and the card reflects it, like glossy plastic:
      // - the cursor is your eye: move it and the reflection glides the same way, a beat late,
      //   right across the card from corner to corner
      // - the card turning (twist, flip) slides it too, and the swing turns the band the
      //   other way (it's fixed on screen, not on the card)
      eyeXV = (eyeXV + ((leaning ? hover!.x - 0.5 : 0) - eyeX) * 0.045) * 0.84;
      eyeYV = (eyeYV + ((leaning ? hover!.y - 0.5 : 0) - eyeY) * 0.045) * 0.84;
      eyeX += eyeXV;
      eyeY += eyeYV;
      const turn = tw + fl; // front face; the back faces you at 180
      const view = (eyeX * 1.2 + eyeY * 0.8) * 60;
      la = LA0 - ang;
      lpF = LP0 + view - turn * 3.2;
      lpB = LP0 + view - (turn - 180) * 3.2;
      g = 0.8 + 0.2 * Math.min(1, Math.hypot(eyeX, eyeY) * 2 + Math.abs(tw) / 14);
    };

    const render = () => {
      const d = ropePath(pts);
      paths.forEach((p) => p.setAttribute("d", d));
      rigEl.style.transform = `translate3d(${card.x.toFixed(2)}px, ${card.y.toFixed(2)}px, 0) rotate(${ang.toFixed(2)}deg)`;
      tiltEl.style.transform = `perspective(1300px) rotateX(${tx.toFixed(2)}deg) rotateY(${(ty + tw).toFixed(2)}deg)`;
      flipEl.style.transform = `rotateY(${fl.toFixed(2)}deg)`;
      tiltEl.style.setProperty("--la", `${f1(la)}deg`);
      // The back is mirrored: its band runs the other way
      tiltEl.style.setProperty("--lab", `${f1(-la)}deg`);
      tiltEl.style.setProperty("--lp", `${f1(lpF)}%`);
      tiltEl.style.setProperty("--lpb", `${f1(lpB)}%`);
      tiltEl.style.setProperty("--g", g.toFixed(3));
    };

    let raf = 0;
    let last = 0;
    let acc = 0;
    const frame = (now: number) => {
      acc += Math.min(100, last ? now - last : 16.67);
      last = now;
      while (acc >= 16.67) {
        step();
        acc -= 16.67;
      }
      render();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(el);

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const p = local(e);
      dragged.current = false;
      drag = { id: e.pointerId, ox: p.x - card.x, oy: p.y - card.y, tx: card.x, ty: card.y, sx: e.clientX, sy: e.clientY, live: false };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const r = tiltEl.getBoundingClientRect();
        hover = { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) };
      }
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.live) {
        if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return;
        drag.live = true;
        dragged.current = true;
        rigEl.setPointerCapture(e.pointerId);
        el.dataset.dragging = "";
      }
      const p = local(e);
      let x = p.x - drag.ox;
      let y = p.y - drag.oy;
      // The strap doesn't stretch: keep the card within its reach of the anchor
      const dy = y + len;
      const dist = Math.hypot(x, dy);
      if (dist > len) {
        x = (x / dist) * len;
        y = (dy / dist) * len - len;
      }
      // …and on screen, below the nav
      const r = el.getBoundingClientRect();
      drag.tx = clamp(x, 12 - r.left, window.innerWidth - 12 - r.right);
      drag.ty = Math.max(y, 10 - reach);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.live) calmUntil = performance.now() + 2200;
      drag = null;
      delete el.dataset.dragging;
      if (rigEl.hasPointerCapture(e.pointerId)) rigEl.releasePointerCapture(e.pointerId);
    };
    const onLeave = () => (hover = null);
    // No native image/text drag: it would cancel the pointer
    const noNative = (e: Event) => e.preventDefault();

    rigEl.addEventListener("pointerdown", onDown);
    rigEl.addEventListener("pointermove", onMove);
    rigEl.addEventListener("pointerup", onUp);
    rigEl.addEventListener("pointercancel", onUp);
    rigEl.addEventListener("pointerleave", onLeave);
    rigEl.addEventListener("dragstart", noNative);

    return () => {
      stop();
      io.disconnect();
      rigEl.removeEventListener("pointerdown", onDown);
      rigEl.removeEventListener("pointermove", onMove);
      rigEl.removeEventListener("pointerup", onUp);
      rigEl.removeEventListener("pointercancel", onUp);
      rigEl.removeEventListener("pointerleave", onLeave);
      rigEl.removeEventListener("dragstart", noNative);
      rigEl.style.transform = "";
      tiltEl.style.transform = "";
      flipEl.style.transform = "";
      paths.forEach((p) => p.setAttribute("d", restPath(len)));
    };
  }, [reduced, env, len, reach]);

  const top = -len - 40;
  const height = len + 80;
  const width = len * 2 + 200;
  const band = env === "sm" ? 20 : 24;
  const rest = restPath(len);

  return (
    <div ref={root} className={cn("group/badge relative mx-auto w-[min(320px,78vw)]", className)}>
      {/* Strap: one curve drawn as stitching, band and sheen, with the name running along it */}
      <svg
        aria-hidden
        className="pointer-events-none absolute left-1/2"
        style={{
          top,
          width,
          height,
          marginLeft: -width / 2,
          // Hidden up high (clear of the nav); fades in over the last stretch above the clip
          maskImage: `linear-gradient(to bottom, transparent ${40 + len - reach}px, black ${40 + len - reach + 60}px)`,
        }}
        viewBox={`${-width / 2} ${top} ${width} ${height}`}
      >
        <g ref={strap} fill="none">
          <path d={rest} stroke="rgb(255 255 255 / 0.2)" strokeWidth={band} strokeDasharray="3 3" />
          <path d={rest} stroke="#0d0d0d" strokeWidth={band - 3} />
          <path d={rest} stroke="rgb(255 255 255 / 0.05)" strokeWidth={(band - 3) / 2.4} />
          <path id="badge-strap" d={rest} />
        </g>
        <text lang="en" fill="rgb(245 233 216 / 0.5)" className="font-mono" fontSize={env === "sm" ? 8 : 9} letterSpacing="3.2" dominantBaseline="central">
          <textPath href="#badge-strap">{Array.from({ length: env === "sm" ? 2 : 9 }, () => `${strapText} · `).join("")}</textPath>
        </text>
      </svg>

      {/* Keeps the card's place in the layout; the rig moves inside it */}
      <div className="relative aspect-[54/86] w-full">
        <div
          ref={rig}
          style={{ touchAction: env === "lg" ? "none" : "pan-y", transformOrigin: "50% 0" }}
          className="absolute inset-0 cursor-grab select-none group-data-[dragging]/badge:cursor-grabbing"
        >
          {/* Clip */}
          <div
            aria-hidden
            className="absolute -top-3.5 left-1/2 z-20 h-7 w-10 -translate-x-1/2 rounded-md bg-[linear-gradient(180deg,#f1ede8,#a39d97_60%,#7d7873)] shadow-[0_4px_10px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.8)]"
          >
            <span className="absolute inset-x-2.5 top-1.5 h-2 rounded-full bg-[#2d2927] shadow-[inset_0_1px_2px_rgb(0_0_0/0.8)]" />
          </div>

          <div ref={tilt} data-badge className="relative size-full" style={{ transformStyle: "preserve-3d" }}>
            <div
              ref={flip}
              style={{ transformStyle: "preserve-3d", transform: reduced && flipped ? "rotateY(180deg)" : undefined }}
              // The faces take no pointer events: inside a 3D context z-index doesn't decide what's hit, so the button gets them
              className="pointer-events-none relative size-full"
            >
              <div aria-hidden={flipped} inert={flipped} className="absolute inset-0 [backface-visibility:hidden]">
                {front}
              </div>
              <div
                aria-hidden={!flipped}
                inert={!flipped}
                className="badge-back absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                {back}
              </div>
            </div>
            {/* Click / Enter / Space to flip. Over the card, not wrapping it, so the faces stay readable text. */}
            <button
              type="button"
              aria-label={flipped ? toFront : toBack}
              aria-pressed={flipped}
              onClick={() => {
                if (dragged.current) return;
                setFlipped((f) => !f);
              }}
              className="absolute inset-0 z-10 rounded-[24px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
