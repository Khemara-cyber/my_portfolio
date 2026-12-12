"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
} from "motion/react";
import { cn } from "@/lib/utils";

/** Strap length above the clip: long on desktop (it runs off the top of the hero), short on phones. */
const LEN = { lg: 560, sm: 110 };

type Env = "lg" | "lg-touch" | "sm";
const subscribe = (cb: () => void) => {
  const a = window.matchMedia("(min-width: 1024px)");
  const b = window.matchMedia("(pointer: coarse)");
  a.addEventListener("change", cb);
  b.addEventListener("change", cb);
  return () => {
    a.removeEventListener("change", cb);
    b.removeEventListener("change", cb);
  };
};
// Reduced motion, read the same way: the server and the first browser render agree (false), then it updates
const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const getEnv = (): Env =>
  window.matchMedia("(min-width: 1024px)").matches
    ? window.matchMedia("(pointer: coarse)").matches
      ? "lg-touch"
      : "lg"
    : "sm";

/**
 * A card hanging from a lanyard. It drops in on a spring and sways gently.
 * Drag it: the strap stretches and swings with it, the card follows the
 * strap's angle a beat late, and on release it bounces back. Click (or
 * Enter/Space) flips it with an elastic overshoot.
 * - The faces are plain content; a transparent button over the card flips
 *   it. The hidden face is inert and aria-hidden.
 * - Touch: horizontal drag only, so vertical swipes still scroll the page.
 * - Reduced motion: no drop, sway or drag; the flip is instant.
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
  const len = env === "sm" ? LEN.sm : LEN.lg;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const angle = useTransform(() => (-Math.atan2(x.get(), len + y.get()) * 180) / Math.PI);
  const strapLength = useTransform(() => Math.hypot(x.get(), len + y.get()));
  // The card trails the strap a little, so it swings past and settles
  const cardRotate = useSpring(angle, { stiffness: 140, damping: 9, mass: 0.8 });

  const [flipped, setFlipped] = useState(false);
  const dragged = useRef(false);
  const sway = useRef<AnimationPlaybackControls | null>(null);
  const resume = useRef<number | undefined>(undefined);

  const startSway = () => {
    sway.current?.stop();
    sway.current = animate(x, [0, 7, 0, -7, 0], { duration: 7, ease: "easeInOut", repeat: Infinity });
  };

  // Drop in from above, then sway
  useEffect(() => {
    if (reduced) return;
    y.set(-260);
    const drop = animate(y, 0, { type: "spring", stiffness: 85, damping: 8, mass: 0.9 });
    const t = window.setTimeout(startSway, 1400);
    return () => {
      drop.stop();
      window.clearTimeout(t);
      window.clearTimeout(resume.current);
      sway.current?.stop();
    };
    // startSway only touches refs and motion values
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div className={cn("relative mx-auto w-[min(320px,78vw)]", className)}>
      {/* Strap: from far above down to the clip; follows the card */}
      <motion.div
        aria-hidden
        style={{
          height: strapLength,
          rotate: angle,
          x: "-50%",
          top: -len - 14,
          // Only the last stretch above the clip shows; higher up it fades out (clear of the nav and the text)
          maskImage: `linear-gradient(to bottom, transparent ${len - (env === "sm" ? 90 : 120)}px, black ${len - (env === "sm" ? 30 : 40)}px)`,
        }}
        className="absolute left-1/2 w-6 origin-top overflow-hidden rounded-b-sm bg-[linear-gradient(90deg,#0c0c0c,#262626_45%,#0c0c0c)] ring-1 ring-white/5"
      >
        <span className="absolute inset-y-0 inset-x-[3px] border-x border-dashed border-[rgb(255_255_255/0.14)]" />
        <span
          lang="en"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[9px] leading-none tracking-[0.35em] whitespace-nowrap text-[rgb(245_233_216/0.55)] [writing-mode:vertical-rl]"
        >
          {Array.from({ length: 10 }, () => `${strapText} · `).join("")}
        </span>
      </motion.div>

      <motion.div
        drag={reduced ? false : env === "sm" || env === "lg-touch" ? "x" : true}
        dragSnapToOrigin
        dragElastic={0.4}
        dragConstraints={{ left: -150, right: 150, top: -60, bottom: 110 }}
        dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
        onPointerDown={() => (dragged.current = false)}
        onDragStart={() => {
          dragged.current = true;
          sway.current?.stop();
          window.clearTimeout(resume.current);
        }}
        onDragEnd={() => {
          resume.current = window.setTimeout(startSway, 1800);
        }}
        style={{ x, y, touchAction: env === "lg" ? "none" : "pan-y" }}
        className="relative cursor-grab select-none active:cursor-grabbing"
      >
        <motion.div style={{ rotate: cardRotate, transformOrigin: "50% 0" }}>
          {/* Clip */}
          <div aria-hidden className="absolute -top-3.5 left-1/2 z-10 h-7 w-10 -translate-x-1/2 rounded-md bg-[linear-gradient(180deg,#e9e4de,#9c9690)] shadow-[0_4px_10px_rgb(0_0_0/0.45)]">
            <span className="absolute inset-x-2.5 top-1.5 h-2 rounded-full bg-[#3a3533]" />
          </div>

          <div className="group/card relative [perspective:1400px]">
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 12, mass: 0.9 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative aspect-[54/86] w-full rounded-[22px]"
            >
              <div aria-hidden={flipped} inert={flipped} className="absolute inset-0 [backface-visibility:hidden]">
                {front}
              </div>
              <div
                aria-hidden={!flipped}
                inert={!flipped}
                className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
              >
                {back}
              </div>
            </motion.div>
            {/* Click / Enter / Space to flip. Laid over the card (not wrapping it) so the faces stay readable text. */}
            <button
              type="button"
              aria-label={flipped ? toFront : toBack}
              aria-pressed={flipped}
              onClick={() => {
                if (dragged.current) return;
                setFlipped((f) => !f);
              }}
              className="absolute inset-0 z-10 rounded-[22px]"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
