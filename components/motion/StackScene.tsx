"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Stacking 3D panels. Each `[data-panel]` inside is sticky (CSS); as the
 * next one slides up over it, the one underneath tips back (rotateX 10°),
 * shrinks to 90% and dims (--dim, globals.css), like cards dropping into a deck. Scrubbed with
 * the scroll (0.3s smoothing).
 * Only from 1024px with motion allowed; otherwise the panels simply stack.
 */
export function StackScene({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useScrollScene(root, ({ gsap, reduced }) => {
    if (reduced || !window.matchMedia("(min-width: 1024px)").matches) return;
    const panels = gsap.utils.toArray<HTMLElement>(root.current!.querySelectorAll("[data-panel]"));
    panels.forEach((panel, i) => {
      const next = panels[i + 1];
      if (!next) return;
      const inner = panel.querySelector<HTMLElement>("[data-panel-inner]") ?? panel;
      gsap.fromTo(
        inner,
        { rotateX: 0, scale: 1, "--dim": 0 },
        {
          rotateX: 10,
          scale: 0.9,
          "--dim": 1,
          ease: "none",
          transformOrigin: "50% 0%",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top top+=120", scrub: 0.3 },
        },
      );
    });
  });

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
