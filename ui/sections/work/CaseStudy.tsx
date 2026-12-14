import { ViewTransition, type ReactNode } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getNextProject, getProject, getProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { projectJsonLd } from "@/lib/seo";
import { pad } from "@/lib/utils";
import { ProjectPreview } from "@/ui/demos/ProjectPreview";
import { RevealWords } from "@/ui/motion/RevealWords";
import { JsonLd } from "@/ui/primitives/JsonLd";
import { Light } from "@/ui/primitives/Light";

/** One chapter: a numbered label on the left, the story on the right. */
function Chapter({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`ch-${n}`} className="grid gap-5 lg:grid-cols-12 lg:gap-10">
      <h2 id={`ch-${n}`} data-reveal className="text-label flex gap-3 self-start text-muted lg:col-span-3 lg:pt-2">
        <span lang="en" className="text-accent-text">
          {pad(n)}
        </span>
        {title}
      </h2>
      <div data-reveal className="lg:col-span-8 lg:col-start-5">
        {children}
      </div>
    </section>
  );
}

const Copy = ({ text, lang }: { text: string; lang: string }) => (
  <p lang={lang} className="text-lead max-w-[60ch] text-fg/90">
    {text}
  </p>
);

/**
 * A case study. The name, the one-line story and the facts; the product
 * running in its frame (morphed from the list); then the chapters, each
 * only if it has been written; then the next project, in the light.
 * Reads the slug, so it renders inside Suspense.
 */
export async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const project = getProject((await params).slug, locale);
  if (!project) notFound();

  const all = getProjects(locale);
  const number = all.findIndex((p) => p.slug === project.slug) + 1;
  const next = getNextProject(project.slug, locale);
  const team = project.teamSize === null ? null : project.teamSize === 1 ? t("caseStudy.solo") : t("caseStudy.teamOf", { n: project.teamSize });

  const facts = [
    { term: t("caseStudy.role"), value: filled(project.role) },
    { term: t("caseStudy.team"), value: team },
    { term: t("caseStudy.year"), value: filled(project.year) },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));

  const links = [
    { label: t("caseStudy.liveSite"), href: project.links.live },
    { label: t("caseStudy.source"), href: project.links.github },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const real = (text: string) => (isTodo(text) ? null : text);
  const shots = project.gallery.filter((m) => m.src);
  const chapters = [
    { title: t("caseStudy.overview"), body: real(project.overview) && <Copy lang={locale} text={project.overview} /> },
    { title: t("caseStudy.myRole"), body: real(project.myRole) && <Copy lang={locale} text={project.myRole} /> },
    { title: t("caseStudy.problem"), body: real(project.problem) && <Copy lang={locale} text={project.problem} /> },
    { title: t("caseStudy.approach"), body: real(project.approach) && <Copy lang={locale} text={project.approach} /> },
    {
      title: t("caseStudy.built"),
      body: (real(project.solution) || project.features.length > 0) && (
        <>
          {real(project.solution) && <Copy lang={locale} text={project.solution} />}
          {project.features.length > 0 && (
            <ul className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} lang={locale} className="flex gap-3 text-body text-muted">
                  <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent-text" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    { title: t("caseStudy.result"), body: real(project.result) && <Copy lang={locale} text={project.result} /> },
    { title: t("caseStudy.learned"), body: real(project.learned) && <Copy lang={locale} text={project.learned} /> },
    {
      title: t("caseStudy.screenshots"),
      body: shots.length > 0 && (
        <div className="grid gap-6">
          {shots.map((m) => (
            <div key={m.src} className="relative overflow-hidden rounded-[clamp(12px,1.6vw,24px)] bg-surface" style={{ aspectRatio: m.ratio }}>
              <Image src={m.src!} alt={m.alt} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      ),
    },
  ].filter((c) => Boolean(c.body));

  return (
    <article aria-labelledby="cs-title">
      <JsonLd data={projectJsonLd(project)} />

      <header className="shell relative isolate pt-[calc(var(--nav-h)+clamp(2.5rem,7vw,5rem))]">
        <Light className="-top-[40%] right-[-20%] w-[min(900px,150vw)]" />
        <Link href="/work" className="group/back intro-rise inline-flex min-h-11 items-center gap-2 text-ui text-muted transition-colors duration-200 hover:text-fg">
          <ArrowLeft aria-hidden strokeWidth={1.75} className="size-4 transition-transform duration-200 group-hover/back:-translate-x-1" />
          {t("caseStudy.allWork")}
        </Link>
        <p className="text-label intro-rise mt-10 text-muted md:mt-14" style={{ animationDelay: "80ms" }}>
          <span className="text-accent-text">{t("caseStudy.label")}</span> · {pad(number)} / {pad(all.length)}
        </p>
        <h1 id="cs-title" lang="en" className="mt-4 font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.92] font-bold tracking-[-0.05em]">
          <span className="intro-word" style={{ animationDelay: "120ms" }}>
            {project.name}
          </span>
        </h1>

        <div className="intro-rise mt-10 grid gap-10 lg:grid-cols-12" style={{ animationDelay: "300ms" }}>
          <p lang={locale} className="text-lead max-w-[48ch] text-fg/90 lg:col-span-7">
            {project.summary}
          </p>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 text-meta lg:col-span-4 lg:col-start-9">
            {facts.map((f) => (
              <div key={f.term}>
                <dt className="text-label text-muted">{f.term}</dt>
                <dd lang={locale} className="mt-1.5 text-fg">
                  {f.value}
                </dd>
              </div>
            ))}
            <div className="col-span-2">
              <dt className="text-label text-muted">{t("caseStudy.stack")}</dt>
              <dd lang="en" className="mt-1.5 text-fg">
                {project.stack.join(" · ")}
              </dd>
            </div>
          </dl>
        </div>

        {links.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-x-6">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="group/l inline-flex min-h-11 items-center gap-1.5 font-semibold">
                  <span className="link-draw">{l.label}</span>
                  <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text" />
                  <span className="sr-only">{t("common.newTab")}</span>
                </a>
              </li>
            ))}
          </ul>
        )}

        <ViewTransition name={`frame-${project.slug}`} share="morph" default="none">
          <div className="intro-rise relative mt-14 aspect-[16/10] overflow-hidden rounded-[clamp(16px,2.2vw,32px)] bg-surface shadow-(--shadow-card) md:mt-20" style={{ animationDelay: "420ms" }}>
            <ProjectPreview slug={project.slug} media={project.cover} sizes="(min-width: 1280px) 1240px, 100vw" priority />
          </div>
        </ViewTransition>
      </header>

      <div className="shell flex flex-col gap-[clamp(4rem,8vw,7rem)] py-(--section-y)">
        {chapters.map((c, i) => (
          <Chapter key={c.title} n={i + 1} title={c.title}>
            {c.body}
          </Chapter>
        ))}
      </div>

      {next && next.slug !== project.slug && (
        <nav aria-label={t("caseStudy.nextProject")} className="shell relative isolate pb-8">
          <Link href={`/work/${next.slug}`} className="group/next flex flex-col items-center py-[clamp(4rem,10vw,8rem)] text-center">
            <Light className="top-1/2 left-1/2 w-[min(800px,140vw)] -translate-1/2" />
            <span data-reveal className="text-label text-accent-text">
              {t("caseStudy.nextProject")}
            </span>
            <RevealWords
              as="span"
              lang="en"
              text={next.name}
              className="mt-4 font-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] font-bold tracking-[-0.05em] transition-colors duration-300 group-hover/next:text-accent-text"
            />
            <span data-reveal lang={locale} className="mt-6 max-w-[48ch] text-muted transition-colors duration-200 group-hover/next:text-fg">
              {next.summary}
            </span>
            <span data-reveal aria-hidden className="mt-6 inline-flex size-12 items-center justify-center rounded-full bg-accent text-on-accent transition-[scale] duration-300 group-hover/next:scale-110">
              <ArrowRight strokeWidth={2} className="size-5" />
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
}
