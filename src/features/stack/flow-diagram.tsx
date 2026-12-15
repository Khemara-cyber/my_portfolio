"use client";

import { useRef } from "react";
import type { Tech, TechKey } from "@/content/tech";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { gsap, useGSAP } from "@/lib/gsap";
import { DUR } from "@/lib/motion";

gsap.registerPlugin(DrawSVGPlugin);
import { cn } from "@/lib/utils";
import s from "@/features/stack/stack.module.css";

type Labels = {
  browser: string;
  nextjs: string;
  appRouter: string;
  actions: string;
  handlers: string;
  drizzle: string;
  postgres: string;
  neon: string;
  cloudinary: string;
  media: string;
  vercel: string;
  request: string;
  response: string;
};

type NodeSpec = { id: string; x: number; y: number; w: number; h: number; logo?: TechKey; lines: [string, string?]; caption?: boolean };

type Layout = {
  view: [number, number];
  nodes: NodeSpec[];
  main: string; // the request path, browser → database
  branch: string; // to Cloudinary
  frame: { x: number; y: number; w: number; h: number; lx: number; ly: number };
  /** which axis the main path runs along, to know which node the dot is in */
  axis: "x" | "y";
};

const layouts = (l: Labels): { wide: Layout; tall: Layout } => {
  const n = (id: string, x: number, y: number, w: number, h: number, lines: [string, string?], logo?: TechKey, caption = true): NodeSpec => ({ id, x, y, w, h, lines, logo, caption });
  return {
    wide: {
      view: [1200, 440],
      nodes: [
        n("browser", 110, 150, 180, 88, [l.browser], undefined, false),
        n("next", 360, 150, 180, 88, [l.nextjs, l.appRouter], "nextjs"),
        n("actions", 610, 150, 180, 88, [l.actions, l.handlers], undefined, false),
        n("drizzle", 860, 150, 180, 88, [l.drizzle], "drizzle"),
        n("db", 1090, 150, 180, 88, [l.postgres, l.neon], "postgresql"),
        n("media", 610, 352, 180, 80, [l.cloudinary, l.media], "cloudinary"),
      ],
      main: "M200 150 H1000",
      branch: "M610 194 V312",
      frame: { x: 252, y: 74, w: 716, h: 166, lx: 252, ly: 58 },
      axis: "x",
    },
    tall: {
      view: [360, 760],
      nodes: [
        n("browser", 130, 60, 200, 72, [l.browser], undefined, false),
        n("next", 130, 200, 200, 80, [l.nextjs, l.appRouter], "nextjs"),
        n("actions", 130, 340, 200, 80, [l.actions, l.handlers], undefined, false),
        n("drizzle", 130, 480, 200, 80, [l.drizzle], "drizzle"),
        n("db", 130, 660, 200, 80, [l.postgres, l.neon], "postgresql"),
        n("media", 302, 440, 108, 92, [l.cloudinary], "cloudinary", false),
      ],
      main: "M130 96 V620",
      branch: "M230 340 H302 V394",
      frame: { x: 18, y: 150, w: 238, h: 384, lx: 20, ly: 140 },
      axis: "y",
    },
  };
};

function Diagram({ layout, tech, labels, className }: { layout: Layout; tech: Record<TechKey, Tech>; labels: Labels; className: string }) {
  const [vw, vh] = layout.view;
  const vercel = tech.vercel;
  return (
    <svg data-flow={layout.axis} viewBox={`0 0 ${vw} ${vh}`} className={className} aria-hidden>
      {/* Vercel: the frame around what it runs */}
      <rect data-frame className={s.frame} x={layout.frame.x} y={layout.frame.y} width={layout.frame.w} height={layout.frame.h} rx={18} />
      <g data-frame className={s.frameLabel}>
        {vercel.path && (
          <svg x={layout.frame.lx} y={layout.frame.ly - 12} width={13} height={13} viewBox="0 0 24 24">
            <path d={vercel.path} fill="currentColor" className="text-muted" />
          </svg>
        )}
        <text x={layout.frame.lx + 19} y={layout.frame.ly} fontSize={13}>
          {labels.vercel}
        </text>
      </g>

      <path data-wire="main" className={s.wire} d={layout.main} />
      <path data-wire="branch" className={s.wire} d={layout.branch} />


      <circle data-halo className={s.dotHalo} r={14} cx={-40} cy={-40} />
      <circle data-dot className={s.dot} r={5.5} cx={-40} cy={-40} />

      {layout.nodes.map((nd) => {
        const t = nd.logo ? tech[nd.logo] : null;
        const left = nd.x - nd.w / 2 + 16;
        const hasLogo = Boolean(t?.path);
        const two = Boolean(nd.lines[1]);
        const baseY = nd.y + (hasLogo ? 10 : two ? -4 : 6);
        return (
          <g key={nd.id} data-node={nd.id} className={s.node}>
            <rect x={nd.x - nd.w / 2} y={nd.y - nd.h / 2} width={nd.w} height={nd.h} rx={12} />
            {t?.path && (
              <svg x={left} y={nd.y - nd.h / 2 + 12} width={20} height={20} viewBox="0 0 24 24">
                <path d={t.path} fill="currentColor" className="text-fg" />
              </svg>
            )}
            <text x={left} y={baseY + (hasLogo ? 6 : 0)} fontSize={16} fontWeight={600}>
              {nd.lines[0]}
            </text>
            {two && (
              <text x={left} y={baseY + (hasLogo ? 26 : 22)} fontSize={nd.caption ? 12.5 : 16} fontWeight={nd.caption ? 400 : 600} className={nd.caption ? s.caption : undefined}>
                {nd.lines[1]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * How the pieces connect: Browser → Next.js → Server Actions / Route
 * Handlers → Drizzle → PostgreSQL on Neon, with Cloudinary off to the side
 * for media and a dashed frame around what Vercel deploys. Horizontal on
 * desktop, vertical on phones.
 *
 * Once, when it scrolls into view: the wires draw, then a red dot carries
 * the request to the database and the response back, lighting each node it
 * passes. Reduced motion: the finished diagram, no dot.
 */
export function FlowDiagram({ tech, labels, alt }: { tech: Record<TechKey, Tech>; labels: Labels; alt: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { wide, tall } = layouts(labels);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      const run = (svg: SVGSVGElement, layout: Layout) => {
        const main = svg.querySelector<SVGPathElement>('[data-wire="main"]')!;
        const branch = svg.querySelector<SVGPathElement>('[data-wire="branch"]')!;
        const dot = svg.querySelector<SVGCircleElement>("[data-dot]")!;
        const halo = svg.querySelector<SVGCircleElement>("[data-halo]")!;
        const nodes = layout.nodes.filter((n) => n.id !== "media").map((n) => ({ ...n, g: svg.querySelector(`[data-node="${n.id}"]`)! }));
        const len = main.getTotalLength();

        gsap.set([main, branch], { drawSVG: "0%" });
        gsap.set(svg.querySelectorAll("[data-frame]"), { opacity: 0 });
        gsap.set([dot, halo], { opacity: 0 });

        const state = { p: 0 };
        const place = () => {
          const pt = main.getPointAtLength(state.p * len);
          gsap.set([dot, halo], { attr: { cx: pt.x, cy: pt.y } });
          const at = layout.axis === "x" ? pt.x : pt.y;
          for (const n of nodes) {
            const c = layout.axis === "x" ? n.x : n.y;
            const half = (layout.axis === "x" ? n.w : n.h) / 2 + 6;
            n.g.classList.toggle(s.lit, Math.abs(at - c) <= half);
          }
        };

        const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 70%", once: true } });
        // DrawLine, then the request out and the response back (each ≤ 1.1s)
        tl.to(svg.querySelectorAll("[data-frame]"), { opacity: 1, duration: DUR.large, ease: "out" }, 0)
          .to(main, { drawSVG: "100%", duration: DUR.hero, ease: "inOut" }, 0.1)
          .to(branch, { drawSVG: "100%", duration: DUR.medium, ease: "out" }, 0.8)
          .to([dot, halo], { opacity: 1, duration: DUR.micro, onStart: place }, 1.2)
          .to(state, { p: 1, duration: DUR.hero, ease: "inOut", onUpdate: place }, 1.25)
          .to(state, { p: 0, duration: DUR.hero, ease: "inOut", onUpdate: place }, ">0.2")
          .to([dot, halo], { opacity: 0, duration: DUR.small, ease: "exit" }, ">")
          .add(() => nodes.forEach((n) => n.g.classList.remove(s.lit)));
      };
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => run(el.querySelector<SVGSVGElement>('[data-flow="x"]')!, wide));
      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => run(el.querySelector<SVGSVGElement>('[data-flow="y"]')!, tall));
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} role="img" aria-label={alt}>
      <Diagram layout={wide} tech={tech} labels={labels} className="hidden h-auto w-full lg:block" />
      <Diagram layout={tall} tech={tech} labels={labels} className={cn("mx-auto h-auto w-full max-w-[420px] lg:hidden")} />
      <p aria-hidden className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-meta text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent-text" />
          {labels.request} →
        </span>
        <span>← {labels.response}</span>
      </p>
    </div>
  );
}
