"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/** Section labels and titles */
const TITLES = "[data-section-label], main :is(h1, h2).text-section, main h2.text-subsection";
/** Other blocks: cards, timeline rows, capability columns, stats */
const BLOCKS = "main .card, main [data-reveal]";
/** Left alone: the hero (CSS intro) and parts the pinned scenes animate */
const SKIP = "[data-zo-rest], [data-zo-title], [data-no-reveal], #hero-title";

/**
 * True once React has hydrated `n`. A page's own Suspense boundaries can
 * hydrate after this effect runs; styling their server HTML before then
 * makes React report a hydration mismatch, so those nodes are left visible.
 */
const hydrated = (n: Element) => Object.keys(n).some((k) => k.startsWith("__reactFiber$"));

/**
 * Scroll reveals for one page (H), mounted by the template so they re-run
 * on every navigation:
 * - labels and titles: y 24 → 0, opacity and blur(6px) → 0, 500ms
 * - other blocks: y 16 → 0 and opacity, 400ms, 60ms stagger per group
 * Each starts at "top 85%" and plays once. Anything already on screen when
 * the page opens is left as it is (no flash). Reduced motion: a 200ms fade.
 */
export function Reveals({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useScrollScene(root, ({ gsap, ScrollTrigger, reduced }) => {
    const el = root.current!;
    const fold = window.innerHeight * 0.85;
    const pick = (sel: string) =>
      gsap.utils.toArray<HTMLElement>(el.querySelectorAll(sel)).filter((n) => hydrated(n) && !n.closest(SKIP) && n.getBoundingClientRect().top > fold);

    const titles = pick(TITLES);
    const blocks = pick(BLOCKS).filter((n) => !titles.includes(n));
    const ease = "expo.out";

    titles.forEach((n) => {
      gsap.fromTo(
        n,
        reduced ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: reduced ? 0.2 : 0.5,
          ease,
          clearProps: "filter",
          scrollTrigger: { trigger: n, start: "top 85%", once: true },
        },
      );
    });

    if (blocks.length === 0) return;
    gsap.set(blocks, reduced ? { opacity: 0 } : { opacity: 0, y: 16 });
    ScrollTrigger.batch(blocks, {
      start: "top 85%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { opacity: 1, y: 0, duration: reduced ? 0.2 : 0.4, stagger: reduced ? 0 : 0.06, ease, overwrite: true }),
    });
  });

  return (
    <div ref={root} className="contents">
      {children}
    </div>
  );
}
