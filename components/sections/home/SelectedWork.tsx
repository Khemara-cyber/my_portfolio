import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { KhmerMotif } from "@/components/ui/KhmerOrnament";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { projects, teamLabel, type Media, type Project } from "@/data/projects";
import { activeSocials } from "@/data/site";
import { filled } from "@/lib/content";
import { pad } from "@/lib/utils";

/**
 * (04) Selected Work. Desktop: one pinned row — title panel, three wide
 * project panels, closing panel. Panels are sized like the rest of the
 * page (about 2/3 of the screen, images ~300px tall), and the pin is capped
 * at 1.5 screens of scrolling (see HorizontalScroll).
 */
export function SelectedWork() {
  const github = activeSocials.find((s) => s.label === "GitHub");
  // The featured project was just shown full-screen above, so it closes
  // the row instead of opening it, and shows a different screen.
  const ordered = [...projects.filter((p) => !p.featured), ...projects.filter((p) => p.featured)];

  return (
    <HorizontalScroll labelledBy="work-title" className="relative border-t border-line motion-safe:lg:h-svh motion-safe:lg:overflow-hidden">
      <div className="relative h-full motion-safe:lg:overflow-x-auto motion-safe:lg:[scrollbar-width:none] motion-safe:lg:in-data-[hs-ready]:overflow-x-clip">
        <div data-hs-track className="flex flex-col will-change-transform motion-safe:lg:h-full motion-safe:lg:w-max motion-safe:lg:flex-row">
          {/* Title panel */}
          <div data-hs-panel className="shell flex flex-col justify-end pt-24 pb-12 motion-safe:lg:mx-0 motion-safe:lg:w-[30vw] motion-safe:lg:max-w-none motion-safe:lg:shrink-0 motion-safe:lg:pb-24">
            <p className="text-label text-muted">(04) — Selected work</p>
            <h2 id="work-title" className="text-h1 mt-5">
              Selected <em>work</em>
            </h2>
            <p className="mt-8 max-w-[34ch] text-muted">
              Three web platforms: what each one does, the part I built, and how.
            </p>
            <p aria-hidden className="text-label mt-12 hidden items-center gap-3 text-muted motion-safe:lg:flex">
              Keep scrolling <ArrowRight strokeWidth={1.25} className="size-4" />
            </p>
          </div>

          {ordered.map((project, i) => (
            <ProjectPanel
              key={project.slug}
              project={project}
              index={i}
              media={project.featured ? (project.gallery[0] ?? project.cover) : project.cover}
            />
          ))}

          {/* Closing panel */}
          <div
            data-hs-panel
            className="shell flex flex-col justify-center gap-8 border-t border-line py-16 md:py-24 motion-safe:lg:mx-0 motion-safe:lg:w-[32vw] motion-safe:lg:max-w-none motion-safe:lg:shrink-0 motion-safe:lg:border-t-0 motion-safe:lg:border-l motion-safe:lg:px-[3vw]"
          >
            <KhmerMotif className="text-muted" />
            <TransitionLink href="/work" className="group/all inline-flex items-baseline gap-4">
              <span className="text-h2 link-draw">All work</span>
              <ArrowUpRight
                aria-hidden
                strokeWidth={1}
                className="size-8 text-accent-ink transition-transform duration-150 ease-out group-hover/all:translate-x-1 group-hover/all:-translate-y-1"
              />
            </TransitionLink>
            <p className="max-w-[36ch] text-muted">
              Filter by team or solo builds, or read the code directly.
            </p>
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/gh text-label inline-flex min-h-11 items-center gap-2"
              >
                <span className="link-draw">Code on GitHub</span>
                <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Progress readout — desktop only, where the row is pinned */}
      <div aria-hidden className="shell pointer-events-none absolute inset-x-0 bottom-6 hidden items-center gap-6 motion-safe:lg:flex">
        <span className="text-label text-muted tabular-nums">
          <span data-hs-count>01</span> / {pad(projects.length)}
        </span>
        <span className="relative h-px flex-1 bg-line">
          <span data-hs-progress className="absolute inset-0 origin-left scale-x-0 bg-fg" />
        </span>
      </div>
    </HorizontalScroll>
  );
}

function ProjectPanel({ project, index, media }: { project: Project; index: number; media: Media }) {
  const href = `/work/${project.slug}`;

  return (
    <article
      data-hs-panel
      data-hs-project
      aria-labelledby={`project-${project.slug}`}
      className="shell flex flex-col justify-center border-t border-line py-16 md:py-24 motion-safe:lg:mx-0 motion-safe:lg:w-[min(66vw,900px)] motion-safe:lg:max-w-none motion-safe:lg:shrink-0 motion-safe:lg:border-t-0 motion-safe:lg:border-l motion-safe:lg:px-[3vw] motion-safe:lg:py-0"
    >
      <div className="grid-12 items-end gap-y-10">
        {/* Media first on small screens (visual hook), right on desktop */}
        <div className="col-span-4 [perspective:1200px] md:col-span-8 lg:order-2 lg:col-span-7 xl:col-span-8">
          <TransitionLink
            href={href}
            tabIndex={-1}
            aria-hidden
            className="block"
          >
            <div data-tilt className="relative aspect-[16/10] origin-bottom will-change-transform">
              <BrowserFrame url={frameUrl(project)}>
                <ProjectMedia media={media} sizes="(min-width: 1024px) 40vw, 100vw" />
              </BrowserFrame>
            </div>
          </TransitionLink>
        </div>

        <div className="col-span-4 md:col-span-6 lg:order-1 lg:col-span-5 xl:col-span-4">
          <p className="text-label flex justify-between text-muted">
            <span>{pad(index + 1)}</span>
            <span>{filled(project.year)}</span>
          </p>
          <h3 id={`project-${project.slug}`} className="text-title mt-4 [overflow-wrap:normal] lg:text-[2rem]">
            {project.name}
          </h3>
          <p className="mt-4 max-w-[36ch] text-muted">{project.summary}</p>

          <dl className="text-label mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-4">
            {filled(project.role) && (
              <>
                <dt className="text-muted">Role</dt>
                <dd>{project.role}</dd>
              </>
            )}
            {filled(teamLabel(project)) && (
              <>
                <dt className="text-muted">Team</dt>
                <dd>{teamLabel(project)}</dd>
              </>
            )}
            <dt className="text-muted">Stack</dt>
            <dd className="normal-case">
              {project.stack.slice(0, 4).join(" / ")}
              {project.stack.length > 4 && <span className="text-muted"> +{project.stack.length - 4}</span>}
            </dd>
          </dl>

          <ArrowLink href={href} className="mt-6">
            Read case study
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
