"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

type GsapModule = typeof import("@/lib/gsap");

export type SceneApi = {
  gsap: GsapModule["gsap"];
  ScrollTrigger: GsapModule["ScrollTrigger"];
  /** prefers-reduced-motion: scenes skip pins, scrub, zoom and parallax */
  reduced: boolean;
};

/** Re-measure every ScrollTrigger once, after fonts and images have loaded. */
let refreshQueued = false;
function refreshWhenSettled(ScrollTrigger: GsapModule["ScrollTrigger"]) {
  if (refreshQueued) return;
  refreshQueued = true;
  const run = () => {
    refreshQueued = false;
    ScrollTrigger.refresh();
  };
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const load = document.readyState === "complete" ? Promise.resolve() : new Promise((r) => window.addEventListener("load", r, { once: true }));
  Promise.all([fonts, load]).then(() => requestAnimationFrame(run));
}

/**
 * Runs a GSAP scroll scene scoped to `scope`:
 * - GSAP is imported lazily, so it isn't in a page's first bundle
 * - everything created in `setup` lives in a gsap.context and is reverted
 *   on unmount, so navigating never leaves duplicate ScrollTriggers behind
 * - ScrollTrigger re-measures after fonts and images load
 */
export function useScrollScene(
  scope: RefObject<HTMLElement | null>,
  /** May return a cleanup (e.g. for listeners added outside GSAP). */
  setup: (api: SceneApi) => void | (() => void),
) {
  const runSetup = useEffectEvent((api: SceneApi) => setup(api));

  useEffect(() => {
    let cancelled = false;
    let revert = () => {};

    import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      const el = scope.current;
      if (cancelled || !el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let cleanup: void | (() => void);
      const ctx = gsap.context(() => {
        cleanup = runSetup({ gsap, ScrollTrigger, reduced });
      }, el);
      revert = () => {
        cleanup?.();
        ctx.revert();
      };
      ScrollTrigger.refresh();
      refreshWhenSettled(ScrollTrigger);
    });

    return () => {
      cancelled = true;
      revert();
    };
  }, [scope]);
}
