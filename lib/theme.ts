/**
 * Theme constants. Lives outside any "use client" module on purpose: the
 * root layout (a Server Component) inlines `themeScript` as a string, and
 * values exported from client modules reach the server only as references.
 */
export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export const THEME_COLORS = { dark: "#0a0a0a", light: "#f6f2ed" } as const;

/** Runs in <head> before paint so the saved theme never flashes. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}")==="light"?"light":"dark";document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"${THEME_COLORS.light}":"${THEME_COLORS.dark}")}catch(e){}})()`;
