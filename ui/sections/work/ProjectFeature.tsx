import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { pad } from "@/lib/utils";
import { ProjectPreview } from "@/ui/demos/ProjectPreview";
import { RevealWords } from "@/ui/motion/RevealWords";

/**
 * One project, told big: index, name (resolving word by word), the one-line
 * summary and the stack, then the product itself running in a dark-red
 * frame that grows to full size as it scrolls in. The frame morphs into the
 * case study (View Transitions).
 */
export function ProjectFeature({ project, index, total, priority }: { project: Project; index: number; total: number; priority?: boolean }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = filled(project.year);
  const href = `/work/${project.slug}`;

  return (
    <article aria-labelledby={`p-${project.slug}`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <p data-reveal className="text-label text-muted">
            <span className="text-accent-text">{pad(index + 1)}</span> / {pad(total)}
            {year && <span lang="en"> · {year}</span>}
          </p>
          <RevealWords
            as="h3"
            id={`p-${project.slug}`}
            text={project.name}
            lang="en"
            className="mt-3 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-bold tracking-[-0.045em]"
          />
        </div>
        <div data-reveal className="lg:col-span-5 lg:pb-3">
          <p lang={locale} className="text-body max-w-[46ch] text-muted">
            {project.summary}
          </p>
          <p lang="en" className="mt-4 text-meta text-fg/80">
            {project.stack.join(" · ")}
          </p>
        </div>
      </div>

      <Link href={href} aria-label={`${t("common.readCaseStudy")}: ${project.name}`} className="group mt-10 block rounded-[clamp(16px,2.2vw,32px)] md:mt-14">
        <ViewTransition name={`frame-${project.slug}`} share="morph" default="none">
          <div
            data-reveal="scale"
            className="relative aspect-[16/10] overflow-hidden rounded-[clamp(16px,2.2vw,32px)] bg-surface shadow-(--shadow-card) transition-shadow duration-500 group-hover:shadow-[0_40px_120px_-40px_var(--glow)]"
          >
            <ProjectPreview slug={project.slug} media={project.cover} sizes="(min-width: 1280px) 1240px, 100vw" priority={priority} />
          </div>
        </ViewTransition>
      </Link>

      <Link href={href} className="group/cs mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-fg transition-colors duration-200 hover:text-accent-text">
        <span className="link-draw">{t("common.readCaseStudy")}</span>
        <ArrowUpRight aria-hidden strokeWidth={2} className="size-4.5 text-accent-text transition-transform duration-200 group-hover/cs:translate-x-0.5 group-hover/cs:-translate-y-0.5" />
      </Link>
    </article>
  );
}
