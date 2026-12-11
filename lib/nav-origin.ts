"use client";

/**
 * Remembers which list a case study was opened from (home or /work), so its
 * back link returns there and the preview can morph back into place.
 * Updated by RouteScroll on every navigation.
 */
type Origin = "/" | "/work";

let origin: Origin = "/work";
const listeners = new Set<() => void>();

export function setNavOrigin(pathname: string) {
  if (pathname !== "/" && pathname !== "/work") return;
  if (pathname === origin) return;
  origin = pathname;
  listeners.forEach((l) => l());
}

export const navOrigin = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get: (): Origin => origin,
  server: (): Origin => "/work",
};
