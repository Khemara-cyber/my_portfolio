import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getSite } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { emphasisWords } from "@/lib/text";

/** 01 — How I work, in one large paragraph on --bg. Words light up from muted to full as it scrolls past; key words end in --accent-text. */
export function Statement() {
  const t = useTranslations("statement");
  const statement = getSite(useLocale() as Locale).statement;
  return (
    <section id="approach" aria-label={t("label")} className="shell section-y">
      <SectionLabel index="01">{t("label")}</SectionLabel>
      <ScrollHighlight words={emphasisWords(statement)} className="text-statement mt-8 max-w-[30ch]" />
      <ArrowLink href="/about" className="text-label mt-10">
        {t("more")}
      </ArrowLink>
    </section>
  );
}
