import { createElement, type ComponentProps } from "react";
import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

const nav = createNavigation(routing);

/** Locale-aware router and pathname (pathname is without /en or /km). */
export const { redirect, usePathname, useRouter, getPathname } = nav;

/**
 * Locale-aware Link. Next.js's own scroll-on-navigate is off by default:
 * it scrolls the new page "into view" while the old one is still leaving,
 * which can land Home's pinned hero part-way through its scroll moment
 * (text faded, navbar hidden). <RouteScroll> owns that instead: every
 * page arrives at its top. Links to an #anchor keep Next.js's scrolling.
 */
export function Link({ scroll, ...props }: ComponentProps<typeof nav.Link>) {
  const { href } = props;
  const anchor = typeof href === "string" ? href.includes("#") : Boolean(href.hash);
  return createElement(nav.Link, { ...props, scroll: scroll ?? anchor });
}
