"use client";

import { useRef } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";
import { cn } from "@/lib/utils";

import type { Token } from "@/lib/text";

/**
 * Paragraph whose words light up (muted → full: opacity 0.5 → 1, key words
 * 0.85 → 1 so they stay readable) as they pass the middle of the screen:
 * start "top 80%", end "bottom 50%", scrub 0.3.
 * Words are whole words or phrases, never single characters (Khmer
 * combining marks must stay with their base letter). Emphasised words end
 * in the accent colour. Without JS or with reduced motion: fully shown.
 */
export function ScrollHighlight({ words, className }: { words: Token[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const el = ref.current;
    if (reduced || !el) return;
    gsap.fromTo(
      el.querySelectorAll("[data-word]"),
      { opacity: (_: number, n: HTMLElement) => (n.dataset.em !== undefined ? 0.85 : 0.5) },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.3 },
      },
    );
  });

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-word data-em={w.emphasis ? "" : undefined} className={cn(w.emphasis && "text-accent-ink")}>
            {w.text}
          </span>
          {i < words.length - 1 && !words[i + 1].joinPrev && " "}
        </span>
      ))}
    </p>
  );
}
