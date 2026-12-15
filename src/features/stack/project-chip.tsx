import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRef } from "@/content/tech";
import { Link } from "@/i18n/navigation";

/** A small link to a case study */
export function ProjectChip({ project, style }: { project: ProjectRef; style?: CSSProperties }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      lang="en"
      style={style}
      className="group/chip inline-flex min-h-9 items-center gap-1 rounded-full border border-border px-3.5 text-meta text-fg/90 transition-colors duration-(--dur-small) hover:border-border-strong hover:text-fg"
    >
      {project.name}
      <ArrowUpRight
        aria-hidden
        strokeWidth={2}
        className="size-3.5 text-accent-text transition-transform duration-(--dur-small) group-hover/chip:translate-x-0.5 group-hover/chip:-translate-y-0.5"
      />
    </Link>
  );
}
