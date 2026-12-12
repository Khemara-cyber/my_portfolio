"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Hover stage for the hero portrait. With a mouse, the whole stage tilts
 * toward the pointer on a soft spring and writes the pointer position to
 * --px / --py (for a light that follows it). Children react to hover via
 * the `group/portrait` class. Touch and reduced motion: no tilt.
 * The style is the same on the server and in the browser (no hydration
 * mismatch); only the motion values change.
 */
export function PortraitStage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 170, damping: 22, mass: 0.6 };
  const rotateY = useTransform(useSpring(x, spring), (v) => v * 12);
  const rotateX = useTransform(useSpring(y, spring), (v) => v * -10);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--px", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(py * 100).toFixed(1)}%`);
    if (reduced) return;
    x.set(px - 0.5);
    y.set(py - 0.5);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={cn("group/portrait", className)}
    >
      {children}
    </motion.div>
  );
}
