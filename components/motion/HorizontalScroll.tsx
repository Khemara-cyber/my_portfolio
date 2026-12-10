"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";
import { pad } from "@/lib/utils";

/**
 * Pinned horizontal scroll (≥1024px). Server markup provides:
 *   [data-hs-track]     the row that moves on x
 *   [data-hs-panel]     panels (keyboard focus scrolls to them)
 *   [data-hs-project]   counted panels for the "01 / 03" readout
 *   [data-tilt]         media that rotates rotateX 10° → 0 as it enters, done
 *                       by the time it is 30% into the screen
 *   [data-hs-progress]  hairline progress bar (scaleX)
 *   [data-hs-count]     current index text
 *
 * Below 1024px — or with reduced motion at any width — the panels stack
 * vertically (the tilt only runs when motion is allowed).
 * Until JS takes over, the stage scrolls natively on x (no dead content).
 */
export function HorizontalScroll({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, ScrollTrigger, reduced }) => {
    const root = ref.current;
    if (!root) return;
    const q = gsap.utils.selector(root);
    const track = q("[data-hs-track]")[0] as HTMLElement | undefined;
    const projects = q("[data-hs-project]") as HTMLElement[];
    const tilts = q("[data-tilt]") as HTMLElement[];
    const progress = q("[data-hs-progress]")[0] as HTMLElement | undefined;
    const count = q("[data-hs-count]")[0] as HTMLElement | undefined;
    if (!track) return;

    const mm = gsap.matchMedia();

    // Reduced motion: no pinned sideways travel. The section's horizontal
    // layout is motion-safe only, so it stacks like the phone layout.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      root.dataset.hsReady = "true";
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      // The pin lasts as long as the row overflows, but never more than 1.5 screens:
      // a long row simply moves a little faster than the wheel.
      const pinLength = () => Math.min(distance(), window.innerHeight * 1.5);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${pinLength()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate(self) {
            if (progress) progress.style.transform = `scaleX(${self.progress})`;
            if (!count) return;
            // Index of the project panel whose left edge has passed mid-screen
            const x = self.progress * distance() + window.innerWidth / 2;
            const i = projects.filter((p) => p.offsetLeft <= x).length;
            count.textContent = pad(Math.max(1, Math.min(projects.length, i)));
          },
        },
      });

      {
        tilts.forEach((el) =>
          gsap.fromTo(
            el,
            { rotateX: 10, yPercent: 3 },
            {
              rotateX: 0,
              yPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 100%", end: "left 70%", scrub: true },
            },
          ),
        );
      }

      // Keyboard: tabbing into an off-screen panel scrolls the page to it.
      const onFocus = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement).closest<HTMLElement>("[data-hs-panel]");
        const st = tween.scrollTrigger;
        if (!panel || !st || distance() === 0) return;
        const p = gsap.utils.clamp(0, 1, panel.offsetLeft / distance());
        window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: "instant" });
      };
      root.addEventListener("focusin", onFocus);

      return () => {
        root.removeEventListener("focusin", onFocus);
        delete root.dataset.hsReady;
      };
    });

    mm.add("(max-width: 1023px)", () => {
      if (reduced) return;
      tilts.forEach((el) =>
        gsap.fromTo(
          el,
          { rotateX: 10 },
          { rotateX: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 70%", scrub: true } },
        ),
      );
    });

    ScrollTrigger.refresh();
    return () => mm.revert();
  });

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
