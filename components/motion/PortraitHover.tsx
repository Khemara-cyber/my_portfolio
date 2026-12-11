"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useMotionValueEvent, useSpring, useTransform } from "motion/react";

/** Soft, slightly heavy spring: follows the cursor without feeling twitchy */
const FOLLOW = { stiffness: 140, damping: 18, mass: 0.6 };
const FADE = { stiffness: 200, damping: 26 };
/** Max tilt in degrees, and how far the name drifts the other way, in px */
const TILT = 5;
const NAME_SHIFT = 10;

/**
 * Hover on the hero portrait (mouse and trackpad only; nothing on touch or
 * with reduced motion):
 * - the portrait turns gently toward the cursor (up to 5°) and lifts 2.5%
 * - a soft purple light behind it follows the cursor and fades in
 *   (`.hero-spot` in the hero, outside the photo's clipping mask)
 * - the name behind drifts a few px the opposite way, for depth
 * All on springs, transform and opacity only. Leaving eases everything home.
 */
export function PortraitHover({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);

  // Cursor position over the portrait, -0.5 … 0.5 on each axis
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const active = useMotionValue(0);
  const sx = useSpring(px, FOLLOW);
  const sy = useSpring(py, FOLLOW);
  const on = useSpring(active, FADE);

  const rotateY = useTransform(sx, (v) => v * TILT * 2);
  const rotateX = useTransform(sy, (v) => -v * TILT * 1.6);
  const scale = useTransform(on, [0, 1], [1, 1.025]);
  // The name and the light live outside the photo frame (so the frame can't
  // clip the light): drive them through CSS variables on the hero section.
  const sync = () => {
    const el = root.current;
    const hero = el?.closest("section");
    if (!el || !hero) return;
    const f = el.getBoundingClientRect();
    const h = hero.getBoundingClientRect();
    hero.style.setProperty("--name-x", `${-sx.get() * NAME_SHIFT * 2}px`);
    hero.style.setProperty("--name-y", `${-sy.get() * NAME_SHIFT}px`);
    hero.style.setProperty("--spot-x", `${f.left - h.left + (sx.get() + 0.5) * f.width}px`);
    hero.style.setProperty("--spot-y", `${f.top - h.top + (sy.get() + 0.5) * f.height}px`);
    hero.style.setProperty("--spot-o", String(on.get()));
  };
  useMotionValueEvent(sx, "change", sync);
  useMotionValueEvent(sy, "change", sync);
  useMotionValueEvent(on, "change", sync);

  const onEnter = () => {
    enabled.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (enabled.current) active.set(1);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    active.set(0);
  };

  return (
    <div ref={root} onPointerEnter={onEnter} onPointerMove={onMove} onPointerLeave={onLeave} className="absolute inset-0 [perspective:1200px]">
      <motion.div style={{ rotateX, rotateY, scale }} className="absolute inset-0 origin-bottom will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
