import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Minimal browser chrome: three outline dots and a mono address. */
export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex size-full flex-col overflow-hidden border border-line bg-bg", className)}>
      <div aria-hidden className="flex h-7 shrink-0 items-center gap-3 border-b border-line px-3 md:h-8">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full border border-line" />
          ))}
        </span>
        <span className="text-label truncate text-[0.625rem] text-muted">{url}</span>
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
