import { Morph, MorphFrom, type MorphSource } from "@/components/motion/Morph";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag, ProjectPreview } from "@/components/demos/ProjectPreview";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Project card on --surface: media on top (live demo or screenshot, 16:10),
 * then title, summary, up to 3 chips and a round arrow. The whole card is
 * the link. Hover: purple edge, soft glow, 2px lift. Media and title carry
 * view-transition names, so they morph into the case study.
 * `[data-tilt]` is picked up by WorkGrid (3D rotate-in on scroll).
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
    <div className={cn("h-full [perspective:1400px]", className)}>
      <article
        data-tilt
        aria-labelledby={`card-${project.slug}`}
        className="card card-hover group/card relative flex h-full origin-bottom flex-col overflow-hidden p-0 will-change-transform"
      >
        <Morph slug={project.slug} part="frame" source={morph}>
          <div className="relative aspect-[16/10]">
            <BrowserFrame url={frameUrl(project)} tag={live || !hasShot ? <LiveTag /> : undefined} className="rounded-none border-0 border-b">
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover/card:scale-[1.02] motion-reduce:transition-none">
                  {live ? <LiveDemo slug={project.slug} /> : <ProjectPreview slug={project.slug} media={project.cover} sizes={sizes} />}
                </div>
              </div>
            </BrowserFrame>
          </div>
        </Morph>

        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <Morph slug={project.slug} part="title" source={morph}>
              <H id={`card-${project.slug}`} lang="en" className="text-h3 w-fit">
                <MorphFrom slug={project.slug} source={morph}>
                  <Link href={href} className="after:absolute after:inset-0 after:rounded-(--radius-card) after:content-['']">
                    {project.name}
                  </Link>
                </MorphFrom>
              </H>
            </Morph>
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-200 group-hover/card:border-accent group-hover/card:bg-accent group-hover/card:text-on-accent"
            >
              <ArrowUpRight strokeWidth={1.5} className="size-4" />
            </span>
          </div>
          <p className="mt-3 line-clamp-2 max-w-[52ch] text-ui text-muted">{project.summary}</p>
          <ul lang="en" className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={t("tech")}>
            {project.stack.slice(0, 3).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}
