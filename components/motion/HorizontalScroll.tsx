"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Pinned horizontal scroll (≥1024px). The section is pinned and the track
 * ([data-hs-track]) moves x: 0 → -(trackWidth − viewportWidth), over exactly
 * that many pixels of scrolling, so the last card stops at the right edge
 * with no extra scroll. Re-measured on resize and refresh.
 *
 * [data-tilt] media rotate in (rotateX 14° → 0, y 40px → 0, opacity 0.6 → 1),
 * from "95%" to "60%" of the screen: horizontally inside the pinned row,
 * vertically when stacked.
 *
 * <1024px or reduced motion: a plain vertical stack, no pin, no tilt.
 */
export function HorizontalScroll({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (!root || reduced) return;
    const q = gsap.utils.selector(root);
    const track = q("[data-hs-track]")[0] as HTMLElement | undefined;
    const tilts = q("[data-tilt]") as HTMLElement[];
    if (!track) return;

    const from = { rotateX: 14, y: 40, opacity: 0.6 };
    const to = { rotateX: 0, y: 0, opacity: 1, ease: "none" };
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      root.dataset.hsReady = "true";
      const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      tilts.forEach((el) =>
        gsap.fromTo(el, from, {
          ...to,
          scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 95%", end: "left 60%", scrub: true },
        }),
      );

      // Keyboard: tabbing to an off-screen card scrolls the page to it.
      const onFocus = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement).closest<HTMLElement>("[data-hs-panel]");
        const st = tween.scrollTrigger;
        if (!panel || !st || distance() === 0) return;
        const p = gsap.utils.clamp(0, 1, (panel.offsetLeft - 48) / distance());
        window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: "instant" });
      };
      root.addEventListener("focusin", onFocus);

      return () => {
        root.removeEventListener("focusin", onFocus);
        delete root.dataset.hsReady;
      };
    });

    mm.add("(max-width: 1023px)", () => {
      tilts.forEach((el) =>
        gsap.fromTo(el, from, { ...to, scrollTrigger: { trigger: el, start: "top 95%", end: "top 60%", scrub: true } }),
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
