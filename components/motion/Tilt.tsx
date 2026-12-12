"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const SPRING = { stiffness: 180, damping: 20, mass: 0.6 };

/**
 * A card that tilts toward the pointer in 3D (up to `max` degrees), lifts a
 * little toward the viewer and catches a soft glare where the pointer is.
 * Springs back when the pointer leaves. Keyboard focus inside lifts it too.
 * Touch and reduced motion: a flat card, no tilt.
 */
export function Tilt({
  children,
  className,
  inner,
  max = 8,
  lift = 24,
}: {
  children: ReactNode;
  /** Classes for the outer (perspective) box: size and grid placement */
  className?: string;
  /** Classes for the tilting card itself */
  inner?: string;
  max?: number;
  /** translateZ on hover, px */
  lift?: number;
}) {
  const reduced = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const on = useMotionValue(0);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const son = useSpring(on, SPRING);
  const rotateY = useTransform(sx, (v) => v * max);
  const rotateX = useTransform(sy, (v) => -v * max);
  const z = useTransform(son, (v) => v * lift);

  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return;
    const el = card.current!;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x * 2 - 1);
    py.set(y * 2 - 1);
    on.set(1);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
    el.style.setProperty("--go", "1");
  };
  const leave = () => {
    px.set(0);
    py.set(0);
    on.set(0);
    card.current?.style.setProperty("--go", "0");
  };

  return (
    <div className={cn("[perspective:1200px]", className)}>
      <motion.div
        ref={card}
        onPointerMove={move}
        onPointerLeave={leave}
        onFocus={() => !reduced && on.set(0.6)}
        onBlur={leave}
        // Same style on the server and in the browser (reduced motion only stops the pointer from moving it)
        style={{ rotateX, rotateY, z, transformStyle: "preserve-3d" }}
        className={cn("relative h-full will-change-transform", inner)}
      >
        {children}
        <span aria-hidden className="tilt-glare pointer-events-none absolute inset-0 rounded-[inherit]" />
      </motion.div>
    </div>
  );
}
