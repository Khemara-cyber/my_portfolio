import { cn } from "@/lib/utils";

/**
 * Line ornament inspired by Khmer "kbach" ornament and the lozenge
 * lattice of hol textiles: a central diamond holding a four-point
 * flower, flanked by two leaf forms and small diamonds.
 *
 * Every path has pathLength=1 so it can be "drawn" by animating
 * stroke-dashoffset from 1 → 0 (see the preloader).
 */

const MOTIF_PATHS = [
  // left run-in + small diamond
  "M0 12 H20",
  "M20 12 L26 8 L32 12 L26 16 Z",
  "M32 12 H48",
  // left leaf + midrib
  "M70 12 C64 7 56 7 48 12 C56 17 64 17 70 12 Z",
  "M52 12 H66",
  // central diamond, inner flower, centre point
  "M80 2 L90 12 L80 22 L70 12 Z",
  "M80 7 C82 10 82 10 85 12 C82 14 82 14 80 17 C78 14 78 14 75 12 C78 10 78 10 80 7 Z",
  "M80 11 L81 12 L80 13 L79 12 Z",
  // right leaf + midrib
  "M90 12 C96 7 104 7 112 12 C104 17 96 17 90 12 Z",
  "M94 12 H108",
  // right run-out + small diamond
  "M112 12 H128",
  "M128 12 L134 8 L140 12 L134 16 Z",
  "M140 12 H160",
];

type MotifProps = {
  className?: string;
  /** Size classes; replaces the default 160×24 rendering */
  size?: string;
  /**
   * Adds `data-ornament-path` hooks for draw-on animations. Drawable paths
   * skip non-scaling-stroke (it breaks pathLength-based dashes), so pass a
   * strokeWidth in viewBox units instead.
   */
  drawable?: boolean;
  strokeWidth?: number;
  title?: string;
};

/** The motif alone (160×24). Decorative unless a title is given. */
export function KhmerMotif({ className, size = "h-6 w-40", drawable, strokeWidth = 1, title }: MotifProps) {
  return (
    <svg
      viewBox="0 0 160 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      className={cn("shrink-0 overflow-visible", size, className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {MOTIF_PATHS.map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          vectorEffect={drawable ? undefined : "non-scaling-stroke"}
          data-ornament-path={drawable ? "" : undefined}
        />
      ))}
    </svg>
  );
}

/**
 * Full-width divider: hairline — motif — hairline. The lines are divs so
 * they stretch with the container while the motif keeps its proportions.
 */
export function KhmerDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center text-line", className)} aria-hidden>
      <span className="h-px flex-1 bg-current" />
      <KhmerMotif className="text-muted" />
      <span className="h-px flex-1 bg-current" />
    </div>
  );
}
