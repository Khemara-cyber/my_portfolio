"use client";

import { useRef } from "react";
import { useScrollScene } from "@/components/motion/useScrollScene";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Every project as a card, 2 columns (1 on phones). Card media rotate in
 * (rotateX 14° → 0, y 40px → 0, opacity 0.6 → 1) between "top 95%" and
 * "top 60%", scrubbed. Reduced motion: still.
 */
export function WorkGrid({ projects, className }: { projects: Project[]; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useScrollScene(ref, ({ gsap, reduced }) => {
    const root = ref.current;
    if (reduced || !root) return;
    root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) =>
      gsap.fromTo(
        el,
        { rotateX: 14, y: 40, opacity: 0.6 },
        { rotateX: 0, y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 60%", scrub: true } },
      ),
    );
  });

  return (
    <ul ref={ref} className={cn("grid gap-x-8 gap-y-16 md:grid-cols-2", className)}>
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} sizes="(min-width: 768px) 46vw, 92vw" headingLevel="h3" morph="grid" />
        </li>
      ))}
    </ul>
  );
}
