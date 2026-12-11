import { Morph, MorphFrom, type MorphSource } from "@/components/motion/Morph";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag, ProjectPreview } from "@/components/demos/ProjectPreview";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Project card: media (live demo or screenshot, 16:10) in a browser frame,
 * title, one line, 2–3 tech chips and an arrow. The media and title carry
 * view-transition names, so they morph into the case study.
 * `[data-tilt]` is picked up by the scroll scenes (3D rotate in).
 */
export function ProjectCard({
  project,
  live = false,
  sizes,
  className,
  headingLevel: H = "h3",
  morph = "primary",
}: {
  project: Project;
  /** Always show the live demo (home), instead of a screenshot when there is one */
  live?: boolean;
  sizes: string;
  className?: string;
  headingLevel?: "h2" | "h3";
  /** Placement, for the morph name (see Morph) */
  morph?: MorphSource;
}) {
  const t = useTranslations("common");
  const href = `/work/${project.slug}`;
  const hasShot = Boolean(project.cover.src);

  return (
    <article aria-labelledby={`card-${project.slug}`} className={cn("group/card relative flex flex-col", className)}>
      <div className="[perspective:1200px]">
        <div data-tilt className="origin-bottom will-change-transform">
          <Morph slug={project.slug} part="frame" source={morph}>
            <div className="relative aspect-[16/10]">
              <BrowserFrame url={frameUrl(project)} tag={live || !hasShot ? <LiveTag /> : undefined}>
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none">
                    {live ? <LiveDemo slug={project.slug} /> : <ProjectPreview slug={project.slug} media={project.cover} sizes={sizes} />}
                  </div>
                </div>
              </BrowserFrame>
            </div>
          </Morph>
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Morph slug={project.slug} part="title" source={morph}>
            <H id={`card-${project.slug}`} lang="en" className="text-h3 w-fit">
              <MorphFrom slug={project.slug} source={morph}>
                <Link href={href} className="after:absolute after:inset-0 after:content-['']">
                  {project.name}
                </Link>
              </MorphFrom>
            </H>
          </Morph>
          <p className="mt-2 line-clamp-3 max-w-[48ch] text-ui text-muted">{project.summary}</p>
          <ul lang="en" className="mt-4 flex flex-wrap gap-2" aria-label={t("tech")}>
            {project.stack.slice(0, 3).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <ArrowRight
          aria-hidden
          strokeWidth={1.5}
          className="mt-1 size-5 shrink-0 text-muted transition-[color,translate] duration-150 ease-out group-hover/card:translate-x-1 group-hover/card:text-accent-ink"
        />
      </div>
    </article>
  );
}
