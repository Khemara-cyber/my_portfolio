/**
 * Bilingual content. Any text in /content that people read is written as
 * { en, km }; `localize` swaps every such pair for the current language,
 * so components only ever see plain strings.
 */
export type Locale = "en" | "km";
export type L = { en: string; km: string };

export type Localized<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

const isL = (v: unknown): v is L =>
  typeof v === "object" && v !== null && !Array.isArray(v) && Object.keys(v).length === 2 && "en" in v && "km" in v;

export function localize<T>(value: T, locale: Locale): Localized<T> {
  if (isL(value)) return value[locale] as Localized<T>;
  if (Array.isArray(value)) return value.map((v) => localize(v, locale)) as Localized<T>;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, locale)])) as Localized<T>;
  }
  return value as Localized<T>;
}

/** Same text in both languages (names, placeholders) */
export const same = (text: string): L => ({ en: text, km: text });
