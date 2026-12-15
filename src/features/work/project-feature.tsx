import { ViewTransition } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Project } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { pad } from "@/lib/utils";
import { ProjectPreview } from "@/features/work/project-preview";
import { RevealText } from "@/components/motion/reveal-text";

/**
 * One project, told big: index, the name (its lines rise with the scroll),
 * the one-line summary and the stack, then the product itself in a frame
 * that plays once when half in view. The frame opens with a clip-path as
 * it scrolls in; on Home (`stacked`) it arrives with its card instead, and
 * clips in on phones only. Name and frame morph into the case study (named
 * View Transitions).
 * Hover anywhere on the row: the name shifts 6px right and its arrow
 * appears, the frame's content scales to 1.02, the border brightens.
 */
export function ProjectFeature({
  project,
  index,
  total,
  priority,
  stacked,
}: {
  project: Project;
  index: number;
  total: number;
  priority?: boolean;
  /** In Home's card stack (<WorkStack>) */
  stacked?: boolean;
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = filled(project.year);
  const href = `/work/${project.slug}`;

  return (
    <article aria-labelledby={`p-${project.slug}`} className="group/row">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className="lg:col-span-7">
          <p className="text-label text-muted">
            <span className="text-accent-text tabular-nums">{pad(index + 1)}</span> / {pad(total)}
            {year && <span lang="en"> · {year}</span>}
          </p>
          <div className="mt-3 flex items-start gap-3">
            <ViewTransition name={`title-${project.slug}`} share="morph" default="none">
              <RevealText
                as="h3"
                id={`p-${project.slug}`}
                text={project.name}
                lang="en"
                className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-bold tracking-[-0.045em] transition-[translate] duration-(--dur-small) ease-out group-hover/row:translate-x-1.5"
              />
            </ViewTransition>
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.75}
              className="mt-[0.2em] size-[clamp(1.5rem,3vw,2.5rem)] shrink-0 -translate-x-1.5 text-accent-text opacity-0 transition-[opacity,translate] duration-(--dur-small) ease-out group-hover/row:translate-x-1.5 group-hover/row:opacity-100"
            />
          </div>
        </div>
        <div className="lg:col-span-5 lg:pb-3">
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
            data-reveal={stacked ? "image-mobile" : "image"}
            className="relative aspect-[16/10] overflow-hidden rounded-[clamp(16px,2.2vw,32px)] bg-surface shadow-(--shadow-card) ring-1 ring-border transition-[box-shadow] duration-(--dur-small) ring-inset group-hover/row:ring-border-strong"
          >
            {/* GSAP settles this 1.06 → 1; in the card stack the UI inside
                drifts up 40px with the scroll (it's 40px taller there, so no
                gap shows); the hover scales the innermost one */}
            <div className="absolute inset-0">
              <div data-drift className="absolute inset-0 lg:motion-safe:[[data-stack]_&]:-bottom-10">
                <div className="absolute inset-0 transition-[scale] duration-(--dur-small) ease-out group-hover/row:scale-[1.02]">
                  <ProjectPreview slug={project.slug} media={project.cover} sizes="(min-width: 1280px) 1240px, 100vw" priority={priority} />
                </div>
              </div>
            </div>
          </div>
        </ViewTransition>
      </Link>

      <Link href={href} className="group/cs mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-fg transition-colors duration-(--dur-small) hover:text-accent-text">
        <span className="link-draw">{t("common.readCaseStudy")}</span>
        <ArrowUpRight aria-hidden strokeWidth={2} className="size-4.5 text-accent-text transition-transform duration-(--dur-small) group-hover/cs:translate-x-[3px] group-hover/cs:-translate-y-[3px]" />
      </Link>
    </article>
  );
}
