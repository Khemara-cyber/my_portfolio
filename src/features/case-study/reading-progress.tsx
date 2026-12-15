"use client";

import { useRef } from "react";
import { gsap, reducedMotion, useGSAP } from "@/lib/gsap";

/**
 * A thin red line under the header that fills (scaleX) as you read the
 * case study, scrubbed to the scroll. When the header slides away, the
 * line moves up with it (html[data-nav]). Decorative; hidden until GSAP
 * has set it up, and not shown with reduced motion (no scrubbing).
 */
export function ReadingProgress({ target }: { target: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    const article = document.querySelector(target);
    if (!el || !article || reducedMotion()) return;
    gsap.set(el, { opacity: 1, scaleX: 0 });
    gsap.to(el, { scaleX: 1, ease: "none", scrollTrigger: { trigger: article, start: "top top", end: "bottom bottom", scrub: true } });
  });

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-(--nav-h) z-(--z-nav) h-0.5 origin-left bg-accent opacity-0 transition-[translate] duration-(--dur-small) ease-out [html[data-nav=hidden]_&]:-translate-y-(--nav-h)"
    />
  );
}
