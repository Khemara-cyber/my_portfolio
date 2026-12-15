"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Home's projects as a sticky card stack (desktop ≥1024px only).
 *
 * Each [data-panel] (title + mockup) sticks; the next one slides up over
 * it like a sheet, and as it does the one underneath scales to 0.94 and
 * dims to 50%. While a panel is on screen, the UI inside its mockup drifts
 * up ~40px with the scroll ([data-drift]). All scrubbed, so the scroll
 * drives it.
 *
 * Panels taller than the screen stick by their bottom edge, so nothing of
 * them is ever cut off. Phones, tablets and reduced motion: normal flow
 * (the CSS sticky only applies once --stick is set here).
 */
export function WorkStack({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const root = ref.current!;
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
        const nav = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 72;
        // Where each panel sticks: under the navbar, or by its bottom if it's taller than the screen
        const stick = (p: HTMLElement) => Math.min(nav() + 16, innerHeight - p.offsetHeight - 24);
        const place = () => panels.forEach((p) => p.style.setProperty("--stick", `${stick(p)}px`));
        place();

        panels.forEach((panel, i) => {
          const drift = panel.querySelector("[data-drift]");
          if (drift) {
            gsap.fromTo(drift, { y: 0 }, { y: -40, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom top", scrub: true } });
          }
          if (i === 0) return;
          const under = panels[i - 1];
          gsap.fromTo(
            under,
            { scale: 1, opacity: 1 },
            {
              scale: 0.94,
              opacity: 0.5,
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: { trigger: panel, start: "top bottom", end: () => `top ${stick(panel)}px`, scrub: true, invalidateOnRefresh: true },
            },
          );
        });

        window.addEventListener("resize", place);
        return () => {
          window.removeEventListener("resize", place);
          panels.forEach((p) => p.style.removeProperty("--stick"));
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-stack className={className}>
      {children}
    </div>
  );
}
