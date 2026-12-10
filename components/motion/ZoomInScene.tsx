"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * The one zoom on the site, kept small: as the screenshot frame
 * ([data-zoom-frame]) scrolls into view it settles from 94% to 100%,
 * scrubbed with the scrollbar. No pinning, so it never holds the page.
 *
 * Phones and reduced motion: no scale; the image is already at rest in the HTML.
 */
export function ZoomInScene({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    const frame = root.querySelector<HTMLElement>("[data-zoom-frame]");
    if (!frame) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        frame,
        { scale: 0.94 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top 90%", end: "top 40%", scrub: true },
        },
      );
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
