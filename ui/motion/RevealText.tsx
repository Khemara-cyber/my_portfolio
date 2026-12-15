"use client";

import { useRef, type ElementType } from "react";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";

/** On first load, content already on screen is left alone (it's the page). Phones only (see below). */
const onScreenAtLoad = (el: Element) => {
  const r = el.getBoundingClientRect();
  return performance.now() < 3000 && r.top < innerHeight && r.bottom > 0;
};

/**
 * RevealText: a heading whose lines rise out of masks.
 *
 * Desktop (≥1024px): the reveal follows the scroll (scrubbed), starting
 * when the heading is 15% into the screen and done by the time it is
 * ~40% up it; scrolling back reverses it. Phones and tablets: it plays
 * once, 0.5s, 30ms between lines.
 *
 * GSAP SplitText, loaded on demand, split by lines only, re-split on
 * resize (autoSplit). Khmer is never split (no spaces between words; the
 * script would break): the heading is uncovered as one block by a clip.
 * Without JavaScript or with reduced motion: plain, visible text.
 */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  id,
  lang,
  step,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  lang?: string;
  /** ms between lines */
  step?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || reducedMotion()) return;
      const desktop = matchMedia("(min-width: 1024px)").matches;
      // Desktop follows the scroll, so a heading already on screen just
      // shows its final state; only the play-once reveal (phones) skips
      // what's on screen at load. (Measuring "on screen" on desktop also
      // misjudged Home's work heading: before the hero's pin makes room,
      // it sits in the first screen.)
      if (!desktop && onScreenAtLoad(el)) return;
      const scroll = desktop
        ? { trigger: el, start: "top 85%", end: "top 60%", scrub: 0.6 }
        : { trigger: el, start: "top 85%", once: true };
      const timing = desktop ? { ease: "none" } : { duration: 0.5, ease: "out" };
      const khmer = (el.closest("[lang]")?.getAttribute("lang") ?? "").startsWith("km");

      if (khmer) {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)", y: 16 },
          { clipPath: "inset(-20% -5% -20% -5%)", y: 0, ...timing, scrollTrigger: scroll, ...(desktop ? {} : { clearProps: "clipPath,transform" }) },
        );
        return;
      }

      let alive = true;
      import("@/lib/gsap-split").then(
        contextSafe!(({ SplitText }: typeof import("@/lib/gsap-split")) => {
          if (!alive) return;
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "rt-line",
            autoSplit: true,
            onSplit: (self: InstanceType<typeof SplitText>) =>
              gsap.from(self.lines, {
                yPercent: 110,
                ...timing,
                stagger: step ? step / 1000 : desktop ? 0.15 : 0.03,
                scrollTrigger: scroll,
                // Phones: once done, plain text again
                ...(desktop ? {} : { onComplete: () => (split.kill(), split.revert()) }),
              }),
          });
        }),
      );
      return () => {
        alive = false;
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} lang={lang} className={className}>
      {text}
    </Tag>
  );
}
