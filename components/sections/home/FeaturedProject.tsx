import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag } from "@/components/demos/ProjectPreview";
import { Morph, MorphFrom } from "@/components/motion/Morph";
import { ZoomInScene } from "@/components/motion/ZoomInScene";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getFeaturedProject } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

/**
 * 01 — Featured (NexHire). Title, one line, chips and the case study link
 * stay visible above; then the mockup zooms in to full screen while the
 * section is pinned (ZoomInScene). Inside, the live demo plays.
 */
export function FeaturedProject() {
  const t = useTranslations();
  const project = getFeaturedProject(useLocale() as Locale);
  return (
    <ZoomInScene id="featured" labelledBy="featured-title" className="relative">
      <div className="shell section-y pb-12 md:pb-16">
        <SectionLabel index="01">{t("featured.label")}</SectionLabel>
        <p className="text-subsection mt-6 text-muted">{t("featured.title")}</p>
        <div className="mt-6 grid-12 items-end gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Morph slug={project.slug} part="title">
              <h2 id="featured-title" lang="en" className="text-section w-fit">
                {project.name}
              </h2>
            </Morph>
            <p className="text-body mt-4 max-w-[52ch] text-muted">{project.summary}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:justify-self-end">
            <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label={t("common.tech")}>
              {project.stack.slice(0, 4).map((s) => (
                <li key={s} lang="en" className="chip">
                  {s}
                </li>
              ))}
            </ul>
            <MorphFrom slug={project.slug}>
              <ArrowLink href={`/work/${project.slug}`} className="mt-4 lg:float-right">
                {t("common.readCaseStudy")}
              </ArrowLink>
            </MorphFrom>
          </div>
        </div>
      </div>

      {/* Pinned stage: the mockup grows from 70% with rounded corners to the full screen */}
      <div data-zoom-stage className="relative md:flex md:h-svh md:items-center md:justify-center md:overflow-hidden">
        <div className="shell md:max-w-none md:p-0">
          <div data-zoom-frame className="relative aspect-[16/10] w-full will-change-transform md:aspect-auto md:h-svh md:w-screen">
            <Morph slug={project.slug} part="frame">
              <div className="absolute inset-0">
                <BrowserFrame url={frameUrl(project)} tag={<LiveTag />}>
                  <LiveDemo slug={project.slug} />
                </BrowserFrame>
              </div>
            </Morph>
          </div>
        </div>
      </div>
    </ZoomInScene>
  );
}
