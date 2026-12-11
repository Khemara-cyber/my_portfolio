import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { activeSocials } from "@/data/site";

/**
 * 02 — Work. Every project except the featured one, as cards with live
 * demos. ≥1024px: a pinned row that scrolls sideways; below: a stack.
 * The last panel links to all projects and GitHub.
 */
export function SelectedWork() {
  const github = activeSocials.find((s) => s.label === "GitHub");
  const t = useTranslations();
  const rest = getProjects(useLocale() as Locale).filter((p) => !p.featured);

  return (
    <HorizontalScroll
      labelledBy="work-title"
      className="relative scroll-mt-(--nav-h) border-t border-line motion-safe:lg:flex motion-safe:lg:h-svh motion-safe:lg:flex-col motion-safe:lg:justify-center motion-safe:lg:overflow-hidden"
    >
      <div id="work" className="shell section-y pb-12 motion-safe:lg:pt-0 motion-safe:lg:pb-12">
        <SectionLabel index="02">{t("work.label")}</SectionLabel>
        <h2 id="work-title" className="text-section mt-6">
          {t("work.title")}
        </h2>
      </div>

      <div className="motion-safe:lg:overflow-x-clip">
        <div
          data-hs-track
          className="shell flex flex-col gap-16 pb-16 will-change-transform md:pb-24 motion-safe:lg:mx-0 motion-safe:lg:w-max motion-safe:lg:max-w-none motion-safe:lg:flex-row motion-safe:lg:items-stretch motion-safe:lg:gap-12 motion-safe:lg:pb-0 motion-safe:lg:pl-[max(var(--page-x),calc((100vw-1200px)/2))]"
        >
          {rest.map((project) => (
            <div
              key={project.slug}
              data-hs-panel
              className="motion-safe:lg:w-[min(560px,42vw,calc((100svh-320px)*1.6))] motion-safe:lg:shrink-0"
            >
              <ProjectCard project={project} live sizes="(min-width: 1024px) 560px, 92vw" />
            </div>
          ))}

          {/* Closing panel */}
          <div
            data-hs-panel
            className="flex flex-col justify-center gap-6 border-t border-line pt-12 motion-safe:lg:w-[min(360px,30vw)] motion-safe:lg:shrink-0 motion-safe:lg:border-t-0 motion-safe:lg:border-l motion-safe:lg:pt-0 motion-safe:lg:pl-12"
          >
            <Link href="/work" className="group/all inline-flex items-baseline gap-4">
              <span className="text-subsection link-draw">{t("work.seeAll")}</span>
              <span aria-hidden className="text-subsection text-accent-ink transition-transform duration-150 ease-out group-hover/all:translate-x-1">
                →
              </span>
            </Link>
            {github && (
              <a href={github.href} target="_blank" rel="noopener noreferrer" className="group/gh text-label inline-flex min-h-11 items-center gap-2">
                <span className="link-draw">{t("common.codeOnGithub")}</span>
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
                <span className="sr-only">{t("common.newTab")}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </HorizontalScroll>
  );
}
