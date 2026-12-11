import { cn } from "@/lib/utils";

/**
 * THE KHMER LINE — the site's one ornament.
 *
 * A single continuous stroke inspired by Angkor carving: a lotus-petal
 * diamond (pointed top and bottom, curved flanks) with a leaf on each side
 * and a small diamond knot at its heart. Because the knot is drawn as ONE
 * path that enters at the top and leaves at the bottom, a line can run into
 * it, tie the knot, and carry on — which is exactly what the scroll spine
 * on the home page does.
 *
 * Used in four places only: the home spine (KhmerSpine), the hero photo
 * frame, the footer and the 404 page.
 */

type Pt = (x: number, y: number) => string;

/**
 * Path commands for one knot, centred on (cx, cy), drawn from its top point
 * to its bottom point (continue the line from there). Unit size: the knot
 * is 32 tall and 42 wide (22 without leaves) at scale 1.
 *
 * `horizontal` lays it on its side (enters left, leaves right).
 */
export function knotPath(cx: number, cy: number, scale = 1, { leaves = true, horizontal = false } = {}) {
  const p: Pt = (x, y) => {
    const [dx, dy] = horizontal ? [y, x] : [x, y];
    return `${round(cx + dx * scale)} ${round(cy + dy * scale)}`;
  };
  const c = (a: [number, number], b: [number, number], to: [number, number]) => `C${p(...a)} ${p(...b)} ${p(...to)}`;

  return [
    // top point → left flank (lotus petal)
    c([-1, -9], [-11, -7], [-11, 0]),
    // left leaf, out and back
    leaves ? c([-14, -4], [-18, -3], [-21, 0]) + c([-18, 3], [-14, 4], [-11, 0]) : "",
    // → bottom point → right flank
    c([-11, 7], [-1, 9], [0, 16]),
    c([1, 9], [11, 7], [11, 0]),
    leaves ? c([14, -4], [18, -3], [21, 0]) + c([18, 3], [14, 4], [11, 0]) : "",
    // → back to the top
    c([11, -7], [1, -9], [0, -16]),
    // heart: a small diamond on the axis, then down through it to the bottom point
    `L${p(0, -6)} L${p(-5, 0)} L${p(0, 6)} L${p(5, 0)} L${p(0, -6)} L${p(0, 16)}`,
  ].join(" ");
}

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Hero window: a Khmer arch (the lotus-bud outline of a prasat doorway) as
 * clip-path polygon points in % of the box — pointed ogee top, straight
 * sides, flat base. Generated once at module load.
 */
function archPoints(steps = 14): [number, number][] {
  const cubic = (a: number, b: number, c: number, d: number, t: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
  // Left half, base → apex: side up to the shoulder, convex swell, concave tip.
  const left: [number, number][] = [[0, 100]];
  const seg = (p0: number[], p1: number[], p2: number[], p3: number[]) => {
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      left.push([cubic(p0[0], p1[0], p2[0], p3[0], t), cubic(p0[1], p1[1], p2[1], p3[1], t)]);
    }
  };
  left.push([0, 36]);
  seg([0, 36], [0, 22], [9, 14], [24, 10]);
  seg([24, 10], [36, 7], [46, 5], [50, 0]);
  const right = left
    .slice(0, -1)
    .reverse()
    .map(([x, y]) => [100 - x, y] as [number, number]);
  return [...left, ...right];
}

export const ARCH = archPoints();

/** The arch as a CSS polygon, optionally shrunk toward a centre point (for the opening). */
export function archPolygon(shrink = 1, origin: [number, number] = [50, 56]) {
  const pts = ARCH.map(([x, y]) => {
    const px = origin[0] + (x - origin[0]) * shrink;
    const py = origin[1] + (y - origin[1]) * shrink;
    return `${round(px)}% ${round(py)}%`;
  });
  return `polygon(${pts.join(", ")})`;
}

/** The arch as an SVG path in a 100 × 100 box (stretched to the frame). */
export const ARCH_PATH = `M${ARCH.map(([x, y]) => `${round(x)} ${round(y)}`).join(" L")} Z`;

/**
 * A horizontal run of the line with one knot in the middle — for the footer
 * and the 404. `draw` makes it trace itself once when it first renders.
 */
export function KhmerKnot({
  className,
  width = 160,
  draw,
  title,
}: {
  className?: string;
  width?: number;
  draw?: boolean;
  title?: string;
}) {
  const h = 36;
  const mid = width / 2;
  const d = `M0 ${h / 2} H${mid - 16} ${knotPath(mid, h / 2, 1, { horizontal: true })} H${width}`;
  return (
    <svg
      viewBox={`0 0 ${width} ${h}`}
      width={width}
      height={h}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinejoin="round"
      strokeLinecap="round"
      className={cn("shrink-0 overflow-visible", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={d} pathLength={1} className={draw ? "knot-draw" : undefined} />
    </svg>
  );
}
