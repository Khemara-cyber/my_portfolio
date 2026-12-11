"use client";

import { createContext, useContext, useEffect, useRef, type ReactNode, type RefObject } from "react";
import type Lenis from "lenis";

const LenisContext = createContext<RefObject<Lenis | null>>({ current: null });

/** Ref to the Lenis instance. `current` is null on touch / reduced motion. */
export function useLenis() {
  return useContext(LenisContext);
}

/** Jump to top without animation — used after route changes. */
export function resetScroll(lenis: Lenis | null) {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/**
 * Light smooth scrolling (Lenis, lerp 0.12). Desktop pointers only and
 * never with reduced motion; touch keeps native scrolling. Each Lenis
 * frame updates ScrollTrigger, so pins and scrub stay in step.
 * Imported lazily so it never blocks first paint.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let cancelled = false;
    let lenis: Lenis | null = null;
    Promise.all([import("lenis"), import("@/lib/gsap")]).then(([{ default: LenisCtor }, { ScrollTrigger }]) => {
      if (cancelled) return;
      lenis = new LenisCtor({ lerp: 0.12, autoRaf: true, stopInertiaOnNavigate: true, anchors: { offset: -80 } });
      lenis.on("scroll", ScrollTrigger.update);
      lenisRef.current = lenis;
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext value={lenisRef}>{children}</LenisContext>;
}
