import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Minimal browser chrome: three dots, the address and an optional tag on the right. */
export function BrowserFrame({
  url,
  children,
  className,
  tag,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  tag?: ReactNode;
}) {
  return (
    <div className={cn("flex size-full flex-col overflow-hidden rounded-xl border border-line bg-bg", className)}>
      <div className="flex h-8 shrink-0 items-center gap-3 border-b border-line bg-surface px-4 md:h-9">
        <span aria-hidden className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-line" />
          ))}
        </span>
        <span aria-hidden className="text-micro flex-1 truncate text-muted">
          {url}
        </span>
        {tag}
      </div>
      <div className="relative flex-1">{children}</div>
    </div>
  );
}

/** Address shown in the frame: the live host, or just the project's slug (never a made-up domain). */
export function frameUrl(project: { slug: string; links: { live: string | null } }) {
  if (project.links.live) return project.links.live.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return project.slug;
}
