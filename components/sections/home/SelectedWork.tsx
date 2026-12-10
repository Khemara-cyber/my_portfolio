import { ArrowRight } from "lucide-react";
import { hasMedia, ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { featuredProject, projects, teamLabel, type Project } from "@/data/projects";
import { filled } from "@/lib/content";

/**
 * The other projects (NexHire has its own section above): two equal
 * columns on tablet and up, stacked on phones. Cards lead with facts and
 * text; a screenshot appears on top only once a real one exists.
 */
export function SelectedWork() {
  const rest = projects.filter((p) => p.slug !== featuredProject.slug);

  return (
    <section aria-labelledby="work-title" className="shell section-y">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="work-title" className="text-h2">
          More work
        </h2>
        <TransitionLink href="/work" className="group inline-flex min-h-11 items-center gap-2 text-[0.9375rem]">
          <span className="u-link">All projects</span>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-muted transition-colors duration-150 group-hover:text-accent-ink" />
        </TransitionLink>
      </div>

      <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-2 md:gap-8">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const meta = [filled(project.role), filled(teamLabel(project)), filled(project.year)].filter(Boolean);

  return (
    <article className="border-t border-line">
      <TransitionLink href={`/work/${project.slug}`} className="group flex h-full flex-col pt-6">
        {hasMedia(project.cover) && (
          <div className="relative mb-6 aspect-[4/3] max-h-[340px] w-full overflow-hidden bg-surface">
            <ProjectMedia
              media={project.cover}
              sizes="(min-width: 1320px) 584px, (min-width: 768px) 46vw, 92vw"
              className="transition-transform duration-150 ease-out group-hover:scale-[1.02]"
            />
          </div>
        )}
        {/* Line kept even when empty, so titles align across the two columns */}
        <p className="text-label min-h-[1.4em] text-muted">{meta.join(" · ")}</p>
        <h3 className="text-title mt-3 transition-colors duration-150 group-hover:text-accent-ink group-focus-visible:text-accent-ink">
          {project.name}
        </h3>
        <p className="mt-2 max-w-[48ch] text-base text-muted">{project.summary}</p>
        <p className="mt-4 text-[0.8125rem] text-muted">{project.stack.slice(0, 4).join(" · ")}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[0.9375rem]">
          <span className="u-link">Read the case study</span>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-muted transition-colors duration-150 group-hover:text-accent-ink" />
        </span>
      </TransitionLink>
    </article>
  );
}
