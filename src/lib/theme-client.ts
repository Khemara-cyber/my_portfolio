"use client";

import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/**
 * Switch theme (or set one), saved for next visit. With `from` (the toggle
 * button), the new theme grows as a circle out of it; otherwise a short
 * crossfade. Reduced motion: instant.
 */
export function toggleTheme(to?: Theme, from?: HTMLElement | null) {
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
  if (reduced || !("startViewTransition" in document)) return apply();
  const root = document.documentElement;
  if (from) {
    const r = from.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    root.dataset.vt = "theme";
  }
  const vt = document.startViewTransition(apply);
  void vt.finished.finally(() => delete root.dataset.vt);
}
