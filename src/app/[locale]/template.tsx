import { ViewTransition } from "react";

/** A language switch swaps the page in place: no transition (see LanguageSwitcher). */
const page = { "lang-switch": "none", default: "page" };

/**
 * Remounts on every route change. Wrapped in a ViewTransition: the old page
 * fades out rising 8px, the new one fades in rising from 12px (`.page` in
 * globals.css), while named elements inside (project frames and titles)
 * morph between pages. The header is outside, so it stays put. Browsers
 * without the View Transitions API get a 200ms fade-in (`.page-enter`).
 */
export default function Template({ children }: LayoutProps<"/[locale]">) {
  return (
    <ViewTransition enter={page} exit={page} default="none">
      <div className="page-enter">{children}</div>
    </ViewTransition>
  );
}
