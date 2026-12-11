"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { knotPath } from "@/components/ui/KhmerOrnament";

type Geometry = { width: number; height: number; d: string };

/** Where the drawing tip sits, as a share of the viewport height. */
const TIP = 0.62;

/**
 * The Khmer line running down the home page. One continuous 1.25px stroke
 * in the left margin that ties a knot at every section change
 * (`data-spine-section` children) and draws itself with the scroll:
 * stroke-dashoffset is set straight from the scroll position each frame
 * (scrub: true, no easing or lag).
 *
 * - Wide screens: full knots with leaves, centred in the page margin.
 * - Narrow margins (tablet / phone): a smaller knot without leaves.
 * - Reduced motion: drawn in full and static.
 */
export function KhmerSpine({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);

  // 1. Build the path from the section positions (and rebuild on resize).
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const build = () => {
      const sections = [...root.querySelectorAll<HTMLElement>("[data-spine-section]")];
      const shell = root.querySelector<HTMLElement>(".shell");
      if (sections.length === 0 || !shell) return;

      const rootTop = root.getBoundingClientRect().top;
      // .shell keeps its side margin as padding: the content edge is left + padding.
      const margin = shell.getBoundingClientRect().left + parseFloat(getComputedStyle(shell).paddingLeft) - root.getBoundingClientRect().left;
      const half = margin / 2;
      const x = Math.max(8, half);
      const wide = half >= 26;
      const scale = wide ? 1 : Math.max(0.45, Math.min(0.9, (half - 3) / 11));
      const knotH = 16 * scale;

      const ys = sections.map((s) => s.getBoundingClientRect().top - rootTop);
      const last = sections[sections.length - 1];
      const end = last.getBoundingClientRect().bottom - rootTop - 96;
      // The line starts just inside the first section and knots at each one after it.
      const start = ys[0] + 32;

      // Start terminal: a small diamond, then down.
      const t = 4 * Math.max(scale, 0.75);
      let d = `M${x} ${start - t} L${x - t} ${start} L${x} ${start + t} L${x + t} ${start} L${x} ${start - t} L${x} ${start + t}`;
      for (const y of ys.slice(1)) {
        d += ` L${x} ${y - knotH} ${knotPath(x, y, scale, { leaves: wide })}`;
      }
      // End terminal: one last knot, closing the line.
      d += ` L${x} ${end - knotH} ${knotPath(x, end, scale, { leaves: wide })}`;

      setGeo({ width: Math.ceil(x * 2), height: Math.ceil(root.scrollHeight), d });
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(root);
    window.addEventListener("resize", build);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", build);
    };
  }, []);

  // 2. Scrub the drawing with the scroll position.
  useEffect(() => {
    const path = pathRef.current;
    const root = rootRef.current;
    if (!geo || !path || !root) return;

    const total = path.getTotalLength();
    path.style.strokeDasharray = `${total}`;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      path.style.strokeDashoffset = "0";
      return;
    }

    // Lookup table: for each sampled length, the lowest y reached so far.
    // Knots double back a little, so "max y so far" keeps it monotonic.
    const STEP = 6;
    const n = Math.ceil(total / STEP) + 1;
    const lens = new Float32Array(n);
    const ys = new Float32Array(n);
    let maxY = -Infinity;
    for (let i = 0; i < n; i++) {
      const len = Math.min(i * STEP, total);
      maxY = Math.max(maxY, path.getPointAtLength(len).y);
      lens[i] = len;
      ys[i] = maxY;
    }
    const lengthAt = (y: number) => {
      if (y <= ys[0]) return 0;
      if (y >= ys[n - 1]) return total;
      let lo = 0;
      let hi = n - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (ys[mid] <= y) lo = mid;
        else hi = mid;
      }
      const f = (y - ys[lo]) / Math.max(1e-3, ys[hi] - ys[lo]);
      return lens[lo] + (lens[hi] - lens[lo]) * f;
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const tipY = window.innerHeight * TIP - root.getBoundingClientRect().top;
      path.style.strokeDashoffset = `${total - lengthAt(tipY)}`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [geo]);

  return (
    <div ref={rootRef} className="relative">
      {geo && (
        <svg
          aria-hidden
          width={geo.width}
          height={geo.height}
          viewBox={`0 0 ${geo.width} ${geo.height}`}
          fill="none"
          className="pointer-events-none absolute top-0 left-0 z-(--z-content) overflow-visible text-accent"
        >
          <path
            ref={pathRef}
            d={geo.d}
            stroke="currentColor"
            strokeWidth={1.25}
            strokeLinejoin="round"
            strokeLinecap="round"
            style={{ strokeDasharray: "0 100000" }}
          />
        </svg>
      )}
      {children}
    </div>
  );
}
