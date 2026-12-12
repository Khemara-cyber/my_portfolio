import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Morph, MorphFrom, MorphTarget } from "@/components/motion/Morph";
import { LiveTag, ProjectPreview } from "@/components/demos/ProjectPreview";
import { BackLink } from "@/components/sections/case/BackLink";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { LightboxProvider, LightboxTrigger } from "@/components/sections/case/Lightbox";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { Link } from "@/i18n/navigation";
import { getNextProject, getProject, getProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { filled, isTodo } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { projectJsonLd } from "@/lib/seo";

function Copy({ text, className }: { text: string; className?: string }) {
  return <p className={cn("max-w-[62ch] text-lead", className)}>{text}</p>;
}

/** One editorial row: numbered label on the left, content on the right. */
function Chapter({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`ch-${n}`} className="grid-12 gap-y-6 py-12 md:py-16">
      <h2 id={`ch-${n}`} className="text-label col-span-4 flex items-center gap-3 self-start text-muted md:col-span-2 lg:col-span-3">
        <span lang="en" className="text-accent-ink">
          {pad(n)}
        </span>
        <span aria-hidden className="h-px w-6 bg-line-strong" />
        {title}
      </h2>
      <div className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">{children}</div>
    </section>
  );
}

/** The case study itself. Reads the slug, so it renders inside Suspense. */
export async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const project = getProject((await params).slug, locale);
  if (!project) notFound();

  const projects = getProjects(locale);
  const number = projects.findIndex((p) => p.slug === project.slug) + 1;
  const next = getNextProject(project.slug, locale);
  const team =
    project.teamSize === null ? null : project.teamSize === 1 ? t("caseStudy.solo") : t("caseStudy.teamOf", { n: project.teamSize });
  // Screens without their own blueprint borrow the cover's layout.
  const gallery = project.gallery;

  // Placeholder facts, links and chapters are left out until they're written.
  const meta = [
    { term: t("caseStudy.role"), value: filled(project.role) },
    { term: t("caseStudy.team"), value: team },
    { term: t("caseStudy.year"), value: filled(project.year) },
  ].filter((m): m is { term: string; value: string } => Boolean(m.value));

  const links = [
    { label: t("caseStudy.liveSite"), href: project.links.live },
    { label: t("caseStudy.source"), href: project.links.github },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const real = (text: string) => (isTodo(text) ? null : text);
  const built = [real(project.overview), real(project.approach), real(project.solution)].filter((x): x is string => Boolean(x));
  // Only real screenshots: never an empty box.
  const shots = gallery.filter((m) => m.src);
  // The lightbox only ever holds real images: the cover (if there is one) then the screenshots.
  const coverShot = project.cover.src ? [project.cover] : [];
  const media = [...coverShot, ...shots];

  const chapters: { title: string; body: React.ReactNode }[] = [
    ...(real(project.problem) ? [{ title: t("caseStudy.problem"), body: <Copy text={project.problem} /> }] : []),
    ...(built.length || project.features.length
      ? [
          {
            title: t("caseStudy.built"),
            body: (
              <>
                {built.map((text, i) => (
                  <Copy key={i} text={text} className={i > 0 ? "mt-6" : undefined} />
                ))}
                {project.features.length > 0 && (
                  <ul className="card mt-10 grid gap-x-8 md:grid-cols-2">
                    {project.features.map((f) => (
                      <li key={f} className="text-body flex gap-3 py-3">
                        <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent-ink" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ),
          },
        ]
      : []),
    ...(real(project.myRole) ? [{ title: t("caseStudy.myRole"), body: <Copy text={project.myRole} /> }] : []),
    ...(real(project.result) ? [{ title: t("caseStudy.result"), body: <Copy text={project.result} /> }] : []),
    ...(real(project.learned) ? [{ title: t("caseStudy.learned"), body: <Copy text={project.learned} /> }] : []),
    ...(shots.length > 0
      ? [
          {
            title: t("caseStudy.screenshots"),
            body: (
              <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                {shots.map((m, i) => (
                  <li key={m.alt} className={cn(shots.length % 2 === 1 && i === shots.length - 1 && "md:col-span-2")}>
                    <LightboxTrigger index={coverShot.length + shots.indexOf(m)} label={m.alt}>
                      <div className="relative w-full overflow-hidden rounded-(--radius-card) border border-line" style={{ aspectRatio: m.ratio }}>
                        <ProjectMedia media={m} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 36vw, 92vw" />
                      </div>
                    </LightboxTrigger>
                    <p className="text-label mt-3 text-muted">{m.alt}</p>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
  ];

  return (
    <MotionProvider>
    <LightboxProvider items={media}>
      <JsonLd data={projectJsonLd(project)} />
      <article>
        {/* Header */}
        <header className="shell relative pt-[calc(var(--nav-h)+clamp(48px,8vh,96px))]">
          <div aria-hidden className="glow absolute top-0 right-0 aspect-square w-[min(720px,110vw)] opacity-80" />
          <BackLink slug={project.slug} />

          <p className="text-label mt-12 text-accent-ink">
            {t("caseStudy.counter", { n: pad(number), total: pad(projects.length) })}
          </p>
          <h1 lang="en" className="text-hero relative mt-6 [overflow-wrap:normal] lg:text-[min(8vw,7.5rem)]">
            <MorphTarget slug={project.slug} part="title">
              <span className="inline-block">{project.name}</span>
            </MorphTarget>
          </h1>

          <div className="grid-12 mt-12 gap-y-8 md:mt-16">
            <p className="text-lead col-span-4 max-w-[48ch] text-fg/85 md:col-span-5 lg:col-span-7">{project.summary}</p>
            <ul className="col-span-4 flex flex-col gap-1 md:col-span-3 md:items-end lg:col-span-4 lg:col-start-9">
              {links.map((l) => (
                <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-label group/x inline-flex min-h-11 items-center gap-2"
                    >
                      <span className="link-draw">{l.label}</span>
                      <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-accent-ink" />
                      <span className="sr-only">{t("common.newTab")}</span>
                    </a>
                </li>
              ))}
            </ul>
          </div>

          <dl className="card mt-12 grid grid-cols-2 gap-x-6 px-6 py-0 md:mt-16 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.term} className="py-6">
                <dt className="text-label text-muted">{m.term}</dt>
                <dd className="mt-2">{m.value}</dd>
              </div>
            ))}
            <div className={cn("col-span-2 py-6", meta.length === 0 && "md:col-span-4", meta.length === 1 && "md:col-span-3")}>
              <dt className="text-label text-muted">{t("caseStudy.stack")}</dt>
              <dd className="mt-2">
                <ul lang="en" className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </header>

        {/* Cover: the screenshot once there is one, the live demo until then.
            Shares its view-transition name with the preview it was opened from. */}
        <div className="shell mt-8 md:mt-12">
          <MorphTarget slug={project.slug} part="frame">
            <div className="aspect-[16/10] w-full">
              {project.cover.src ? (
                <LightboxTrigger index={0} label={project.cover.alt}>
                  <BrowserFrame url={frameUrl(project)}>
                    <ProjectMedia media={project.cover} priority sizes="(min-width: 1328px) 1200px, 92vw" />
                  </BrowserFrame>
                </LightboxTrigger>
              ) : (
                <BrowserFrame url={frameUrl(project)} tag={<LiveTag />}>
                  <ProjectPreview slug={project.slug} media={project.cover} sizes="(min-width: 1328px) 1200px, 92vw" />
                </BrowserFrame>
              )}
            </div>
          </MorphTarget>
        </div>

        {/* Story — chapters are data, numbered in order */}
        <div className="shell section-y">
          {chapters.map((c, i) => (
            <Chapter key={c.title} n={i + 1} title={c.title}>
              {c.body}
            </Chapter>
          ))}
        </div>

        {/* Next project */}
        <nav aria-label={t("caseStudy.nextProject")} className="shell pb-(--section-y)">
          <MorphFrom slug={next.slug}>
            <Link
              href={`/work/${next.slug}`}
              className="group/next card card-hover grid-12 items-center gap-y-8 p-6 md:p-10"
            >
              <div className="col-span-4 md:col-span-5 lg:col-span-7">
                <p className="text-label text-accent-ink">{t("caseStudy.nextProject")}</p>
                <p lang="en" className="text-section mt-4 transition-colors duration-150 group-hover/next:text-accent-ink group-focus-visible/next:text-accent-ink [overflow-wrap:normal]">
                  <Morph slug={next.slug} part="title">
                    <span className="inline-block">{next.name}</span>
                  </Morph>
                </p>
                <p className="mt-4 line-clamp-3 max-w-[44ch] text-muted">{next.summary}</p>
              </div>
              <div className="col-span-4 md:col-span-3 lg:col-span-5">
                <Morph slug={next.slug} part="frame">
                  <div className="aspect-[16/10] w-full">
                    <BrowserFrame url={frameUrl(next)} tag={next.cover.src ? undefined : <LiveTag />} className="transition-[border-color] duration-200 group-hover/next:border-line-strong">
                      <ProjectPreview slug={next.slug} media={next.cover} sizes="(min-width: 1024px) 40vw, 92vw" />
                    </BrowserFrame>
                  </div>
                </Morph>
              </div>
            </Link>
          </MorphFrom>
        </nav>
      </article>
    </LightboxProvider>
    </MotionProvider>
  );
}
