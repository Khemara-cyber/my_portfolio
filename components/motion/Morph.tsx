"use client";

import { ViewTransition, useSyncExternalStore, type ReactNode } from "react";

/** The same preview on both sides of a language switch: no morph, it just swaps. */
const share = { "lang-switch": "none", default: "morph" };

/**
 * Shared-element morphs between project previews and the case study.
 *
 * A view-transition name must be unique among mounted components, and React
 * only forgets a name when its boundary unmounts or is hidden, never when the
 * name changes. So every preview keeps one fixed name: `frame-{slug}` for
 * the main placements (home, carousel, "next project") and
 * `frame-{slug}-grid` for the cards in the /work grid, which sit on the
 * same page as the carousel. Clicking a preview records where it was, and the
 * case study, which mounts fresh on that navigation, takes the matching name,
 * so it morphs from the preview that was actually clicked (and back to it).
 */
export type MorphSource = "primary" | "grid";
type Part = "frame" | "title";

const sources = new Map<string, MorphSource>();
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const morphName = (part: Part, slug: string, source: MorphSource) =>
  `${part}-${slug}${source === "grid" ? "-grid" : ""}`;

/** Call when a preview of `slug` is clicked, before navigating. */
export function setMorphSource(slug: string, source: MorphSource) {
  if ((sources.get(slug) ?? "primary") === source) return;
  sources.set(slug, source);
  listeners.forEach((l) => l());
}

/** A preview: fixed name for its placement. */
export function Morph({
  slug,
  part,
  source = "primary",
  children,
}: {
  slug: string;
  part: Part;
  source?: MorphSource;
  children: ReactNode;
}) {
  return (
    <ViewTransition
      name={morphName(part, slug, source)}
      share={share}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** The case study side: matches the preview it was opened from. */
export function MorphTarget({
  slug,
  part,
  children,
}: {
  slug: string;
  part: Part;
  children: ReactNode;
}) {
  const source = useSyncExternalStore(
    subscribe,
    () => sources.get(slug) ?? "primary",
    () => "primary" as MorphSource,
  );
  return (
    <ViewTransition
      name={morphName(part, slug, source)}
      share={share}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/**
 * For server-rendered previews: records `slug`'s source when any link inside
 * is clicked. Renders a `display: contents` wrapper, so layout is unchanged.
 */
export function MorphFrom({
  slug,
  source = "primary",
  children,
}: {
  slug: string;
  source?: MorphSource;
  children: ReactNode;
}) {
  return (
    <div
      className="contents"
      onClickCapture={() => setMorphSource(slug, source)}
    >
      {children}
    </div>
  );
}
