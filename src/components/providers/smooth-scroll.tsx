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
 * Smooth scrolling (Lenis, lerp 0.1), driven by GSAP's ticker so scrolling,
 * pins and scrubs share one animation loop; every Lenis frame updates
 * ScrollTrigger. Desktop pointers only and never with reduced motion:
 * touch keeps native scrolling. Menus and dialogs call stop()/start().
 * Anchor links scroll smoothly, 80px clear of the header.
 * Imported lazily so it never blocks first paint.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    let cancelled = false;
    let stopTicker: (() => void) | null = null;
    Promise.all([import("lenis"), import("@/lib/gsap")]).then(([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
      if (cancelled) return;
      const lenis = new LenisCtor({ lerp: 0.1, autoRaf: false, stopInertiaOnNavigate: true, anchors: { offset: -80 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      stopTicker = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
      lenisRef.current = lenis;
    });
    return () => {
      cancelled = true;
      stopTicker?.();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext value={lenisRef}>{children}</LenisContext>;
}
