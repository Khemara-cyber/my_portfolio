import { ArrowUpRight } from "lucide-react";
import { ZoomInScene } from "@/components/motion/ZoomInScene";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { featuredProject as project, teamLabel } from "@/data/projects";

/**
 * (03) Featured project — the zoom-in scene. The HTML is the END state
 * (full-bleed frame with text on top), so without JS or with reduced
 * motion it still reads correctly. On phones it's a normal stacked card.
 */
export function FeaturedProject() {
  return (
    <ZoomInScene labelledBy="featured-title" className="relative">
      <div data-zoom-stage className="relative md:h-svh md:overflow-hidden">
        {/* Intro heading — visible while the frame is small */}
        <div
          data-zoom-intro
          // Reduced motion shows the finished, full-bleed state, where this
          // pre-zoom heading would sit on top of the frame — so it's hidden.
          className="shell relative z-(--z-content) flex items-end justify-between gap-6 pb-8 md:absolute md:inset-x-0 md:top-0 md:h-[20svh] md:pb-4 md:motion-reduce:hidden"
        >
          <p className="text-label text-muted">(03) — Featured project</p>
          <p className="text-label hidden text-muted md:block">Scroll to open</p>
        </div>

        {/* The frame */}
        <div className="shell md:absolute md:inset-0 md:max-w-none md:px-0">
          <div
            data-zoom-frame
            data-cursor="view"
            data-cursor-label="Case study"
            className="relative aspect-[16/10] w-full will-change-transform md:aspect-auto md:h-full"
          >
            <BrowserFrame url={frameUrl(project)}>
              <div data-zoom-media className="absolute inset-0">
                <ProjectMedia media={project.cover} sizes="100vw" />
              </div>
            </BrowserFrame>
          </div>
        </div>

        {/* Lands on the full-screen frame. Scrim keeps text AA on any image. */}
        <div className="pointer-events-none relative z-(--z-content) md:absolute md:inset-0 md:flex md:items-end">
          <div
            data-zoom-content
            aria-hidden
            className="absolute inset-x-0 bottom-0 hidden h-[70%] bg-gradient-to-t from-bg via-bg/85 to-transparent md:block"
          />
          <div className="shell pointer-events-auto relative pt-10 pb-4 md:pb-16">
            <div className="grid-12 items-end gap-y-8">
              <div className="col-span-4 md:col-span-5 lg:col-span-6">
                <p data-zoom-content className="text-label text-muted">
                  {project.year} · {project.role}
                </p>
                <h2 id="featured-title" data-zoom-content className="text-display-xl mt-4">
                  {project.name}
                </h2>
              </div>
              <div className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-8">
                <p data-zoom-content className="max-w-[44ch] text-muted">
                  {project.overview}
                </p>
                <p data-zoom-content className="text-label mt-6 text-muted">
                  {teamLabel(project)} · {project.stack.slice(0, 4).join(" / ")}
                </p>
                <div data-zoom-content className="mt-8">
                  <Magnetic>
                    <ButtonLink href={`/work/${project.slug}`} icon={<ArrowUpRight strokeWidth={1.25} />}>
                      Read case study
                    </ButtonLink>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ZoomInScene>
  );
}
