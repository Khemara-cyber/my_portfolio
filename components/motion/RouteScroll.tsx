"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { LANG_SCROLL_KEY } from "@/lib/locale-client";
import { resetScroll, useLenis } from "@/components/providers/SmoothScroll";
import { setNavOrigin } from "@/lib/nav-origin";

/**
 * Scroll on route changes:
 * - a link to a new page starts at the top (Lenis jumps too, so it never
 *   glides back to the old position), unless it points at an #anchor;
 * - Back/Forward keep the browser's restored position.
 * - a language switch keeps the position (the pathname here has no /en or
 *   /km, so it doesn't change; the saved value covers a full reload).
 * Also remembers which list (home or /work) a case study was opened from.
 */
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
    const onPop = () => (fromHistory.current = true);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    setNavOrigin(pathname);
    if (first.current) {
      first.current = false;
      return;
    }
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (fromHistory.current) {
      fromHistory.current = false;
      // Lenis keeps its own target: sync it to wherever the browser restored.
      lenis.current?.resize();
    } else if (!window.location.hash) {
      resetScroll(lenis.current);
    }
  }, [pathname, lenis]);

  return null;
}
