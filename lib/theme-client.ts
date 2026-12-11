"use client";

import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Switch theme (or set one), saved for next visit, with a short crossfade. */
export function toggleTheme(to?: Theme) {
  const next: Theme = to ?? (getTheme() === "dark" ? "light" : "dark");
  const apply = () => {
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* private mode — theme still applies for this visit */
    }
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "startViewTransition" in document) document.startViewTransition(apply);
  else apply();
}
