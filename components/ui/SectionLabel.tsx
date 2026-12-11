import { cn } from "@/lib/utils";

/** Small uppercase label above a section title: "01 — Work", the number in --accent-text. */
export function SectionLabel({ index, children, className }: { index?: string; children: string; className?: string }) {
  return (
    <p data-section-label className={cn("text-label flex items-center gap-3 text-muted", className)}>
      {index && (
        <>
          <span lang="en" className="text-accent-ink tabular-nums">
            {index}
          </span>
          <span aria-hidden className="h-px w-6 bg-line-strong" />
        </>
      )}
      {children}
    </p>
  );
}
