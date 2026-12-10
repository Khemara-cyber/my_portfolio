"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Apple-style zoom-out. One word ([data-zo-word]) starts so large it fills
 * the screen, centred, then shrinks into its place in the headline while
 * everything else ([data-zo-rest]) appears around it.
 *
 * The HTML is the end state. Scale and offset are measured from that
 * layout, so the word always lands exactly where it belongs.
 *
 * Text around the word fades with opacity only (never visibility), so the
 * contact section is always readable by screen readers.
 *
 * ≥768px wide and ≥680px tall: pinned for 1.2 viewports, scrubbed 1:1. Phones and short
 * screens (where the pinned stage would clip): unpinned, gentler (1.8× → 1×).
 */
export function ZoomOutScene({ children, className, labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    const q = gsap.utils.selector(root);
    const word = q("[data-zo-word]")[0] as HTMLElement | undefined;
    const stage = q("[data-zo-stage]")[0] as HTMLElement | undefined;
    const rest = q("[data-zo-rest]");
    if (!word || !stage) return;

    // Transform that puts the word in the middle of the stage, filling it.
    // Measured with offset* (layout boxes ignore transforms), so re-measuring
    // on refresh mid-animation never reads the already-scaled word.
    const start = () => {
      let x = 0;
      let y = 0;
      for (let n: HTMLElement | null = word; n && n !== stage; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      const w = word.offsetWidth;
      const h = word.offsetHeight;
      const vw = stage.offsetWidth;
      const vh = Math.min(stage.offsetHeight, window.innerHeight);
      return {
        scale: Math.min((vw * 1.15) / w, (vh * 0.9) / h),
        x: vw / 2 - (x + w / 2),
        y: vh / 2 - (y + h / 2),
      };
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (min-height: 680px)", () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=120%",
            pin: stage,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          word,
          { scale: () => start().scale, x: () => start().x, y: () => start().y, transformOrigin: "50% 50%" },
          { scale: 1, x: 0, y: 0, ease: "power3.inOut", duration: 1 },
        )
        .fromTo(rest, { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.04, duration: 0.25, ease: "power2.out" }, 0.7)
        .to({}, { duration: 0.15 });
    });

    mm.add("(max-width: 767px), (max-height: 679px)", () => {
      // Unpinned (phones, short laptops): the word settles while the rest of the headline fades in.
      gsap
        .timeline({ scrollTrigger: { trigger: root, start: "top 90%", end: "top 20%", scrub: true } })
        .fromTo(word, { scale: 1.8 }, { scale: 1, ease: "none", duration: 1 })
        .fromTo(rest, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.4, stagger: 0.05 }, 0.5);
    });

    return () => mm.revert();
  });

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      {children}
    </section>
  );
}
