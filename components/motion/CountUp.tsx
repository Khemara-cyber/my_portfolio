"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";

/**
 * Number that counts up from 0 → value (1.2s, ease-out) the first time it is
 * half in view. The server HTML holds the final value (right without JS,
 * for SEO and screen readers); it only resets to 0 while still off-screen.
 * Reduced motion: the final value, no count.
 */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const armed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && el.getBoundingClientRect().top > window.innerHeight * 0.75) {
      el.textContent = "0";
      armed.current = true;
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el || !armed.current) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <>
      <span ref={ref} aria-hidden className={className} suppressHydrationWarning>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
