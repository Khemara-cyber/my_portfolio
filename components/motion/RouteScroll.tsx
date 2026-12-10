"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { resetScroll, useLenis } from "@/components/providers/SmoothScroll";
import { PAGE_ENTER_EVENT } from "@/lib/events";

/**
 * Scroll on route changes:
 * - a link to a new page starts at the top (Lenis jumps too, so it never
 *   glides back to the old position);
 * - Back/Forward keep the browser's restored position.
 * Then scroll scenes are told to re-measure the new page.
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
    if (first.current) {
      first.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
      // Lenis keeps its own target: sync it to wherever the browser restored.
      lenis.current?.resize();
    } else {
      resetScroll(lenis.current);
    }
    const id = requestAnimationFrame(() => window.dispatchEvent(new Event(PAGE_ENTER_EVENT)));
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  return null;
}
