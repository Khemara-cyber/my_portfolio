import { ZoomInScene } from "@/components/motion/ZoomInScene";
import { hasMedia, ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { featuredProject as project, teamLabel } from "@/data/projects";
import { filled } from "@/lib/content";

/**
 * NexHire. A compact two-column introduction: what it is on the left,
 * what it does and what it's built with on the right. The screenshot
 * (once there is one) sits below at its own aspect ratio, capped at
 * ~520px tall, and settles in with the site's one small zoom.
 */
export function FeaturedProject() {
  const href = `/work/${project.slug}`;
  const cover = hasMedia(project.cover) ? project.cover : null;

  const facts = [
    { term: "Role", value: filled(project.role) },
    { term: "Team", value: filled(teamLabel(project)) },
    { term: "Year", value: filled(project.year) },
    { term: "Stack", value: project.stack.join(", ") },
  ].filter((f): f is { term: string; value: string } => f.value !== null);

  return (
    <ZoomInScene labelledBy="featured-title" className="border-t border-line">
      <div className="shell section-y">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="text-label text-muted">Featured project</p>
            <h2 id="featured-title" className="text-h1 mt-4">
              {project.name}
            </h2>
            <p className="mt-4 max-w-[36ch] text-[1.125rem] leading-[1.5]">{project.summary}</p>
            <TransitionLink href={href} className="u-link mt-6 inline-flex min-h-11 items-center">
              Read the case study
            </TransitionLink>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <p className="max-w-[60ch] text-muted">{project.overview}</p>

            <h3 className="text-label mt-8 text-muted">Key features</h3>
            <ul className="mt-3 grid gap-x-8 border-t border-line sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="border-b border-line py-2.5 text-[0.9375rem]">
                  {f}
                </li>
              ))}
            </ul>

            <dl className="mt-8 grid gap-2 text-[0.9375rem]">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[4.5rem_1fr] gap-4">
                  <dt className="text-label pt-[0.2em] text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {cover && (
          <div className="mt-12 md:mt-16">
            {/* Duplicate of the text link above, so it's skipped by keyboard and screen readers */}
            <TransitionLink
              href={href}
              tabIndex={-1}
              aria-hidden
              data-zoom-frame
              className="group relative mx-auto block w-full overflow-hidden bg-surface"
              style={{ aspectRatio: cover.ratio, maxWidth: `min(100%, calc(520px * ${cover.ratio}))` }}
            >
              <ProjectMedia
                media={cover}
                sizes="(min-width: 1320px) 1200px, 92vw"
                className="transition-[filter] duration-150 group-hover:brightness-105"
              />
            </TransitionLink>
          </div>
        )}
      </div>
    </ZoomInScene>
  );
}
