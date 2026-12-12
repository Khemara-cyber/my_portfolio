"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A 3D stage. While it's on screen it writes three CSS variables on itself,
 * eased every frame:
 *   --mx, --my  pointer position, -1…1 from the centre of the window
 *   --sp        scroll progress, 0 when its top is at the top of the screen,
 *               1 when it has scrolled a full screen past
 * Children with `.depth` and a `--z` drift with the pointer (globals.css);
 * anything else can read the variables in its own transform.
 *
 * Pointer motion only for a fine pointer with hover, and never with
 * reduced motion. The loop sleeps when the stage is off screen and once
 * everything has settled.
 */
export function DepthScene({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const target = { x: 0, y: 0, s: 0 };
    const now = { x: 0, y: 0, s: 0 };
    let raf = 0;
    let visible = true;

    const readScroll = () => {
      const r = el.getBoundingClientRect();
      target.s = Math.min(1, Math.max(0, -r.top / window.innerHeight));
    };

    const tick = () => {
      raf = 0;
      const k = 0.09;
      now.x += (target.x - now.x) * k;
      now.y += (target.y - now.y) * k;
      now.s += (target.s - now.s) * 0.2;
      el.style.setProperty("--mx", now.x.toFixed(4));
      el.style.setProperty("--my", now.y.toFixed(4));
      el.style.setProperty("--sp", now.s.toFixed(4));
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) + Math.abs(target.s - now.s) > 0.0005;
      if (moving && visible) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      wake();
    };
    const onScroll = () => {
      readScroll();
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(el);

    if (!reduced) {
      readScroll();
      wake();
      window.addEventListener("scroll", onScroll, { passive: true });
      if (fine) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} data-depth-scene className={cn("stage-3d", className)} style={style}>
      {children}
    </div>
  );
}
