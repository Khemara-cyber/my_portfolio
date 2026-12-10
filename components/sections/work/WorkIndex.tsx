"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { matchesFilter, teamLabel, type Project, type WorkFilter } from "@/data/projects";
import { filled } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

const FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "team", label: "Team" },
  { id: "solo", label: "Solo" },
];

/**
 * The full index: filter chips, then one row per project. Hover is simple:
 * the name turns accent and the arrow nudges (150ms). No pointer-follow preview.
 * A filter only shows when it actually narrows the list.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const reduced = useReducedMotion();

  const shown = projects.filter((p) => matchesFilter(p, filter));
  const options = FILTERS.map((f) => ({ ...f, count: projects.filter((p) => matchesFilter(p, f.id)).length })).filter(
    (f) => f.id === "all" || (f.count > 0 && f.count < projects.length),
  );

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line pb-6">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 md:gap-2">
          {options.map((f) => {
            const count = f.count;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "text-label inline-flex min-h-11 items-center gap-2 rounded-xs border px-3 transition-colors duration-150 md:px-4",
                  active ? "border-fg bg-fg text-bg" : "border-muted text-fg hover:border-fg focus-visible:border-fg",
                )}
              >
                {f.label}
                <span className={cn("tabular-nums", active ? "text-bg/70" : "text-muted")}>{pad(count)}</span>
              </button>
            );
          })}
        </div>
        <p className="text-label text-muted" aria-live="polite">
          {shown.length === 1 ? "1 project" : `${shown.length} projects`}
        </p>
      </div>

      {/* List */}
      <ol className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((project) => {
            const n = projects.indexOf(project) + 1;
            const role = filled(project.role);
            const when = [filled(project.year), filled(teamLabel(project))].filter(Boolean);
            return (
              <motion.li
                key={project.slug}
                layout={!reduced}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className="border-b border-line"
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  className="group/row grid-12 items-baseline gap-y-3 py-8 md:py-10"
                >
                  <span className="text-label col-span-4 text-muted tabular-nums md:col-span-1">{pad(n)}</span>
                  <h3 className="text-title col-span-4 transition-[translate,color] duration-150 ease-out group-hover/row:translate-x-1 group-hover/row:text-accent-ink group-focus-visible/row:text-accent-ink motion-reduce:transition-none md:col-span-4 lg:col-span-4">
                    {project.name}
                  </h3>
                  {/* Facts, not the summary: the carousel above already shows that */}
                  <dl className="text-label col-span-4 grid gap-1 text-muted md:col-span-3 md:col-start-6 lg:col-span-4 lg:col-start-6">
                    {role && (
                      <div>
                        <dt className="sr-only">Role</dt>
                        <dd className="text-fg">{role}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="sr-only">Stack</dt>
                      <dd className="normal-case">{project.stack.join(" · ")}</dd>
                    </div>
                  </dl>
                  <p className="text-label col-span-3 text-muted md:col-span-7 md:col-start-2 lg:col-span-2 lg:col-start-10">
                    {when.map((w, i) => (
                      <span key={w}>
                        {i > 0 && (
                          <>
                            <br className="hidden lg:block" />
                            <span className="lg:hidden"> · </span>
                          </>
                        )}
                        {w}
                      </span>
                    ))}
                  </p>
                  <span className="col-span-1 flex justify-end self-center lg:col-start-12">
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="size-5 text-muted transition-[translate,color] duration-150 ease-out group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-accent-ink"
                    />
                  </span>
                </TransitionLink>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>

      {shown.length === 0 && (
        <div className="py-16">
          <p className="text-h3">No {filter} projects yet.</p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="text-label link-draw mt-6 inline-flex min-h-11 items-center"
          >
            Show all projects
          </button>
        </div>
      )}

    </div>
  );
}
