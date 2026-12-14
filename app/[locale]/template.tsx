import { ViewTransition } from "react";

/** A language switch swaps the page in place: no crossfade (see LanguageSwitcher). */
const fade = { "lang-switch": "none", default: "page-fade" };

/**
 * Remounts on every route change. Wrapped in a ViewTransition, the old page
 * fades out and the new one in (~200ms, `.page-fade` in globals.css), while
 * named elements inside (project frames) morph between pages. Browsers
 * without the View Transitions API swap pages instantly.
 */
export default function Template({ children }: LayoutProps<"/[locale]">) {
  return (
    <ViewTransition enter={fade} exit={fade} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
