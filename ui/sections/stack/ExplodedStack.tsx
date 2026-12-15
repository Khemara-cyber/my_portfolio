"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { LayerKey, ProjectRef, Tech } from "@/data/tech";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn, pad } from "@/lib/utils";
import { TechLogo } from "@/ui/tech/TechLogo";
import s from "./stack.module.css";

export type LayerView = { key: LayerKey; title: string; text: string; tools: Tech[] };

/** Gap between plates (px, along the plate's normal): stacked, then exploded */
const GAP_CLOSED = 22;
const GAP_OPEN = 110;
/** How far the active plate lifts out of the stack */
const LIFT = 36;
/** Scroll progress where each layer takes over (0 = top of the pin, 1 = end) */
const STARTS = [0.2, 0.42, 0.64, 0.86];
const SWAP = 0.12; // length of each hand-over
/** Where a finished layer goes: up and out, so it never covers the next */
const PEEL = 220;

/**
 * The exploded stack (desktop, ≥1024px, motion allowed). Four isometric
 * plates, Interface on top, pinned for about two screens of scroll. One
 * timeline, scrubbed to the scroll position (no lag of its own; the page's
 * smooth scrolling already eases it):
 *   0 – 0.2   the plates separate
 *   then      the layers hand over one by one: the active plate lifts out
 *             of the stack at full strength with a thin red edge, the
 *             ones below sit back at 35%, and the ones already shown peel
 *             off upwards and fade, so nothing covers the active layer;
 *             the panel on the right swaps with it.
 * Only transforms and opacity change, so it stays on the compositor.
 *
 * Phones, tablets and reduced motion get the layer cards instead (see the page).
 */
export function ExplodedStack({ layers, labels }: { layers: LayerView[]; labels: { title: string } }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const current = useRef(0);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const plates = gsap.utils.toArray<HTMLElement>("[data-plate]", el);
        const edges = gsap.utils.toArray<HTMLElement>("[data-edge]", el);
        const n = plates.length;
        // Plate i sits (n-1-i) gaps up: Interface (0) is the top one
        const base = (i: number, gap: number) => (n - 1 - i) * gap;

        plates.forEach((p, i) => gsap.set(p, { z: base(i, GAP_CLOSED), opacity: 1 }));
        gsap.set(edges, { opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "+=200%",
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (st) => {
              // The panel swaps halfway through each hand-over
              let k = 0;
              STARTS.forEach((t, i) => i > 0 && st.progress >= t - SWAP / 2 && (k = i));
              if (k !== current.current) {
                current.current = k;
                setActive(k);
              }
            },
          },
        });

        // Separate; Interface lifts and lights as the first active layer
        plates.forEach((p, i) =>
          tl.to(p, { z: base(i, GAP_OPEN) + (i === 0 ? LIFT : 0), opacity: i === 0 ? 1 : 0.35, ease: "inOut", duration: 0.2 }, 0),
        );
        tl.to(edges[0], { opacity: 1, duration: 0.12 }, 0.08);

        // Hand-overs: the layer on top peels off upwards and fades away, so
        // nothing sits over the next one, which lifts and lights up
        for (let i = 1; i < n; i++) {
          const at = STARTS[i] - SWAP / 2;
          tl.to(plates[i - 1], { z: base(i - 1, GAP_OPEN) + PEEL, opacity: 0, ease: "exit", duration: SWAP }, at)
            .to(edges[i - 1], { opacity: 0, duration: SWAP }, at)
            .to(plates[i], { z: base(i, GAP_OPEN) + LIFT, opacity: 1, ease: "inOut", duration: SWAP }, at)
            .to(edges[i], { opacity: 1, duration: SWAP }, at);
        }
        tl.to({}, { duration: 0.06 }, 0.94); // a beat of rest at the end
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="layers-title" className="relative h-svh min-h-[640px] overflow-hidden">
      <h2 id="layers-title" className="sr-only">
        {labels.title}
      </h2>
      <div className="shell grid h-full grid-cols-12 items-center gap-10">
        {/* The plates */}
        <div aria-hidden className="col-span-7 flex h-full items-center justify-center">
          <div className={s.scene}>
            {layers.map((l) => (
              <div key={l.key} data-plate className={s.plate}>
                <span data-edge className={s.edge} />
                <span className={s.engraving}>{l.title}</span>
                <span className={s.logos}>
                  {l.tools.map((t) => (
                    <span key={t.key} className={s.logo}>
                      <TechLogo tech={t} className="size-full" />
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* The panel: one per layer, the active one shown */}
        <div className="relative col-span-5 h-[26rem]">
          {layers.map((l, i) => (
            <div
              key={l.key}
              inert={i !== active}
              className={cn(
                "absolute inset-0 flex flex-col justify-center transition-[opacity,translate] duration-(--dur-medium) ease-(--ease-out)",
                i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-3 opacity-0" : "translate-y-3 opacity-0",
              )}
            >
              <p className="text-label text-muted">
                <span className="text-accent-text tabular-nums">{pad(i + 1)}</span> / {pad(layers.length)}
              </p>
              <h3 className="mt-3 font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-none font-bold tracking-[-0.04em] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
                {l.title}
              </h3>
              <p className="text-lead mt-5 max-w-[40ch] text-muted">{l.text}</p>
              <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3">
                {l.tools.map((t, k) => (
                  <li
                    key={t.key}
                    lang="en"
                    style={{ transitionDelay: i === active ? `${120 + k * 45}ms` : "0ms" }}
                    className={cn(
                      "flex items-center gap-2.5 text-body transition-[opacity,translate] duration-(--dur-medium) ease-(--ease-out)",
                      i === active ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
                    )}
                  >
                    <TechLogo tech={t} className="size-5" />
                    {t.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A small link to a case study */
export function ProjectChip({ project, style }: { project: ProjectRef; style?: CSSProperties }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      lang="en"
      style={style}
      className="group/chip inline-flex min-h-9 items-center gap-1 rounded-full border border-border px-3.5 text-meta text-fg/90 transition-colors duration-(--dur-small) hover:border-border-strong hover:text-fg"
    >
      {project.name}
      <ArrowUpRight aria-hidden strokeWidth={2} className="size-3.5 text-accent-text transition-transform duration-(--dur-small) group-hover/chip:translate-x-0.5 group-hover/chip:-translate-y-0.5" />
    </Link>
  );
}
