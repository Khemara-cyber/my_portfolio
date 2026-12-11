"use client";

import { useRef } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";
import type { MorphSource } from "@/components/motion/Morph";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Projects as cards, 2 columns (1 on phones). Each card tilts in (rotateX
 * 14° → 0, y 40px → 0) between "top 95%" and "top 65%", scrub 0.3. Opacity
 * is never touched, so text keeps full contrast. Reduced motion: still.
 * `live`: always the live demo (home). `morph`: placement for view transitions.
 */
export function WorkGrid({
  projects,
  className,
  live = false,
  morph = "grid",
}: {
  projects: Project[];
  className?: string;
  live?: boolean;
  morph?: MorphSource;
}) {
  const ref = useRef<HTMLUListElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) =>
      gsap.fromTo(
        el,
        { rotateX: 14, y: 40 },
        { rotateX: 0, y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 65%", scrub: 0.3 } },
      ),
    );
  });

  return (
    <ul ref={ref} className={cn("grid gap-6 md:grid-cols-2 lg:gap-8", className)}>
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} live={live} sizes="(min-width: 768px) 46vw, 92vw" headingLevel="h3" morph={morph} />
        </li>
      ))}
    </ul>
  );
}
