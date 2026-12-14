import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getTimeline } from "@/data/experience";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { RevealWords } from "@/ui/motion/RevealWords";
import { PageHead } from "@/ui/sections/PageHead";

export async function generateMetadata({ params }: PageProps<"/[locale]/journey">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("journeyTitle"), description: t("journeyDescription"), alternates: alternates(locale, "/journey") };
}

/**
 * Journey: each step of the path as its own moment, newest last. Dates,
 * places and lines that aren't written yet are simply left out.
 */
export default async function JourneyPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const steps = getTimeline(locale);

  return (
    <>
      <PageHead label={t("journeyPage.label")} title={t("journeyPage.title")} intro={t("journeyPage.intro")} />
      <ol className="shell flex flex-col gap-[clamp(5rem,11vw,9rem)] py-[clamp(6rem,12vw,10rem)]">
        {steps.map((s, i) => {
          const period = filled(s.period.includes("[TODO") ? null : s.period);
          const org = filled(s.org);
          const text = filled(s.description);
          return (
            <li key={i} className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <p data-reveal className="text-label flex gap-3 text-muted lg:col-span-3 lg:pt-4">
                <span className="text-accent-text">{t(`journeyPage.kind.${s.kind}`)}</span>
                {period && <span lang="en">{period}</span>}
              </p>
              <div className="lg:col-span-8 lg:col-start-5">
                <RevealWords as="h2" lang={locale} text={s.title} className="text-h1" />
                {org && (
                  <p data-reveal lang={locale} className="text-lead mt-3 text-muted">
                    {org}
                  </p>
                )}
                {text && (
                  <p data-reveal lang={locale} className="text-body mt-6 max-w-[60ch] text-fg/90">
                    {text}
                  </p>
                )}
                {s.href && (
                  <Link data-reveal href={s.href} className="group/j mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold">
                    <span className="link-draw">{t("journeyPage.open")}</span>
                    <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text transition-transform duration-200 group-hover/j:translate-x-0.5 group-hover/j:-translate-y-0.5" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
