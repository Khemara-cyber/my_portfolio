import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getLayers } from "@/data/skills";
import type { Locale } from "@/i18n/routing";
import { Eyebrow, RevealWords } from "@/ui/motion/RevealWords";
import { ButtonLink } from "@/ui/primitives/Button";

/** Home: the four layers of a product, and what I use at each. */
export function StackTeaser() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const layers = getLayers(locale);

  return (
    <section aria-labelledby="stack-title" className="shell py-(--section-y)">
      <Eyebrow>{t("stack.label")}</Eyebrow>
      <RevealWords id="stack-title" lang={locale} text={t("stack.title")} className="text-h1 mt-5 max-w-[14ch]" />
      <p data-reveal className="text-lead mt-6 max-w-[52ch] text-muted">
        {t("stack.intro")}
      </p>

      <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {layers.map((l, i) => (
          <li key={l.key} data-reveal style={{ animationRangeStart: `entry ${i * 6}%` }}>
            <h3 lang={locale} className="text-h3">
              {l.title}
            </h3>
            <p lang="en" className="mt-4 text-body text-fg/85">
              {l.items.join(", ")}
            </p>
          </li>
        ))}
      </ul>

      <div data-reveal className="mt-14">
        <ButtonLink href="/stack" variant="ghost" icon={<ArrowRight />}>
          {t("home.stackCta")}
        </ButtonLink>
      </div>
    </section>
  );
}
