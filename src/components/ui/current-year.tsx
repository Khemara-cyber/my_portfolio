"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * The current year. Pages are prerendered, so the server HTML carries the
 * build's year (BUILD_YEAR, set in next.config.ts); the browser then shows
 * the real current year, so it's right every January without a rebuild.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => String(new Date().getFullYear()),
    () => process.env.BUILD_YEAR ?? "",
  );
  return <>{year}</>;
}
