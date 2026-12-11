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
 * 02 — Featured (NexHire), on a --surface-deep rounded panel with a soft
 * glow. Title, one line, chips and the case study link
 * stay visible above; then the mockup zooms in to full screen while the
 * section is pinned (ZoomInScene). Inside, the live demo plays.
 */
export function FeaturedProject() {
  const t = useTranslations();
  const project = getFeaturedProject(useLocale() as Locale);
  return (
    <ZoomInScene id="featured" labelledBy="featured-title" className="relative">
      <div className="shell pt-(--section-y)">
        <div className="relative overflow-hidden rounded-(--radius-card) border border-line bg-surface-deep p-6 md:p-10 lg:p-12">
        <div aria-hidden className="glow absolute -top-1/2 -right-1/4 aspect-square w-[min(720px,110vw)]" />
        <div className="relative">
        <SectionLabel index="02">{t("featured.label")}</SectionLabel>
        <p className="text-label mt-6 text-muted">{t("featured.title")}</p>
        <div className="mt-4 grid-12 items-end gap-y-6">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Morph slug={project.slug} part="title">
              <h2 id="featured-title" lang="en" className="text-section w-fit">
                {project.name}
              </h2>
            </Morph>
            <p className="text-lead mt-4 max-w-[52ch] text-fg/85">{project.summary}</p>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:justify-self-end">
            <ul className="flex flex-wrap gap-2 lg:justify-end" aria-label={t("common.tech")}>
              {project.stack.slice(0, 4).map((s) => (
                <li key={s} lang="en" className="chip border-line-strong/40 bg-bg/40 text-fg">
                  {s}
                </li>
              ))}
            </ul>
            <MorphFrom slug={project.slug}>
              <ArrowLink href={`/work/${project.slug}`} className="text-label mt-4 text-accent-ink lg:float-right">
                {t("common.readCaseStudy")}
              </ArrowLink>
            </MorphFrom>
          </div>
        </div>
        </div>
        </div>
      </div>

      {/* Pinned stage: the mockup grows from 70% with rounded corners to the full screen */}
      <div data-zoom-stage className="relative mt-8 md:mt-0 md:flex md:h-svh md:items-center md:justify-center md:overflow-hidden">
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
