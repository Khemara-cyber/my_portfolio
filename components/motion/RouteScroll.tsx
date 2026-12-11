"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { resetScroll, useLenis } from "@/components/providers/SmoothScroll";
import { setNavOrigin } from "@/lib/nav-origin";

/**
 * Scroll on route changes:
 * - a link to a new page starts at the top (Lenis jumps too, so it never
 *   glides back to the old position), unless it points at an #anchor;
 * - Back/Forward keep the browser's restored position.
 * Also remembers which list (home or /work) a case study was opened from.
 */
export function RouteScroll() {
  const pathname = usePathname();
  const lenis = useLenis();
  const first = useRef(true);
  const fromHistory = useRef(false);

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
