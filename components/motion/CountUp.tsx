"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

/**
 * Number that counts up from 0 the first time it scrolls into view.
 * Server HTML holds the final value (correct without JS and for SEO);
 * the count only starts from 0 if the number is still off-screen.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const armed = useRef(false);

  // Arm: reset to 0 only when it's below the fold and motion is allowed.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && el.getBoundingClientRect().top > window.innerHeight) {
      el.textContent = "0";
      armed.current = true;
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || !armed.current) return;
    const controls = animate(0, value, {
      duration: 0.7,
      ease: EASE_OUT,
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  // Screen readers get the final value only, never the in-between numbers.
  return (
    <>
      <span ref={ref} aria-hidden className={className} suppressHydrationWarning>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
