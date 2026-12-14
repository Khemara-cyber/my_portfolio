import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { cv, cvDates } from "@/data/cv";
import { cvLink, cvReady } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { ButtonLink } from "@/ui/primitives/Button";
import { PageHead } from "@/ui/sections/PageHead";

export async function generateMetadata({ params }: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("resumeTitle"), description: t("resumeDescription"), alternates: alternates(locale, "/resume") };
}

/** A part of the résumé: a red label on the left, the content on the right. */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-5 lg:grid-cols-12 lg:gap-10">
      <h2 id={id} data-reveal className="text-label text-accent-text lg:col-span-3 lg:pt-1.5">
        {title}
      </h2>
      <div data-reveal lang="en" className="lg:col-span-8 lg:col-start-5">
        {children}
      </div>
    </section>
  );
}

/**
 * Résumé: the same data as the PDF (data/cv.ts), as a page, with the PDF to
 * download. Empty parts are left out. The résumé itself is in English.
 */
export default async function ResumePage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("resumePage");
  const link = cvLink(locale);
  const edu = cv.education;
  const eduDates = cvDates(edu.start, edu.end);
  const languages = cv.languages.map((l) => (l.level ? `${l.name} (${l.level})` : l.name)).join(", ");

  return (
    <>
      <PageHead label={t("label")} title={t("title")} intro={t("intro")}>
        <div className="intro-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ animationDelay: "450ms" }}>
          {cvReady && (
            <ButtonLink href={link.href} download={link.download} newTab icon={<Download />} srHint={t("download")}>
              {t("download")}
            </ButtonLink>
          )}
          {locale !== "en" && <p className="text-meta text-muted">{t("englishOnly")}</p>}
        </div>
      </PageHead>

      <div className="shell flex flex-col gap-[clamp(4rem,8vw,6rem)] py-[clamp(6rem,12vw,9rem)]">
        <Part id="cv-summary" title={t("summary")}>
          <p className="text-h3 font-display leading-snug font-medium">{cv.summary}</p>
          {cv.lookingFor && <p className="text-lead mt-4 text-muted">Looking for {cv.lookingFor}.</p>}
        </Part>

        <Part id="cv-education" title={t("education")}>
          <p className="text-h3">{edu.degree}</p>
          <p className="text-lead mt-2 text-muted">
            {edu.school}
            {eduDates && <span> · {eduDates}</span>}
            {edu.gpa && <span> · GPA {edu.gpa}</span>}
          </p>
        </Part>

        {cv.experience.length > 0 && (
          <Part id="cv-experience" title={t("experience")}>
            <div className="flex flex-col gap-10">
              {cv.experience.map((e) => (
                <div key={`${e.title}-${e.org}`}>
                  <p className="text-h3">{e.title}</p>
                  <p className="mt-1 text-muted">
                    {e.org}
                    {cvDates(e.start, e.end) && <span> · {cvDates(e.start, e.end)}</span>}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent-text" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Part>
        )}

        <Part id="cv-projects" title={t("projects")}>
          <div className="flex flex-col gap-12">
            {cv.projects.map((p) => (
              <div key={p.name}>
                <p className="text-h3">
                  {p.name}
                  {cvDates(p.start, p.end) && <span className="ml-3 text-meta font-normal text-muted">{cvDates(p.start, p.end)}</span>}
                </p>
                <p className="mt-1 text-muted">{p.context}</p>
                <p className="mt-1 text-meta text-fg/70">{p.stack.join(" · ")}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-body">
                      <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent-text" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Part>

        <Part id="cv-skills" title={t("skills")}>
          <dl className="grid gap-6 sm:grid-cols-2">
            {cv.skills.map((s) => (
              <div key={s.label}>
                <dt className="text-label text-muted">{s.label}</dt>
                <dd className="mt-2">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Part>

        {cv.awards.length > 0 && (
          <Part id="cv-awards" title={t("awards")}>
            <ul className="flex flex-col gap-3">
              {cv.awards.map((a) => (
                <li key={a.title}>
                  {a.title} · <span className="text-muted">{a.issuer}</span>
                  {a.date && <span className="text-muted"> · {a.date}</span>}
                </li>
              ))}
            </ul>
          </Part>
        )}

        <Part id="cv-languages" title={t("languages")}>
          <p className="text-lead">{languages}</p>
        </Part>
      </div>
    </>
  );
}
