"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Apple-style zoom-in. The wrapper finds:
 *   [data-zoom-stage]  the pinned viewport (100svh)
 *   [data-zoom-frame]  the mockup: scale 0.7 → 1, radius 24px → 0
 * ≥768px: pinned from "top top" for one screen ("+=100%"), scrub 0.3.
 * Phones: no pin; the mockup is a normal 16:10 frame.
 * Reduced motion: the end state, still.
 */
export function ZoomInScene({ children, className, labelledBy, id }: { children: ReactNode; className?: string; labelledBy: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        q("[data-zoom-frame]"),
        { scale: 0.72, clipPath: "inset(0% round 24px)" },
        {
          scale: 1,
          clipPath: "inset(0% round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: q("[data-zoom-stage]")[0],
            start: "top top",
            end: "+=100%",
            pin: true,
            scrub: 0.3,
            anticipatePin: 1,
          },
        },
      );
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
