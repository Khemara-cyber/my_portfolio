"use client";

import { useState, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { matchesFilter, teamLabel, type Project, type WorkFilter } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";
import { cn, pad } from "@/lib/utils";

const FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "team", label: "Team" },
  { id: "solo", label: "Solo" },
];

const PREVIEW_W = 360;
const PREVIEW_H = 225; // 16:10

/**
 * The full index: filter chips, then one row per project. On a mouse, a
 * small preview of the project's cover follows the pointer over the list.
 */
export function WorkIndex({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [hovered, setHovered] = useState<string | null>(null);
  const fine = useMediaQuery(FINE_POINTER);
  const reduced = useReducedMotion();

  const shown = projects.filter((p) => matchesFilter(p, filter));

  // Preview position (springs give it a slight, deliberate lag)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 30, mass: 0.6 });
  const y = useSpring(my, { stiffness: 260, damping: 30, mass: 0.6 });

  const onMove = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    // Sit to the right of the pointer; flip left near the edge.
    const right = e.clientX + 32 + PREVIEW_W < window.innerWidth - 16;
    const tx = right ? e.clientX + 32 : e.clientX - 32 - PREVIEW_W;
    const ty = Math.min(Math.max(e.clientY - PREVIEW_H / 2, 16), window.innerHeight - PREVIEW_H - 16);
    mx.set(tx);
    my.set(ty);
    // While hidden, jump straight there so it never flies in from afar.
    if (!hovered) {
      x.jump(tx);
      y.jump(ty);
    }
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-line pb-6">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 md:gap-2">
          {FILTERS.map((f) => {
            const count = projects.filter((p) => matchesFilter(p, f.id)).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "text-label inline-flex min-h-11 items-center gap-2 rounded-xs border px-3 transition-colors duration-200 md:px-4",
                  active ? "border-fg bg-fg text-bg" : "border-line text-fg hover:border-fg",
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
      <ol onPointerMove={onMove} onPointerLeave={() => setHovered(null)} className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((project) => {
            const n = projects.indexOf(project) + 1;
            return (
              <motion.li
                key={project.slug}
                layout={!reduced}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="border-b border-line"
              >
                <TransitionLink
                  href={`/work/${project.slug}`}
                  onPointerEnter={() => setHovered(project.slug)}
                  onFocus={() => setHovered(null)}
                  className="group/row grid-12 items-baseline gap-y-3 py-8 md:py-10"
                >
                  <span className="text-label col-span-4 text-muted tabular-nums md:col-span-1">{pad(n)}</span>
                  <h3 className="text-h1 col-span-4 transition-[translate,color] duration-500 ease-out group-hover/row:translate-x-2 group-hover/row:text-accent-ink motion-reduce:transition-none md:col-span-4 lg:col-span-4">
                    {project.name}
                  </h3>
                  {/* Facts, not the summary: the carousel above already shows that */}
                  <dl className="text-label col-span-4 grid gap-1 text-muted md:col-span-3 md:col-start-6 lg:col-span-4 lg:col-start-6">
                    <div>
                      <dt className="sr-only">Role</dt>
                      <dd className="text-fg">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="sr-only">Stack</dt>
                      <dd className="normal-case">{project.stack.join(" · ")}</dd>
                    </div>
                  </dl>
                  <p className="text-label col-span-3 text-muted md:col-span-7 md:col-start-2 lg:col-span-2 lg:col-start-10">
                    {project.year}
                    <br className="hidden lg:block" />
                    <span className="lg:hidden"> · </span>
                    {teamLabel(project)}
                  </p>
                  <span className="col-span-1 flex justify-end self-center lg:col-start-12">
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="size-5 text-muted transition-[translate,color] duration-500 ease-out group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-accent-ink"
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
          <p className="mt-3 max-w-[52ch] text-muted">
            [TODO: add team sizes for every project in data/projects.ts so the Team and Solo filters are complete.]
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="text-label link-draw mt-6 inline-flex min-h-11 items-center"
          >
            Show all projects
          </button>
        </div>
      )}

      {/* Hover preview: mouse only, decorative (the row already says it all) */}
      {fine && (
        <motion.div
          aria-hidden
          style={{ x, y, width: PREVIEW_W, height: PREVIEW_H }}
          className="pointer-events-none fixed top-0 left-0 z-(--z-nav) overflow-hidden border border-line"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.92 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
        >
          {projects.map((p) => (
            <div
              key={p.slug}
              className={cn(
                "absolute inset-0 transition-opacity duration-300",
                hovered === p.slug ? "opacity-100" : "opacity-0",
              )}
            >
              <ProjectMedia media={p.cover} sizes={`${PREVIEW_W}px`} />
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
