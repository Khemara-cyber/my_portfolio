"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Paragraph whose words light up as it scrolls through the viewport.
 * Each word has a muted base and an aria-hidden overlay (`[data-hl]`) in
 * the final colour; only the overlay's opacity is scrubbed.
 *
 * Without JS or with reduced motion, overlays stay fully visible.
 */
export function ScrollHighlight({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const el = ref.current;
    if (reduced || !el) return;
    gsap.fromTo(
      el.querySelectorAll("[data-hl]"),
      { opacity: 0 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
      },
    );
  });

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
