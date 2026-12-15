import type { ElementType } from "react";

/**
 * A sentence that lights up word by word (dim → full) as it scrolls
 * through the screen: scrubbed, by <RevealObserver> ([data-scrub]).
 * Words split on spaces only, so Khmer phrases stay whole.
 */
export function ScrubWords({ text, as: Tag = "p", className, id, lang }: { text: string; as?: ElementType; className?: string; id?: string; lang?: string }) {
  const words = text.split(" ");
  return (
    <Tag id={id} lang={lang} data-scrub className={className}>
      {words.map((w, i) => (
        <span key={i} className="sw">
          {w}
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
