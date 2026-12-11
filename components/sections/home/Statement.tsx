import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { useLocale, useTranslations } from "next-intl";
import { getSite } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { emphasisWords } from "@/lib/text";

/** How I work, in one paragraph. Words light up as it scrolls past. */
export function Statement() {
  const t = useTranslations("statement");
  const statement = getSite(useLocale() as Locale).statement;
  return (
    <section id="approach" aria-label={t("label")} className="shell section-y">
      <ScrollHighlight words={emphasisWords(statement)} className="text-statement max-w-[34ch]" />
      <ArrowLink href="/about" className="mt-8">
        {t("more")}
      </ArrowLink>
    </section>
  );
}
