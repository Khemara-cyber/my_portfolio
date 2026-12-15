import { logoColor } from "@/lib/brand";
import type { Tech } from "@/content/tech";
import { cn } from "@/lib/utils";

/**
 * A tool's logo in its real brand colour (see lib/brand.ts), or in the
 * current text colour with `mono` (the résumé, which is also printed).
 * Monograms (tools with no published logo) always use the text colour.
 *
 * `label`: true when the logo stands alone, so it carries the tool's name;
 * false (default) when the name is visible next to it.
 */
export function TechLogo({ tech, className, label = false, mono = false }: { tech: Tech; className?: string; label?: boolean; mono?: boolean }) {
  const a11y = label ? { role: "img", "aria-label": tech.name } : { "aria-hidden": true };
  const colour = !mono && tech.hex ? { style: { color: logoColor(tech.hex) } } : {};
  if (!tech.path) {
    return (
      <span
        {...a11y}
        className={cn(
          "inline-grid aspect-square shrink-0 place-items-center rounded-[22%] border-[1.5px] border-current [container-type:inline-size] font-mono leading-none font-semibold tracking-tight",
          className,
        )}
      >
        <span className="text-[30cqw]">{tech.monogram}</span>
      </span>
    );
  }
  return (
    <svg {...a11y} {...colour} viewBox="0 0 24 24" className={cn("shrink-0 fill-current", className)}>
      <path d={tech.path} />
    </svg>
  );
}
