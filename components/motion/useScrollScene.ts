"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";
import { PAGE_ENTER_EVENT } from "@/lib/events";

type GsapModule = typeof import("@/lib/gsap");

export type SceneApi = {
  gsap: GsapModule["gsap"];
  ScrollTrigger: GsapModule["ScrollTrigger"];
  /** prefers-reduced-motion — scenes should skip scrub/zoom/parallax */
  reduced: boolean;
};

/**
 * Runs a GSAP scroll scene scoped to `scope`:
 * - GSAP is imported lazily, so it's never in a page's initial bundle
 * - everything created inside `setup` lives in a gsap.context and is
 *   reverted on unmount (and when Next hides the route via <Activity>)
 * - ScrollTrigger re-measures after page transitions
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
    let refresh = () => {};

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
      refresh = () => ScrollTrigger.refresh();
      refresh();
    });

    const onEnter = () => refresh();
    window.addEventListener(PAGE_ENTER_EVENT, onEnter);
    return () => {
      cancelled = true;
      window.removeEventListener(PAGE_ENTER_EVENT, onEnter);
      revert();
    };
  }, [scope]);
}
