import type { Locale } from "@/lib/l10n";
import { techFor } from "@/content/tech";
import { cn } from "@/lib/utils";
import { TechLogo } from "@/components/ui/tech-logo";

/**
 * A stack entry as written ("Angular 18", "Git & GitHub"), with the tool's
 * small monochrome logo before it when there is one. The name is always
 * visible; concepts without a logo ("REST APIs") are just the name.
 */
export function TechName({ label, locale, className, mono = false }: { label: string; locale: Locale; className?: string; mono?: boolean }) {
  const tech = techFor(label, locale);
  return (
    <span lang="en" className={cn("inline-flex items-center gap-2 whitespace-nowrap", className)}>
      {tech && <TechLogo tech={tech} mono={mono} className="size-[1.05em]" />}
      {label}
    </span>
  );
}
