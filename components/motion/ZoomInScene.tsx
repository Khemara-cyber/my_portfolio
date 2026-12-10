"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Apple-style zoom-in. Markup comes from the server; this wrapper finds:
 *   [data-zoom-stage]   pinned viewport
 *   [data-zoom-frame]   device frame: scale 0.6 + rounded → full screen
 *   [data-zoom-media]   inner media: slight counter-zoom (parallax depth)
 *   [data-zoom-intro]   heading shown before the zoom, leaves as it grows
 *   [data-zoom-content] text that lands on the full-screen frame
 *
 * Desktop/tablet (≥768px): pinned for 1.3 viewports, scrubbed 1:1 with the
 * scrollbar (no lag). Text fades with opacity only, so it is never hidden
 * from screen readers.
 * Mobile: no pin — the frame simply scales up as it enters.
 * Reduced motion: static end state (already how the HTML renders).
 */
export function ZoomInScene({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const content = q("[data-zoom-content]");
      gsap.set(content, { opacity: 0, y: 24 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=130%",
            pin: q("[data-zoom-stage]")[0],
            scrub: true,
            anticipatePin: 1,
          },
        })
        .fromTo(
          q("[data-zoom-frame]"),
          { scale: 0.6, clipPath: "inset(0% round 28px)" },
          { scale: 1, clipPath: "inset(0% round 0px)", ease: "power2.inOut", duration: 1 },
        )
        .fromTo(q("[data-zoom-media]"), { scale: 1.12 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .to(q("[data-zoom-intro]"), { opacity: 0, y: -32, ease: "power1.in", duration: 0.3 }, 0)
        .to(content, { opacity: 1, y: 0, ease: "power2.out", duration: 0.25, stagger: 0.04 }, 0.75)
        // A short hold on the finished frame before the pin releases.
        .to({}, { duration: 0.15 });
    });

    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(
        q("[data-zoom-frame]"),
        { scale: 0.86 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-zoom-frame]")[0], start: "top bottom", end: "top 30%", scrub: true } },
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
