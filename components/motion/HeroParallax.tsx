"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Hero photo parallax (A): the image layer drifts yPercent 0 → 10 while
 * the hero scrolls out (scrub). Off with reduced motion.
 */
export function HeroParallax({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useScrollScene(root, ({ gsap, reduced }) => {
    if (reduced) return;
    const layer = root.current!.querySelector("[data-parallax]");
    const hero = root.current!.closest("section");
    if (!layer || !hero) return;
    gsap.fromTo(
      layer,
      { yPercent: 0 },
      { yPercent: 10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } },
    );
  });

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
