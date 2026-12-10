import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { LightboxProvider, LightboxTrigger } from "@/components/sections/case/Lightbox";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getNextProject, getProject, projects, teamLabel } from "@/data/projects";
import { filled, isTodo } from "@/lib/content";
import { cn, pad } from "@/lib/utils";
import { JsonLd } from "@/components/ui/JsonLd";
import { projectJsonLd } from "@/lib/seo";

function Copy({ text, className }: { text: string; className?: string }) {
  return <p className={cn("max-w-[62ch] text-[1.1875rem] leading-[1.55]", className)}>{text}</p>;
}

/** One editorial row: numbered label on the left, content on the right. */
function Chapter({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`ch-${n}`} className="grid-12 gap-y-6 border-t border-line py-12 md:py-16">
      <h2 id={`ch-${n}`} className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">
        ({pad(n)}) — {title}
      </h2>
      <InView className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">{children}</InView>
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
    { term: "Duration", value: filled(project.duration) },
  ].filter((m): m is { term: string; value: string } => Boolean(m.value));

  const links = [
    { label: "Live site", href: project.links.live },
    { label: "Source code", href: project.links.github },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  const prose = (title: string, text: string) => (isTodo(text) ? [] : [{ title, body: <Copy text={text} /> }]);

  const chapters: { title: string; body: React.ReactNode }[] = [
    ...prose("Overview", project.overview),
    ...prose("Problem", project.problem),
    ...prose("Approach", project.approach),
    ...prose("Solution", project.solution),
    {
      title: "Key features",
      body: (
        <ol className="grid gap-x-8 md:grid-cols-2">
          {project.features.map((f, i) => (
            <li key={f} className="flex gap-4 border-b border-line py-4">
              <span aria-hidden className="text-label pt-1 text-muted tabular-nums">
                {pad(i + 1)}
              </span>
              {f}
            </li>
          ))}
        </ol>
      ),
    },
    ...(gallery.length > 0
      ? [
          {
            title: "Screens",
            body: (
              <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
                {gallery.map((m, i) => (
                  <li
                    key={m.alt}
                    // An odd last item spans both columns so the grid never ends with a hole.
                    className={cn(gallery.length % 2 === 1 && i === gallery.length - 1 && "md:col-span-2")}
                  >
                    <LightboxTrigger index={i + 1} label={m.alt}>
                      <div className="relative w-full overflow-hidden border border-line" style={{ aspectRatio: m.ratio }}>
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
    ...prose("Result", project.result),
    ...prose("What I learned", project.learned),
  ];

  return (
    <LightboxProvider items={media}>
      <JsonLd data={projectJsonLd(project)} />
      <article>
        {/* Header */}
        <header className="shell pt-[calc(var(--nav-h)+clamp(48px,8vh,96px))]">
          <TransitionLink href="/work" className="text-label group/back inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg">
            <ArrowLeft
              aria-hidden
              strokeWidth={1.25}
              className="size-3.5 transition-transform duration-150 ease-out group-hover/back:-translate-x-0.5"
            />
            All work
          </TransitionLink>

          <p className="text-label mt-10 text-muted md:mt-12">
            Case study {pad(number)} <span aria-hidden>/</span>
            <span className="sr-only">of</span> {pad(projects.length)}
          </p>
          <h1 className="text-h1 mt-5 [overflow-wrap:normal]">{project.name}</h1>

          <div className="grid-12 mt-10 gap-y-8 md:mt-14">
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
                      <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                </li>
              ))}
            </ul>
          </div>

          {meta.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-x-6 border-t border-line md:mt-12 md:grid-cols-4">
              {meta.map((m) => (
                <div key={m.term} className="py-5">
                  <dt className="text-label text-muted">{m.term}</dt>
                  <dd className="mt-1.5">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="border-t border-line py-6">
            <p className="text-label text-muted">Stack</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="text-label rounded-xs border border-line px-3 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Cover */}
        <div className="shell mt-8 md:mt-12">
          <InView variant="fade">
            <LightboxTrigger index={0} label={project.cover.alt}>
              <div className="aspect-[16/10] w-full">
                <BrowserFrame url={frameUrl(project)}>
                  <ProjectMedia media={project.cover} priority sizes="(min-width: 1328px) 1200px, 92vw" />
                </BrowserFrame>
              </div>
            </LightboxTrigger>
          </InView>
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
          <TransitionLink
            href={`/work/${next.slug}`}
            className="group/next shell grid-12 items-center gap-y-8 py-16 md:py-20"
          >
            <div className="col-span-4 md:col-span-5 lg:col-span-7">
              <p className="text-label text-muted">Next project</p>
              <p className="text-h1 mt-4 transition-colors duration-150 group-hover/next:text-accent-ink group-focus-visible/next:text-accent-ink [overflow-wrap:normal]">
                {next.name}
              </p>
              <p className="mt-4 max-w-[44ch] text-muted">{next.summary}</p>
            </div>
            <div className="col-span-4 md:col-span-3 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-line">
                <div className="absolute inset-0 transition-[scale] duration-150 ease-out group-hover/next:scale-[1.02] motion-reduce:transition-none">
                  <ProjectMedia media={next.cover} sizes="(min-width: 1024px) 40vw, 92vw" />
                </div>
              </div>
            </div>
          </TransitionLink>
        </nav>
      </article>
    </LightboxProvider>
  );
}
