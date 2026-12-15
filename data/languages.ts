/**
 * Languages I speak: the one list behind About, the Résumé page and the
 * CV PDF. A level left as "[TODO: …]" shows the language name alone.
 */
import { localize, same, type L, type Locale } from "@/data/l10n";
import { filled } from "@/lib/content";

const data: { name: L; level: L }[] = [
  { name: { en: "Khmer", km: "ខ្មែរ" }, level: { en: "Native", km: "ភាសាកំណើត" } },
  { name: { en: "English", km: "អង់គ្លេស" }, level: same("[TODO: English level, e.g. Professional working proficiency]") },
];

/** In one language; `level` is null until it's filled in. */
export const getLanguages = (locale: Locale) => localize(data, locale).map((l) => ({ name: l.name, level: filled(l.level) }));

/** "Khmer (native), English" */
export const languagesLine = (locale: Locale) =>
  getLanguages(locale)
    .map((l) => (l.level ? `${l.name} (${locale === "en" ? l.level.toLowerCase() : l.level})` : l.name))
    .join(", ");
