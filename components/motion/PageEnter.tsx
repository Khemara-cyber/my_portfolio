"use client";

import { useEffect, useState, type ReactNode } from "react";

// Module scope survives client navigations but not a full load, so the
// very first page paints instantly (no fade in front of LCP).
const session = { navigated: false };

/** Fades each new route in over 250ms. Mounted per route by app/template.tsx. */
export function PageEnter({ children }: { children: ReactNode }) {
  const [animate] = useState(() => session.navigated);
  useEffect(() => {
    session.navigated = true;
  }, []);
  return <div className={animate ? "page-enter" : undefined}>{children}</div>;
}
