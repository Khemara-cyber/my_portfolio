import type { CSSProperties, ElementType } from "react";
import { cn } from "@/lib/utils";

/**
 * A heading that resolves word by word, blur to sharp, as it scrolls into
 * view (CSS scroll timeline; see "Scroll reveals" in globals.css). The full
 * text stays one string for screen readers. Server component: no JS.
 */
export function RevealWords({
  text,
  as: Tag = "h2",
  className,
  id,
  lang,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  id?: string;
  lang?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} lang={lang} aria-label={text} data-reveal="words" className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="w" style={{ "--i": i } as CSSProperties}>
          {w}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Small red-tint label above a section title. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p data-reveal className={cn("text-label text-accent-text", className)}>
      {children}
    </p>
  );
}
