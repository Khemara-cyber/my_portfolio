"use client";

import { useEffect, useState, type ReactNode } from "react";

// Module scope survives client navigations but not a full page load, so the
// very first page paints instantly (no fade in front of the hero or LCP).
const session = { navigated: false };

/**
 * Fades each new route in: opacity 0 → 1 over 200ms (`.page-enter` in
 * globals.css; none with reduced motion). Mounted per route by
 * app/template.tsx, so the old page is simply replaced: no exit animation
 * and nothing delays navigation. Only opacity changes, over the page's own
 * background, so there is no flash in either theme.
 */
export function PageEnter({ children }: { children: ReactNode }) {
  const [animate] = useState(() => session.navigated);
  useEffect(() => {
    session.navigated = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
