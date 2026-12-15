"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { LANG_SCROLL_KEY } from "@/lib/locale-client";
import { resetScroll, useLenis } from "@/ui/providers/SmoothScroll";
import { setNavOrigin } from "@/lib/nav-origin";

/**
 * Scroll on route changes:
 * - a link to a new page starts at the top (Lenis jumps too, so it never
 *   glides back to the old position), unless it points at an #anchor;
 * - Back/Forward too: every page arrives at its top, so pinned and scrubbed
 *   sections (Home's hero) always start from their first frame.
 * - a language switch keeps the position (the pathname here has no /en or
 *   /km, so it doesn't change; the saved value covers a full reload).
 * Also remembers which list (home or /work) a case study was opened from.
 * After every page change, ScrollTrigger re-measures once fonts and the new
 * page's images have loaded, so pins and reveals line up with the layout.
 */
function refreshWhenReady() {
  const images = [...document.querySelectorAll<HTMLImageElement>("main img")].filter((i) => !i.complete);
  void Promise.all([document.fonts.ready, ...images.map((i) => i.decode().catch(() => {}))]).then(() =>
    import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh()),
  );
}

export function RouteScroll() {
  const pathname = usePathname();
  const lenis = useLenis();
  const locale = useLocale();
  const first = useRef(true);
  const fromHistory = useRef(false);
  /** Last pathname handled: the effect below also re-runs when Lenis is re-created (a language switch re-mounts it), which is not a new page. */
  const lastPath = useRef(pathname);

  useEffect(() => {
    const saved = sessionStorage.getItem(LANG_SCROLL_KEY);
    if (saved === null) return;
    sessionStorage.removeItem(LANG_SCROLL_KEY);
    const y = Number(saved);
    if (Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    lenis.current?.resize();
  }, [lenis, locale]);

  // Text length changes with the language: re-measure pins and triggers.
  useEffect(() => {
    if (first.current) return;
    const id = requestAnimationFrame(() => import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh()));
    return () => cancelAnimationFrame(id);
  }, [locale]);

  useEffect(() => {
    // Pages always arrive at their top (see above): the browser never
    // restores a position on its own
    history.scrollRestoration = "manual";
    const onPop = () => (fromHistory.current = true);
    // Restored from the back/forward cache: the page is exactly as it was
    // left, so measure pins and triggers again
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) void import("@/lib/gsap").then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("pageshow", onShow);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    setNavOrigin(pathname);
    if (first.current) {
      first.current = false;
      return;
    }
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (fromHistory.current || !window.location.hash) resetScroll(lenis.current);
    fromHistory.current = false;
    const id = requestAnimationFrame(refreshWhenReady);
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return null;
}
