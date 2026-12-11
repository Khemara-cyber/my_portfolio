/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** True for http(s)/mailto/tel links that must not go through the router. */
export function isExternal(href: string) {
  return /^(https?:|mailto:|tel:|#)/.test(href);
}

/** "1" → "01" for editorial index numbers. */
export function pad(n: number, size = 2) {
  return String(n).padStart(size, "0");
}

/** Nav "current page" check: /work is active on /work/nexhire too. */
export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
