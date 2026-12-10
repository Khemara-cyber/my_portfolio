import { cn } from "@/lib/utils";

/**
 * The page's column grid drawn as hairlines — an engineering-drawing
 * detail. Decorative only; sits behind content. `intro` makes the lines
 * draw down with the hero reveal.
 */
export function GridLines({ className, intro }: { className?: string; intro?: boolean }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 z-(--z-base)", className)}>
      <div className="shell grid-12 h-full">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            style={{ "--i": i } as React.CSSProperties}
            className={cn(
              "h-full border-l border-line/50",
              // 4 columns on mobile, 8 on tablet, 12 on desktop
              i >= 4 && "hidden md:block",
              i >= 8 && "md:hidden lg:block",
              (i === 3 || i === 7 || i === 11) && "border-r",
              i === 3 && "md:border-r-0",
              i === 7 && "lg:border-r-0",
              intro && "intro-grid",
            )}
          />
        ))}
      </div>
    </div>
  );
}
