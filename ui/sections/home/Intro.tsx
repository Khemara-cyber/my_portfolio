import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { Eyebrow, RevealWords } from "@/ui/motion/RevealWords";
import { ButtonLink } from "@/ui/primitives/Button";

/** Home: who I am, as one large sentence that resolves as you read it. */
export function Intro() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  return (
    <section aria-labelledby="intro-title" className="shell py-(--section-y)">
      <div className="mx-auto max-w-[1040px]">
        <Eyebrow>{t("about.label")}</Eyebrow>
        <RevealWords
          id="intro-title"
          lang={locale}
          text={t("glance.whoText")}
          className="mt-6 font-display text-[clamp(1.875rem,4.4vw,3.75rem)] leading-[1.12] font-semibold tracking-[-0.03em] [&:lang(km)]:leading-[1.6] [&:lang(km)]:tracking-normal"
        />
        <p data-reveal className="text-lead mt-8 max-w-[48ch] text-muted">
          {t("glance.whoText2")}
        </p>
        <div data-reveal className="mt-10">
          <ButtonLink href="/about" variant="ghost" icon={<ArrowRight />}>
            {t("home.aboutCta")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
