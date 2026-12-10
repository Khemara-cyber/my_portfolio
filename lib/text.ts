export type Token = {
  text: string;
  emphasis: boolean;
  /** No space before this token (e.g. "." right after an emphasised word) */
  joinPrev: boolean;
};

/**
 * Words of a string, with *asterisk* groups marked as emphasis.
 * "people *actually* use." → [people] [actually*] [use.]; "*ship*." → [ship*] [.joinPrev]
 * Lets copy in /data carry emphasis without HTML.
 */
export function emphasisWords(input: string): Token[] {
  return input
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((part, partIndex, parts) => {
      const emphasis = part.startsWith("*") && part.endsWith("*");
      const prev = parts[partIndex - 1];
      const gluedToPrevious = prev !== undefined && !/\s$/.test(prev) && !/^\s/.test(part);
      return part
        .replace(/^\*|\*$/g, "")
        .split(/\s+/)
        .filter(Boolean)
        .map((text, i) => ({ text, emphasis, joinPrev: i === 0 && gluedToPrevious }));
    });
}

/** Same string with the emphasis markers removed (for metadata, aria). */
export function plainText(input: string) {
  return input.replace(/\*/g, "");
}
