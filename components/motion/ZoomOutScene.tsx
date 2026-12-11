"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Apple-style zoom-out. Pinned for one screen ("top top" → "+=100%"), scrub:
 *   [data-zo-title]  scale 3 → 1 from its centre
 *   [data-zo-rest]   opacity 0 → 1, y 20px → 0 in the last 30% of the scroll
 * Only opacity and transform change (never visibility or display), so
 * everything stays reachable by keyboard and screen readers.
 * Reduced motion: the end state, still.
 */
export function ZoomOutScene({ children, className, labelledBy, id }: { children: ReactNode; className?: string; labelledBy: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap
        .timeline({
          scrollTrigger: { trigger: root, start: "top top", end: "+=100%", pin: true, scrub: true, anticipatePin: 1 },
        })
        .fromTo(q("[data-zo-title]"), { scale: 3 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .fromTo(q("[data-zo-rest]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: "none", duration: 0.3, stagger: 0.02 }, 0.7);
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
