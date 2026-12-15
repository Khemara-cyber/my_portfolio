import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getTimeline } from "@/data/experience";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { RevealText } from "@/ui/motion/RevealText";
import { PageHead } from "@/ui/sections/PageHead";

export async function generateMetadata({ params }: PageProps<"/[locale]/journey">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("journeyTitle"), description: t("journeyDescription"), alternates: alternates(locale, "/journey") };
}

/**
 * Journey: each step of the path as its own moment, newest last, along a
 * rail that draws in as you read. Years, places and lines that aren't
 * written yet (TODO in data/experience.ts) are simply left out.
 */
export default async function JourneyPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const steps = getTimeline(locale);

  return (
    <>
      <PageHead label={t("journeyPage.label")} title={t("journeyPage.title")} intro={t("journeyPage.intro")} />
      <div className="shell py-[clamp(6rem,12vw,10rem)]">
      <ol data-rail className="relative flex flex-col gap-[clamp(5rem,11vw,9rem)] pl-9 md:pl-16">
        {/* The rail: a thin line that draws down as you read (scrubbed);
            each dot pops in as the line reaches it */}
        <span aria-hidden className="absolute top-2 bottom-0 left-[5px] w-px bg-border">
          <span data-line="y" data-scrub-line className="block size-full origin-top bg-fg/70" />
        </span>
        {steps.map((s, i) => {
          const period = filled(s.period.includes("[TODO") ? null : s.period);
          const org = filled(s.org);
          const text = filled(s.description);
          return (
            <li key={i} className="relative grid gap-4 lg:grid-cols-12 lg:gap-10">
              {/* dot on the rail */}
              <span aria-hidden data-pop className="absolute top-[0.55rem] -left-9 size-[11px] rounded-full border-2 border-accent bg-bg md:-left-16 lg:top-[0.6rem]" />
              <div className="flex flex-col gap-1.5 lg:col-span-3">
                {period && (
                  <span lang="en" className="font-display text-2xl leading-none font-semibold tracking-[-0.02em] tabular-nums">
                    {period}
                  </span>
                )}
                <span className="text-label text-accent-text">{t(`journeyPage.kind.${s.kind}`)}</span>
              </div>
              <div className="lg:col-span-8 lg:col-start-5">
                <RevealText as="h2" lang={locale} text={s.title} className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.035em] [&:lang(km)]:leading-[1.35] [&:lang(km)]:tracking-normal" />
                {org && (
                  <p lang={locale} className="text-lead mt-3 text-muted">
                    {org}
                  </p>
                )}
                {text && (
                  <p lang={locale} className="text-body mt-6 max-w-[60ch] text-fg/90">
                    {text}
                  </p>
                )}
                {s.href && (
                  <Link href={s.href} className="group/j mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold">
                    <span className="link-draw">{t("journeyPage.open")}</span>
                    <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text transition-transform duration-(--dur-small) group-hover/j:translate-x-1 group-hover/j:-translate-y-1" />
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      </div>
    </>
  );
}
