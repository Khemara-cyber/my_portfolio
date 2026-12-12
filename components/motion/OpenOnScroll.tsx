"use client";

import { useRef, type ReactNode } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";

/**
 * Scrubs a CSS variable `--open` from 0 to 1 on itself while it scrolls
 * from 85% of the screen up to the middle (0.3s smoothing). Children use
 * it in their transforms. Reduced motion: --open is simply 1.
 */
export function OpenOnScroll({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useScrollScene(root, ({ gsap, reduced }) => {
    const el = root.current!;
    if (reduced) {
      el.style.setProperty("--open", "1");
      return;
    }
    gsap.fromTo(
      el,
      { "--open": 0 },
      { "--open": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "center 55%", scrub: 0.3 } },
    );
  });

  return (
    <div ref={root} className={className} style={{ "--open": 1 } as React.CSSProperties}>
      {children}
    </div>
  );
}
