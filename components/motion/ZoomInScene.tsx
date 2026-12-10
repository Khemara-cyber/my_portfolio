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
 * Desktop/tablet (≥768px): pinned and scrubbed over ~2.2 viewports.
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
      gsap.set(content, { autoAlpha: 0, y: 40 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=220%",
            pin: q("[data-zoom-stage]")[0],
            scrub: 1,
            anticipatePin: 1,
          },
        })
        .fromTo(
          q("[data-zoom-frame]"),
          { scale: 0.6, clipPath: "inset(0% round 28px)" },
          { scale: 1, clipPath: "inset(0% round 0px)", ease: "power2.inOut", duration: 1 },
        )
        .fromTo(q("[data-zoom-media]"), { scale: 1.12 }, { scale: 1, ease: "none", duration: 1 }, 0)
        .to(q("[data-zoom-intro]"), { autoAlpha: 0, y: -48, ease: "power1.in", duration: 0.35 }, 0)
        .to(content, { autoAlpha: 1, y: 0, ease: "power2.out", duration: 0.35, stagger: 0.06 }, 0.85)
        // Hold the finished frame a moment before the pin releases.
        .to({}, { duration: 0.35 });
    });

    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(
        q("[data-zoom-frame]"),
        { scale: 0.86 },
        { scale: 1, ease: "none", scrollTrigger: { trigger: q("[data-zoom-frame]")[0], start: "top bottom", end: "center center", scrub: true } },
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
