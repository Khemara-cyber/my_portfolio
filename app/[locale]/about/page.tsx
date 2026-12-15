import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getAbout, portraitCutout } from "@/data/about";
import { education, getEducation } from "@/data/experience";
import { languagesLine } from "@/data/languages";
import { cvLink, cvReady, displayName, getSite } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { ButtonLink } from "@/ui/primitives/Button";
import { Light } from "@/ui/primitives/Light";
import { Approach } from "@/ui/sections/about/Approach";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("aboutTitle"), description: t("aboutDescription"), alternates: alternates(locale, "/about") };
}

/** About: who I am (with my photo in the light), how I work, my GitHub year. */
export default async function AboutPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const about = getAbout(locale);
  const edu = getEducation(locale);
  const s = getSite(locale);
  const cv = cvLink(locale);

  const facts = [
    { term: t("about.basedIn"), value: `${s.location.city}, ${s.location.country}` },
    { term: t("about.studying"), value: `${edu.degree}, ${edu.school}` },
    { term: t("about.year"), value: filled(edu.currentYear) },
    ...(education.gpa ? [{ term: "GPA", value: education.gpa }] : []),
    {
      term: t("about.languages"),
      value: languagesLine(locale),
    },
    { term: t("about.openTo"), value: filled(s.availability.openTo) },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));
  const bio = about.bio.filter((p) => !isTodo(p));
  const words = `${t("about.titleStart")} ${displayName(locale).short}.`.split(" ");

  return (
    <>
      <section aria-labelledby="about-title" className="shell relative isolate grid gap-14 pt-[calc(var(--nav-h)+clamp(3rem,8vw,6rem))] pb-(--section-y) lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-label text-accent-text">{t("about.label")}</p>
          <h1 id="about-title" lang={locale} className="mt-5 font-display text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
            <span className="sr-only">{words.join(" ")}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i}>
                  {w}
                  {i < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h1>
          {bio.map((p) => (
            <p key={p} lang={locale} className="text-lead mt-8 max-w-[54ch] text-fg/90">
              {p}
            </p>
          ))}
          <dl className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-label text-muted">{f.term}</dt>
                <dd lang={locale} className="mt-1.5">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap gap-3">
            {cvReady && (
              <ButtonLink href={cv.href} download={cv.download} newTab icon={<Download />} srHint={t("common.resumeHint")}>
                {t("about.downloadResume")}
              </ButtonLink>
            )}
            <ButtonLink href="/contact" variant="secondary">
              {t("about.getInTouch")}
            </ButtonLink>
          </div>
        </div>

        {/* Photo in the light, never cropped */}
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <Light className="top-1/2 left-1/2 w-[150%] -translate-1/2" />
          {/* ImageReveal on arrival: opens from the bottom, settles 1.06 → 1 */}
          <div className="intro-image relative aspect-square" style={{ animationDelay: "120ms" }}>
            <Image
              src={portraitCutout.src}
              alt={t("about.portraitAlt")}
              fill
              preload
              sizes="(min-width: 1024px) 480px, 90vw"
              className="photo-fade object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      <Approach id="about-approach" />

      <section aria-labelledby="journey-cta" className="shell py-(--section-y)">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-label text-accent-text">
              {t("education.label")}
            </p>
            <h2 id="journey-cta" lang={locale} className="text-h2 mt-5 max-w-[22ch]">
              {edu.degree}, {edu.school}
            </h2>
          </div>
          <div>
            <ButtonLink href="/journey" variant="secondary" icon={<ArrowRight />}>
              {t("about.journeyCta")}
            </ButtonLink>
          </div>
        </div>
      </section>

    </>
  );
}
