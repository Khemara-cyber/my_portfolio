import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getAbout, portraitCutout } from "@/data/about";
import { education, getEducation } from "@/data/experience";
import { activeSocials, cvLink, cvReady, displayName, getSite } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { ButtonLink } from "@/ui/primitives/Button";
import { Light } from "@/ui/primitives/Light";
import { GithubActivity } from "@/ui/sections/about/GithubActivity";
import { Approach } from "@/ui/sections/home/Approach";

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
      value: [
        ...about.languages.map((l) => `${l.name} (${locale === "en" ? l.level.toLowerCase() : l.level})`),
        ...(about.languagesNote && filled(about.languagesNote) ? [about.languagesNote] : []),
      ].join(", "),
    },
    { term: t("about.openTo"), value: filled(s.availability.openTo) },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));
  const bio = about.bio.filter((p) => !isTodo(p));
  const github = activeSocials.find((x) => x.label === "GitHub");
  const words = `${t("about.titleStart")} ${displayName(locale).short}.`.split(" ");

  return (
    <>
      <section aria-labelledby="about-title" className="shell relative isolate grid gap-14 pt-[calc(var(--nav-h)+clamp(3rem,8vw,6rem))] pb-(--section-y) lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-label intro-rise text-accent-text">{t("about.label")}</p>
          <h1 id="about-title" lang={locale} className="mt-5 font-display text-[clamp(3rem,7.5vw,7rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
            <span className="sr-only">{words.join(" ")}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="intro-word" style={{ animationDelay: `${80 + i * 70}ms` }}>
                  {w}
                  {i < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h1>
          {bio.map((p) => (
            <p key={p} lang={locale} className="text-lead intro-rise mt-8 max-w-[54ch] text-fg/90" style={{ animationDelay: "350ms" }}>
              {p}
            </p>
          ))}
          <dl className="intro-rise mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2" style={{ animationDelay: "450ms" }}>
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-label text-muted">{f.term}</dt>
                <dd lang={locale} className="mt-1.5">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="intro-rise mt-12 flex flex-wrap gap-3" style={{ animationDelay: "550ms" }}>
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
          <Light strong className="top-1/2 left-1/2 w-[150%] -translate-1/2" />
          <div className="intro-rise relative aspect-square" style={{ animationDelay: "250ms" }}>
            <Image
              src={portraitCutout.src}
              alt={t("about.portraitAlt")}
              fill
              preload
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]"
            />
          </div>
        </div>
      </section>

      <Approach id="about-approach" />

      <section aria-labelledby="journey-cta" className="shell py-(--section-y)">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="text-label text-accent-text">
              {t("education.label")}
            </p>
            <h2 id="journey-cta" data-reveal lang={locale} className="text-h2 mt-5 max-w-[22ch]">
              {edu.degree}, {edu.school}
            </h2>
          </div>
          <div data-reveal>
            <ButtonLink href="/journey" variant="secondary" icon={<ArrowRight />}>
              {t("about.journeyCta")}
            </ButtonLink>
          </div>
        </div>
      </section>

      {github && (
        <Suspense fallback={null}>
          <GithubActivity login={github.href.replace(/\/$/, "").split("/").pop() ?? ""} href={github.href} />
        </Suspense>
      )}
    </>
  );
}
