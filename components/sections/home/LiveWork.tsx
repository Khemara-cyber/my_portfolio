import { ViewTransition } from "react";
import Link from "next/link";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag } from "@/components/demos/ProjectPreview";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { projects, teamLabel, type Project } from "@/data/projects";
import { filled } from "@/lib/content";
import { cn, pad } from "@/lib/utils";

/**
 * Work, shown alive: each project is a small coded version of the real
 * app that plays while it's on screen. Clicking one morphs its frame and
 * title into the case study (shared view transition names, see globals.css).
 */
export function LiveWork() {
  return (
    <section id="work" aria-labelledby="work-title" data-spine-section className="shell section-y scroll-mt-(--nav-h)">
      <div className="grid-12 gap-y-6">
        <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">Live work</p>
        <div className="col-span-4 md:col-span-8 lg:col-span-10">
          <h2 id="work-title" className="text-section max-w-[20ch]">
            Three products, <em>running</em> right here.
          </h2>
          <p className="mt-6 max-w-[52ch] text-muted">
            Not screenshots: each preview is a small coded version of the real app, playing while it&rsquo;s on screen.
          </p>
        </div>
      </div>

      <div className="mt-16 flex flex-col gap-24 md:mt-24 md:gap-32">
        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const href = `/work/${project.slug}`;
  const flip = index % 2 === 1;
  const facts = [filled(project.role), filled(teamLabel(project)), filled(project.year)].filter(Boolean);

  return (
    <article id={`project-${project.slug}`} aria-labelledby={`title-${project.slug}`} className="grid-12 scroll-mt-28 items-center gap-y-8">
      <div className={cn("col-span-4 md:col-span-8 lg:col-span-8", flip && "lg:order-2 lg:col-start-5")}>
        {/* The frame is a second, mouse-only way into the case study. */}
        <Link href={href} tabIndex={-1} aria-hidden className="group/frame block">
          <ViewTransition name={`frame-${project.slug}`} share="morph" default="none">
            <div className="aspect-[16/10] w-full transition-[border-color] duration-150">
              <BrowserFrame url={frameUrl(project)} tag={<LiveTag />} className="group-hover/frame:border-muted">
                <LiveDemo slug={project.slug} />
              </BrowserFrame>
            </div>
          </ViewTransition>
        </Link>
      </div>

      <div className={cn("col-span-4 md:col-span-6 lg:col-span-4", flip && "lg:order-1 lg:col-start-1")}>
        <p className="text-label text-muted">{pad(index + 1)}</p>
        <h3 id={`title-${project.slug}`} className="mt-3 text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.05] tracking-[-0.02em] [overflow-wrap:normal]">
          <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
            <span className="inline-block">{project.name}</span>
          </ViewTransition>
        </h3>
        <p className="mt-4 max-w-[36ch] text-muted">{project.summary}</p>
        {facts.length > 0 && <p className="text-label mt-6 text-muted">{facts.join(" · ")}</p>}
        <p className="text-label mt-2 normal-case text-muted">
          {project.stack.slice(0, 4).map((t, i, all) => (
            <span key={t}>
              <span className="whitespace-nowrap">
                {t}
                {i < all.length - 1 && " ·"}
              </span>{" "}
            </span>
          ))}
        </p>
        <ArrowLink href={href} className="mt-6">
          Read case study
        </ArrowLink>
      </div>
    </article>
  );
}
