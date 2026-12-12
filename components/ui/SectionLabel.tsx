import { cn } from "@/lib/utils";

/**
 * Small mono label above a section title: a coral index, a short rule,
 * then the label in spaced capitals.
 */
export function SectionLabel({ index, children, className }: { index?: string; children: string; className?: string }) {
  return (
    <p data-section-label className={cn("text-label flex items-center gap-3 text-muted", className)}>
      {index && (
        <span lang="en" aria-hidden className="text-accent-ink">
          {index}
        </span>
      )}
      {index && <span aria-hidden className="h-px w-8 bg-line-strong" />}
      <span>{children}</span>
    </p>
  );
}
