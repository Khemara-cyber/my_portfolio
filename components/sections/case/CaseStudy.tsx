import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LightboxProvider, LightboxTrigger } from "@/components/sections/case/Lightbox";
import { JsonLd } from "@/components/ui/JsonLd";
import { hasMedia, ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getNextProject, getProject, teamLabel } from "@/data/projects";
import { filled } from "@/lib/content";
import { projectJsonLd } from "@/lib/seo";

/** A titled block in the reading column. Skipped while its copy is a placeholder. */
function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12 first:mt-0 md:mt-14">
      <h2 className="text-label text-muted">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return <p className="max-w-[62ch] text-[1.0625rem] leading-[1.7]">{text}</p>;
}

/** The case study itself. Reads the slug, so it renders inside Suspense. */
export async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  // Only real screenshots are shown; missing ones are simply left out.
  const cover = hasMedia(project.cover) ? project.cover : null;
  const gallery = project.gallery.filter(hasMedia);
  const media = cover ? [cover, ...gallery] : gallery;

  const facts = [
    { term: "Role", value: filled(project.role) },
    { term: "Team", value: filled(teamLabel(project)) },
    { term: "Year", value: filled(project.year) },
    { term: "Duration", value: filled(project.duration) },
    { term: "Stack", value: project.stack.join(", ") },
  ].filter((f): f is { term: string; value: string } => f.value !== null);

  const links = [
    { label: "Live site", href: project.links.live },
    { label: "Source code", href: project.links.github },
  ].filter((l): l is { label: string; href: string } => l.href !== null);

  const story = [
    { title: "The problem", text: filled(project.problem) },
    { title: "How I built it", text: filled(project.approach) },
    { title: "What it does", text: filled(project.solution) },
  ];
  const after = [
    { title: "Result", text: filled(project.result) },
    { title: "What I learned", text: filled(project.learned) },
  ];

  return (
    <LightboxProvider items={media}>
      <JsonLd data={projectJsonLd(project)} />
      <article>
        <header className="shell page-top">
          <TransitionLink
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-fg focus-visible:text-fg"
          >
            <ArrowLeft aria-hidden strokeWidth={1.25} className="size-4" />
            All work
          </TransitionLink>

          <div className="grid-12 mt-10 gap-y-8 md:mt-16">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h1 className="text-display-xl [overflow-wrap:normal]">{project.name}</h1>
              <p className="mt-4 max-w-[40ch] text-[1.125rem] text-muted">{project.summary}</p>
            </div>
            <dl className="col-span-4 grid content-end gap-3 text-sm md:col-span-8 md:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[6rem_1fr] gap-4">
                  <dt className="text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              {links.length > 0 && (
                <div className="grid grid-cols-[6rem_1fr] gap-4">
                  <dt className="text-muted">Links</dt>
                  <dd className="flex flex-wrap gap-x-4">
                    {links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="u-link">
                        {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </header>

        {/* Cover: the screenshot's own ratio, up to 1200px wide. Only when a real one exists. */}
        {cover && (
          <div className="shell mt-10 md:mt-14">
            <LightboxTrigger index={0} label={cover.alt}>
              <div className="relative mx-auto w-full max-w-[1200px] overflow-hidden bg-surface" style={{ aspectRatio: cover.ratio }}>
                <ProjectMedia media={cover} priority sizes="(min-width: 1320px) 1200px, 92vw" />
              </div>
            </LightboxTrigger>
          </div>
        )}

        {/* Reading column */}
        <div className="shell grid-12 section-y-tight">
          <div className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-7 lg:col-start-4">
            <p className="text-h3 font-normal">{project.overview}</p>

            {story.map((s) =>
              s.text ? (
                <Part key={s.title} title={s.title}>
                  <Prose text={s.text} />
                </Part>
              ) : null,
            )}

            <Part title="Key features">
              <ul className="max-w-[62ch] list-disc pl-5 text-[1.0625rem] leading-[1.7] marker:text-muted">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </Part>
          </div>
        </div>

        {/* Screens, large and one per row. Only real screenshots. */}
        {gallery.length > 0 && (
          <section aria-label="Screens" className="shell flex flex-col gap-12 md:gap-16">
            {gallery.map((m, i) => (
              <figure key={m.alt} className="mx-auto w-full max-w-[1200px]">
                <LightboxTrigger index={(cover ? 1 : 0) + i} label={m.alt}>
                  <div className="relative w-full overflow-hidden bg-surface" style={{ aspectRatio: m.ratio }}>
                    <ProjectMedia media={m} sizes="(min-width: 1320px) 1200px, 92vw" />
                  </div>
                </LightboxTrigger>
                <figcaption className="mt-3 text-sm text-muted">{m.alt}</figcaption>
              </figure>
            ))}
          </section>
        )}

        {after.some((a) => a.text) && (
          <div className="shell grid-12 pt-(--section-y-tight)">
            <div className="col-span-4 md:col-span-7 md:col-start-2 lg:col-span-7 lg:col-start-4">
              {after.map((a) =>
                a.text ? (
                  <Part key={a.title} title={a.title}>
                    <Prose text={a.text} />
                  </Part>
                ) : null,
              )}
            </div>
          </div>
        )}

        <nav aria-label="Next project" className="shell mt-(--section-y)">
          <TransitionLink href={`/work/${next.slug}`} className="group block border-t border-line py-(--section-y-tight)">
            <p className="text-sm text-muted">Next project</p>
            <p className="text-h1 mt-3 transition-colors duration-150 group-hover:text-accent-ink group-focus-visible:text-accent-ink [overflow-wrap:normal]">
              {next.name}
            </p>
            <p className="mt-4 max-w-[44ch] text-muted">{next.summary}</p>
          </TransitionLink>
        </nav>
      </article>
    </LightboxProvider>
  );
}
