import { existsSync } from "node:fs";
import { join } from "node:path";
import { ViewTransition, type ReactNode } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getNextProject, getProject, getProjects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { projectJsonLd } from "@/lib/seo";
import { pad } from "@/lib/utils";
import { ProjectPreview } from "@/features/work/project-preview";
import { RevealText } from "@/components/motion/reveal-text";
import { ReadingProgress } from "@/features/case-study/reading-progress";
import { JsonLd } from "@/components/ui/json-ld";
import { TechName } from "@/components/ui/tech-name";

/** One chapter: a numbered label on the left, the story on the right. */
function Chapter({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`ch-${n}`} className="grid gap-5 lg:grid-cols-12 lg:gap-10">
      <h2 id={`ch-${n}`} className="text-label flex gap-3 self-start text-muted lg:col-span-3 lg:pt-2">
        <span lang="en" className="text-accent-text">
          {pad(n)}
        </span>
        {title}
      </h2>
      <div className="lg:col-span-8 lg:col-start-5">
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
 * A case study. The name, the one-line story and the meta row (role, team,
 * year, stack with logos); the product running in its frame (morphed from
 * the list); then the chapters: problem, my role, what I built, key
 * decisions, challenges, result and lessons, screens. Each only if it has
 * real content. Then the next project.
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
  // Screenshot slots show only once the file is really in public/
  const shots = project.gallery.filter((m) => m.src && existsSync(join(process.cwd(), "public", m.src)));
  const decisions = project.decisions.filter((d) => real(d.title) && real(d.why));
  const challenges = project.challenges.filter((c) => real(c.challenge) && real(c.solution));
  const built = real(project.overview) || real(project.approach) || real(project.solution) || project.features.length > 0;

  // The story, in order. A chapter with nothing real in it isn't shown.
  const chapters = [
    { title: t("caseStudy.problem"), body: real(project.problem) && <Copy lang={locale} text={project.problem} /> },
    { title: t("caseStudy.myRole"), body: real(project.myRole) && <Copy lang={locale} text={project.myRole} /> },
    {
      title: t("caseStudy.built"),
      body: built && (
        <div className="flex flex-col gap-6">
          {[project.overview, project.approach, project.solution].filter(real).map((text) => (
            <Copy key={text} lang={locale} text={text} />
          ))}
          {project.features.length > 0 && (
            <ul className="mt-2 grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} lang={locale} className="flex gap-3 text-body text-muted">
                  <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent-text" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      ),
    },
    {
      title: t("caseStudy.decisions"),
      body: decisions.length > 0 && (
        <ol className="flex flex-col gap-8">
          {decisions.map((d, i) => (
            <li key={d.title} className="grid gap-2 border-t border-border pt-6">
              <h3 lang={locale} className="text-h3 flex gap-3">
                <span aria-hidden className="text-accent-text tabular-nums">{pad(i + 1)}</span>
                {d.title}
              </h3>
              <p lang={locale} className="text-body max-w-[60ch] text-muted">
                <span className="text-fg">{t("caseStudy.why")} </span>
                {d.why}
              </p>
            </li>
          ))}
        </ol>
      ),
    },
    {
      title: t("caseStudy.challenges"),
      body: challenges.length > 0 && (
        <ul className="flex flex-col gap-8">
          {challenges.map((c) => (
            <li key={c.challenge} className="grid gap-2 border-t border-border pt-6">
              <h3 lang={locale} className="text-h3">
                {c.challenge}
              </h3>
              <p lang={locale} className="text-body max-w-[60ch] text-muted">
                <span className="text-fg">{t("caseStudy.how")} </span>
                {c.solution}
              </p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: t("caseStudy.resultLearned"),
      body: (real(project.result) || real(project.learned)) && (
        <div className="flex flex-col gap-6">
          {real(project.result) && <Copy lang={locale} text={project.result} />}
          {real(project.learned) && <Copy lang={locale} text={project.learned} />}
        </div>
      ),
    },
    {
      title: t("caseStudy.screens"),
      body: shots.length > 0 && (
        <div className="grid gap-6">
          {shots.map((m) => (
            <div key={m.src} data-reveal="image" className="relative overflow-hidden rounded-[clamp(12px,1.6vw,24px)] border border-border bg-surface" style={{ aspectRatio: m.ratio }}>
              <Image src={m.src!} alt={m.alt} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-cover" />
            </div>
          ))}
        </div>
      ),
    },
  ].filter((c) => Boolean(c.body));

  return (
    <article id="case-study" aria-labelledby="cs-title">
      <JsonLd data={projectJsonLd(project)} />
      <ReadingProgress target="#case-study" />

      <header className="shell relative isolate pt-[calc(var(--nav-h)+clamp(2.5rem,7vw,5rem))]">
        <Link href="/work" className="group/back inline-flex min-h-11 items-center gap-2 text-ui text-muted transition-colors duration-(--dur-small) hover:text-fg">
          <ArrowLeft aria-hidden strokeWidth={1.75} className="size-4 transition-transform duration-(--dur-small) group-hover/back:-translate-x-1" />
          {t("caseStudy.allWork")}
        </Link>
        <p className="text-label mt-10 text-muted md:mt-14">
          <span className="text-accent-text">{t("caseStudy.label")}</span> · {pad(number)} / {pad(all.length)}
        </p>
        {/* Arrives by morphing from the project row (or the previous case study) */}
        <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
          <h1 id="cs-title" lang="en" className="mt-4 font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.92] font-bold tracking-[-0.05em]">
            {project.name}
          </h1>
        </ViewTransition>

        <p lang={locale} className="text-lead mt-8 max-w-[56ch] text-fg/90">
          {project.summary}
        </p>

        {/* Meta row: Role · Team · Year · Stack (what's known) */}
        <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-border pt-6 text-meta">
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="text-label text-muted">{f.term}</dt>
              <dd lang={locale} className="mt-2 text-fg">
                {f.value}
              </dd>
            </div>
          ))}
          <div className="min-w-0 basis-full sm:basis-auto">
            <dt className="text-label text-muted">{t("caseStudy.stack")}</dt>
            <dd className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-fg">
              {project.stack.map((x) => (
                <TechName key={x} label={x} locale={locale} />
              ))}
            </dd>
          </div>
        </dl>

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
          <div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-[clamp(16px,2.2vw,32px)] bg-surface shadow-(--shadow-card) md:mt-20">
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
            <span className="text-label text-accent-text">
              {t("caseStudy.nextProject")}
            </span>
            <ViewTransition name={`title-${next.slug}`} share="morph" default="none">
              <RevealText
                as="span"
                lang="en"
                text={next.name}
                className="mt-4 block font-display text-[clamp(3rem,9vw,8rem)] leading-[0.95] font-bold tracking-[-0.05em] transition-colors duration-(--dur-small) group-hover/next:text-fg/80"
              />
            </ViewTransition>
            <span lang={locale} className="mt-6 max-w-[48ch] text-muted transition-colors duration-(--dur-small) group-hover/next:text-fg">
              {next.summary}
            </span>
            {/* Hover: the outlined circle fills with red, the arrow nudges 3px */}
            <span aria-hidden className="mt-6 inline-flex size-12 items-center justify-center rounded-full border border-border-strong text-fg transition-colors duration-(--dur-micro) group-hover/next:border-accent group-hover/next:bg-accent group-hover/next:text-on-accent">
              <ArrowRight strokeWidth={2} className="size-5 transition-transform duration-(--dur-micro) group-hover/next:translate-x-[3px]" />
            </span>
          </Link>
        </nav>
      )}
    </article>
  );
}
