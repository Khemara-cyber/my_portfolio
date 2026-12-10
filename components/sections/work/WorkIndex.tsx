"use client";

import { useState } from "react";
import { hasMedia, ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { matchesFilter, teamLabel, type Project, type WorkFilter } from "@/data/projects";
import { filled } from "@/lib/content";
import { cn } from "@/lib/utils";

const FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "team", label: "Team" },
  { id: "solo", label: "Solo" },
];

/**
 * Every project as a row with a small fixed thumbnail. Filters only show
 * when they'd actually narrow the list (a filter with 0 results, or one
 * that matches everything, isn't offered).
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const shown = projects.filter((p) => matchesFilter(p, filter));
  // The thumbnail column exists only once at least one real screenshot does.
  const thumbs = projects.some((p) => hasMedia(p.cover));

  const options = FILTERS.map((f) => ({ ...f, count: projects.filter((p) => matchesFilter(p, f.id)).length })).filter(
    (f) => f.id === "all" || (f.count > 0 && f.count < projects.length),
  );

  return (
    <div>
      {options.length > 1 && (
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {options.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-xs border px-4 text-sm transition-colors duration-150",
                  active ? "border-fg bg-fg text-bg" : "border-muted/50 hover:border-fg focus-visible:border-fg",
                )}
              >
                {f.label}
                <span className={active ? "text-bg/70" : "text-muted"}>{f.count}</span>
              </button>
            );
          })}
        </div>
      )}

      <ol className="border-t border-line" aria-live="polite">
        {shown.map((project) => {
          const meta = [filled(project.year), filled(teamLabel(project))].filter(Boolean).join(" · ");
          return (
            <li key={project.slug} className="border-b border-line">
              <TransitionLink href={`/work/${project.slug}`} className="group grid-12 gap-y-4 py-6 md:py-8 lg:items-baseline">
                {thumbs && (
                  <div className="relative col-span-4 aspect-[16/10] self-center overflow-hidden bg-surface md:col-span-3">
                    <ProjectMedia
                      media={project.cover}
                      sizes="(min-width: 768px) 25vw, 92vw"
                      className="transition-transform duration-150 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <h2
                  className={cn(
                    "text-title col-span-4 transition-colors duration-150 group-hover:text-accent-ink group-focus-visible:text-accent-ink",
                    thumbs ? "md:col-span-5 lg:col-span-3" : "md:col-span-3 lg:col-span-3",
                  )}
                >
                  {project.name}
                </h2>
                <p className={cn("col-span-4 max-w-[48ch] text-muted", thumbs ? "md:col-span-5 md:col-start-4 lg:col-span-3" : "md:col-span-5 lg:col-span-5")}>
                  {project.summary}
                </p>
                <dl className={cn("col-span-4 grid gap-1 text-[0.9375rem]", thumbs ? "md:col-span-5 md:col-start-4 lg:col-span-3" : "md:col-span-5 md:col-start-4 lg:col-span-4")}>
                  {filled(project.role) && (
                    <div>
                      <dt className="sr-only">Role</dt>
                      <dd>{project.role}</dd>
                    </div>
                  )}
                  {meta && (
                    <div>
                      <dt className="sr-only">Year and team</dt>
                      <dd className="text-muted">{meta}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="sr-only">Stack</dt>
                    <dd className="text-[0.8125rem] text-muted">{project.stack.slice(0, 4).join(" · ")}</dd>
                  </div>
                </dl>
              </TransitionLink>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
