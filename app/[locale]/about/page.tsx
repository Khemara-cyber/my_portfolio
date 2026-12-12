import { Tilt } from "@/components/motion/Tilt";
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { GithubHeatmap } from "@/components/sections/about/GithubHeatmap";
import { EducationTimeline } from "@/components/sections/home/Experience";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAbout, portrait } from "@/data/about";
import { education, getEducation } from "@/data/experience";
import { activeSocials, cvLink, cvReady, displayName, getSite } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("aboutTitle"), description: t("description"), alternates: alternates(locale, "/about") };
}

/** About: photo + story, how I work, education, GitHub activity. */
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
  const paragraphs = about.bio.filter((p) => !isTodo(p));
  const github = activeSocials.find((x) => x.label === "GitHub");

  return (
    <>
      <section aria-labelledby="about-title" className="shell page-top relative">
        <div aria-hidden className="glow absolute top-0 right-0 aspect-square w-[min(720px,110vw)] opacity-80" />
        <SectionLabel>{t("about.label")}</SectionLabel>
        <h1 id="about-title" className="text-hero relative mt-6 lg:text-[min(7vw,6.5rem)]">
          {t("about.titleStart")}{" "}
          <em lang={locale} className="text-gradient not-italic">
            {displayName(locale as Locale).short}
          </em>
          {locale === "km" ? "។" : "."}
        </h1>

        <div className="grid-12 mt-12 gap-y-12 md:mt-16">
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <Tilt className="relative w-full max-w-[400px]" max={10} lift={30}>
            <div aria-hidden className="absolute -inset-3 rounded-[30px] border border-dashed border-accent/50 [transform:translateZ(-30px)]" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-(--radius-card) border border-line bg-[radial-gradient(circle_at_50%_35%,var(--disc),var(--disc-2))] shadow-(--shadow-3d)">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 400px, 92vw"
                className="object-cover object-top"
              />
            </div>
            <div className="glass absolute -bottom-5 -left-3 rounded-full px-4 py-2 text-micro text-fg [transform:translateZ(50px)] md:-left-6">
              <span aria-hidden className="pulse-dot mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" />
              {t("hero.role")}
            </div>
            </Tilt>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col gap-6">
              {paragraphs.map((p, i) => (
                <p key={i} className={cn(i === 0 ? "text-lead max-w-[60ch] text-fg" : "text-body max-w-[65ch] text-muted")}>
                  {p}
                </p>
              ))}
            </div>

            <dl className="card mt-12 px-6 py-2">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 last:border-b-0 md:grid-cols-[10rem_1fr]">
                  <dt className="text-label pt-1 text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              {cvReady && (
                <ButtonLink href={cv.href} download={cv.download} newTab srHint={t("common.resumeHint")} icon={<ArrowDown />}>
                  {t("about.downloadResume")}
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant={cvReady ? "outline" : "primary"} icon={<ArrowUpRight />}>
                {t("about.getInTouch")}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="shell section-y">
        <SectionLabel>{t("about.howLabel")}</SectionLabel>
        <h2 id="principles-title" className="text-section mt-6">
          {t("about.howTitle")}
        </h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {about.principles.map((p, i) => (
            <li key={p.title}>
              <Tilt>
                <div className="card card-hover flex h-full flex-col">
                  <span lang="en" className="text-label text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-8">{p.title}</h3>
                  <p className="mt-3 text-ui text-muted">{p.text}</p>
                </div>
              </Tilt>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="edu-title" className="shell section-y">
        <SectionLabel>{t("education.label")}</SectionLabel>
        <h2 id="edu-title" className="text-section mt-6">
          {t("education.title")}
        </h2>
        <EducationTimeline className="mt-12" />
      </section>

      {github && (
        <Suspense fallback={null}>
          <GithubHeatmap login={github.href.replace(/\/$/, "").split("/").pop() ?? ""} href={github.href} />
        </Suspense>
      )}
    </>
  );
}
