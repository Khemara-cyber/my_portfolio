import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { LiveTag, ProjectPreview } from "@/components/demos/ProjectPreview";
import { BackLink } from "@/components/sections/case/BackLink";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { LightboxProvider, LightboxTrigger } from "@/components/sections/case/Lightbox";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import Link from "next/link";
import { getNextProject, getProject, projects, teamLabel } from "@/data/projects";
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
    <section aria-labelledby={`ch-${n}`} className="grid-12 gap-y-6 border-t border-line py-12 md:py-16">
      <h2 id={`ch-${n}`} className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">
        {pad(n)} — {title}
      </h2>
      <div className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">{children}</div>
    </section>
  );
}

/** The case study itself. Reads the slug, so it renders inside Suspense. */
export async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const number = projects.indexOf(project) + 1;
  const next = getNextProject(project.slug);
  // Screens without their own blueprint borrow the cover's layout.
  const gallery = project.gallery.map((m) => ({ ...m, placeholder: m.placeholder ?? project.cover.placeholder }));
  const media = [project.cover, ...gallery];

  // Placeholder facts, links and chapters are left out until they're written.
  const meta = [
    { term: "Role", value: filled(project.role) },
    { term: "Team", value: filled(teamLabel(project)) },
    { term: "Year", value: filled(project.year) },
  ].filter((m): m is { term: string; value: string } => Boolean(m.value));

  const links = [
    { label: "Live site", href: project.links.live },
    { label: "Source code", href: project.links.github },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const real = (text: string) => (isTodo(text) ? null : text);
  const built = [real(project.overview), real(project.approach), real(project.solution)].filter((t): t is string => Boolean(t));
  // Only real screenshots: never an empty box.
  const shots = gallery.filter((m) => m.src);

  const chapters: { title: string; body: React.ReactNode }[] = [
    ...(real(project.problem) ? [{ title: "The problem", body: <Copy text={project.problem} /> }] : []),
    ...(built.length || project.features.length
      ? [
          {
            title: "What I built",
            body: (
              <>
                {built.map((t, i) => (
                  <Copy key={i} text={t} className={i > 0 ? "mt-6" : undefined} />
                ))}
                {project.features.length > 0 && (
                  <ul className="mt-8 grid gap-x-8 md:grid-cols-2">
                    {project.features.map((f) => (
                      <li key={f} className="text-body border-b border-line py-4">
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
    ...(real(project.myRole) ? [{ title: "My role", body: <Copy text={project.myRole} /> }] : []),
    ...(real(project.result) ? [{ title: "Result", body: <Copy text={project.result} /> }] : []),
    ...(real(project.learned) ? [{ title: "What I learned", body: <Copy text={project.learned} /> }] : []),
    ...(shots.length > 0
      ? [
          {
            title: "Screenshots",
            body: (
              <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                {shots.map((m, i) => (
                  <li key={m.alt} className={cn(shots.length % 2 === 1 && i === shots.length - 1 && "md:col-span-2")}>
                    <LightboxTrigger index={gallery.indexOf(m) + 1} label={m.alt}>
                      <div className="relative w-full overflow-hidden rounded-xs border border-line" style={{ aspectRatio: m.ratio }}>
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
        <header className="shell pt-[calc(var(--nav-h)+clamp(48px,8vh,96px))]">
          <BackLink slug={project.slug} />

          <p className="text-label mt-12 text-muted md:mt-12">
            Case study {pad(number)} <span aria-hidden>/</span>
            <span className="sr-only">of</span> {pad(projects.length)}
          </p>
          <h1 className="text-section mt-6 [overflow-wrap:normal]">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
              <span className="inline-block">{project.name}</span>
            </ViewTransition>
          </h1>

          <div className="grid-12 mt-12 gap-y-8 md:mt-16">
            <p className="text-h3 col-span-4 max-w-[36ch] md:col-span-5 lg:col-span-6">{project.summary}</p>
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
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 border-t border-line md:mt-16 md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.term} className="py-6">
                <dt className="text-label text-muted">{m.term}</dt>
                <dd className="mt-2">{m.value}</dd>
              </div>
            ))}
            <div className={cn("col-span-2 py-6", meta.length === 0 && "md:col-span-4", meta.length === 1 && "md:col-span-3")}>
              <dt className="text-label text-muted">Stack</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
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
          <ViewTransition name={`frame-${project.slug}`} share="morph" default="none">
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
          </ViewTransition>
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
        <nav aria-label="Next project" className="border-t border-line">
          <Link
            href={`/work/${next.slug}`}
            className="group/next shell grid-12 items-center gap-y-8 py-16 md:py-24"
          >
            <div className="col-span-4 md:col-span-5 lg:col-span-7">
              <p className="text-label text-muted">Next project</p>
              <p className="text-section mt-4 transition-colors duration-150 group-hover/next:text-accent-ink group-focus-visible/next:text-accent-ink [overflow-wrap:normal]">
                <ViewTransition name={`title-${next.slug}`} share="morph" default="none">
                  <span className="inline-block">{next.name}</span>
                </ViewTransition>
              </p>
              <p className="mt-4 max-w-[44ch] text-muted">{next.summary}</p>
            </div>
            <div className="col-span-4 md:col-span-3 lg:col-span-5">
              <ViewTransition name={`frame-${next.slug}`} share="morph" default="none">
                <div className="aspect-[16/10] w-full">
                  <BrowserFrame url={frameUrl(next)} tag={next.cover.src ? undefined : <LiveTag />} className="transition-[border-color] duration-150 group-hover/next:border-muted">
                    <ProjectPreview slug={next.slug} media={next.cover} sizes="(min-width: 1024px) 40vw, 92vw" />
                  </BrowserFrame>
                </div>
              </ViewTransition>
            </div>
          </Link>
        </nav>
      </article>
    </LightboxProvider>
    </MotionProvider>
  );
}
