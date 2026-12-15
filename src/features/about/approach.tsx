import { useLocale, useTranslations } from "next-intl";
import { getAbout } from "@/content/about";
import type { Locale } from "@/i18n/routing";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealText } from "@/components/motion/reveal-text";
import { pad } from "@/lib/utils";

/** How I work: four habits, one at a time, with room around each. */
export function Approach({ id = "approach" }: { id?: string }) {
  const t = useTranslations("approach");
  const locale = useLocale() as Locale;
  const { principles } = getAbout(locale);

  return (
    <section aria-labelledby={`${id}-title`} className="shell py-(--section-y)">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:col-span-5 lg:self-start">
          <Eyebrow>{t("label")}</Eyebrow>
          <RevealText id={`${id}-title`} lang={locale} text={t("title")} className="text-h1 mt-5" />
          <p className="text-lead mt-6 max-w-[40ch] text-muted">
            {t("intro")}
          </p>
        </div>
        <ol data-reveal="fade" className="flex flex-col gap-[clamp(3.5rem,7vw,6rem)] lg:col-span-6 lg:col-start-7 lg:pt-24">
          {principles.map((p, i) => (
            <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
              <span aria-hidden className="text-label pt-2.5 text-accent-text">
                {pad(i + 1)}
              </span>
              <div>
                <h3 lang={locale} className="text-h3">
                  {p.title}
                </h3>
                <p lang={locale} className="text-body mt-3 max-w-[44ch] text-muted">
                  {p.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
