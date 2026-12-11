"use client";

import { useRef } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";
import { cn } from "@/lib/utils";

import type { Token } from "@/lib/text";

/**
 * Paragraph whose words light up (opacity 0.25 → 1) as they pass the
 * middle of the screen: start "top 80%", end "bottom 50%", scrub.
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
      { opacity: 0.25 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
      },
    );
  });

  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-word className={cn(w.emphasis && "text-accent-ink")}>
            {w.text}
          </span>
          {i < words.length - 1 && !words[i + 1].joinPrev && " "}
        </span>
      ))}
    </p>
  );
}
