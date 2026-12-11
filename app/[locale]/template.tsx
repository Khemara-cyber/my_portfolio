import { ViewTransition } from "react";
import { Reveals } from "@/components/motion/Reveals";

/**
 * Remounts on every route change. Wrapped in a ViewTransition, the old page
 * fades out and the new one in (a quick ~200ms crossfade, `.page-fade` in
 * globals.css), while named elements inside — project previews and titles —
 * morph between pages. Browsers without the View Transitions API simply
 * swap pages instantly.
 */
export default function Template({ children }: LayoutProps<"/[locale]">) {
  return (
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div>
        <Reveals>{children}</Reveals>
      </div>
    </ViewTransition>
  );
}
