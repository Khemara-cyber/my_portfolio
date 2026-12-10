"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from "react";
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
 * Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger and Lenis
 * read the same frame. Only on fine pointers without reduced motion —
 * touch devices keep native momentum scrolling.
 *
 * Lenis + GSAP are imported lazily so they never block first paint.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("@/lib/gsap"),
      ]);
      if (cancelled) return;

      // Pinned scenes measure layout — re-measure once webfonts swap in.
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);

      if (!fine || reduced) return;

      const lenis = new LenisCtor({ lerp: 0.15, stopInertiaOnNavigate: true });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      teardown = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        lenisRef.current = null;
      };
    })();

    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  return <LenisContext value={lenisRef}>{children}</LenisContext>;
}
