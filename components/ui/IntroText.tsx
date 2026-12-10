import type { CSSProperties } from "react";

/**
 * A word split into characters that rise out of a mask on intro.
 * Visual only — wrap in an element that carries the accessible text.
 */
export function IntroChars({
  text,
  delayMs = 0,
  startIndex = 0,
}: {
  text: string;
  delayMs?: number;
  startIndex?: number;
}) {
  return (
    <span aria-hidden className="intro-mask">
      {Array.from(text).map((char, i) => (
        <span
          key={i}
          className="intro-char"
          style={{ "--i": startIndex + i, "--d": `${delayMs}ms` } as CSSProperties}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
