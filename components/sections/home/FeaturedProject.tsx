import { ViewTransition } from "react";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag } from "@/components/demos/ProjectPreview";
import { ZoomInScene } from "@/components/motion/ZoomInScene";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { featuredProject as project } from "@/data/projects";

/**
 * 01 — Featured (NexHire). Title, one line, chips and the case study link
 * stay visible above; then the mockup zooms in to full screen while the
 * section is pinned (ZoomInScene). Inside, the live demo plays.
 */
export function FeaturedProject() {
  return (
    <ZoomInScene labelledBy="featured-title" className="relative">
      <div className="shell section-y pb-12 md:pb-16">
        <SectionLabel index="01">Featured</SectionLabel>
        <div className="mt-6 grid-12 items-end gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
              <h2 id="featured-title" className="text-section w-fit">
                {project.name}
              </h2>
            </ViewTransition>
            <p className="text-body mt-4 max-w-[52ch] text-muted">{project.summary}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:justify-self-end">
            <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label="Tech">
              {project.stack.slice(0, 4).map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
            <ArrowLink href={`/work/${project.slug}`} className="mt-4 lg:float-right">
              Read case study
            </ArrowLink>
          </div>
        </div>
      </div>

      {/* Pinned stage: the mockup grows from 70% with rounded corners to the full screen */}
      <div data-zoom-stage className="relative md:flex md:h-svh md:items-center md:justify-center md:overflow-hidden">
        <div className="shell md:max-w-none md:p-0">
          <div data-zoom-frame className="relative aspect-[16/10] w-full will-change-transform md:aspect-auto md:h-svh md:w-screen">
            <ViewTransition name={`frame-${project.slug}`} share="morph" default="none">
              <div className="absolute inset-0">
                <BrowserFrame url={frameUrl(project)} tag={<LiveTag />}>
                  <LiveDemo slug={project.slug} />
                </BrowserFrame>
              </div>
            </ViewTransition>
          </div>
        </div>
      </div>
    </ZoomInScene>
  );
}
