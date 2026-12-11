import { ViewTransition } from "react";
import { Reveals } from "@/components/motion/Reveals";

/** A language switch swaps the page in place: no crossfade (see LanguageSwitcher). */
const fade = { "lang-switch": "none", default: "page-fade" };

/**
 * Remounts on every route change. Wrapped in a ViewTransition, the old page
 * fades out and the new one in (a quick ~200ms crossfade, `.page-fade` in
 * globals.css), while named elements inside — project previews and titles —
 * morph between pages. Browsers without the View Transitions API simply
 * swap pages instantly. Language switches skip the fade.
 */
export default function Template({ children }: LayoutProps<"/[locale]">) {
  return (
    <ViewTransition enter={fade} exit={fade} default="none">
      <div>
        <Reveals>{children}</Reveals>
      </div>
    </ViewTransition>
  );
}
