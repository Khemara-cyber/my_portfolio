import { cn } from "@/lib/utils";

/** Small mono label above a section title: "01 — Work". */
export function SectionLabel({ index, children, className }: { index?: string; children: string; className?: string }) {
  return (
    <p data-section-label className={cn("text-label text-muted", className)}>
      {index && <span className="tabular-nums">{index} — </span>}
      {children}
    </p>
  );
}
