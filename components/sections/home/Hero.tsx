import type { CSSProperties } from "react";
import { GridLines } from "@/components/ui/GridLines";
import { IntroChars } from "@/components/ui/IntroText";
import { LocalTime } from "@/components/ui/LocalTime";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { site } from "@/data/site";
import { emphasisWords } from "@/lib/text";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Home hero. One focus: the name. Everything else is small, mono and
 * pushed to the edges like the margin notes of a technical drawing.
 *
 * Reveal order (CSS, see "Intro system" in globals.css):
 * grid lines draw → name rises per character → role line → spec row → badge.
 */
export function Hero() {
  const [family, given] = site.name.full.split(" ");
  const tagline = emphasisWords(site.tagline);

  const spec = [
    { label: "Role", value: site.role },
    { label: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { label: "Stack", value: site.stackSummary },
    { label: "Status", value: site.availability.openTo },
  ];

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <GridLines intro />

      <div className="shell relative z-(--z-content) flex flex-1 flex-col pt-[calc(var(--nav-h)+24px)] md:pt-[calc(var(--nav-h)+32px)]">
        {/* Margin notes */}
        <div className="text-label intro-fade flex flex-wrap items-start justify-between gap-x-6 gap-y-2 text-muted" style={d(300)}>
          <p>
            {site.location.city.toUpperCase()}, {site.location.countryCode} · {site.location.coordinates}
          </p>
          <p className="flex gap-3">
            <span>Local</span>
            <LocalTime withZone={false} className="text-fg" />
            <span>{site.location.timeZoneLabel}</span>
          </p>
        </div>

        {/* Name — the single focal point */}
        <div className="flex flex-1 flex-col justify-center py-12 md:py-16">
          <h1 id="hero-title" aria-label={site.name.full} className="text-display-xl text-[clamp(3.5rem,13vw,11rem)]">
            <span aria-hidden className="block">
              <IntroChars text={family} delayMs={150} />
            </span>
            <span aria-hidden className="block pl-[4%] italic md:pl-[8%] lg:pl-[16.666%]">
              <IntroChars text={given} delayMs={150} startIndex={family.length} />
            </span>
          </h1>

          <div className="grid-12 mt-10 items-end gap-y-10 md:mt-14">
            <div className="col-span-4 md:col-span-5 lg:col-span-5 lg:col-start-5">
              <p className="text-label intro-fade mb-4 text-muted" style={d(700)}>
                (01) — {site.role}
              </p>
              <div className="intro-mask">
                <p className="intro-line max-w-[26ch] text-[clamp(1.375rem,2.2vw,2rem)] leading-[1.2] tracking-[-0.015em]" style={d(750)}>
                  {tagline.map((w, i) => (
                    <span key={i}>
                      {w.emphasis ? <em className="font-display text-[1.12em] text-accent-ink">{w.text}</em> : w.text}
                      {i < tagline.length - 1 && !tagline[i + 1].joinPrev && " "}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="col-span-4 flex items-end justify-between md:col-span-3 lg:col-span-3 lg:col-start-10 lg:justify-end">
              <ScrollCue className="intro-fade lg:hidden" style={d(1100)} />
              <RotatingBadge className="intro-badge" style={d(950)} />
            </div>
          </div>
        </div>

        {/* Spec sheet ("title block" of the drawing): four small chunks.
            Opaque so the grid lines stop at its top edge instead of
            running through the text. */}
        <dl className="grid-12 relative gap-y-6 border-t border-line bg-bg py-6 md:py-8">
          {spec.map((item, i) => (
            <div
              key={item.label}
              className="intro-fade col-span-2 lg:col-span-3"
              style={d(900 + i * 80)}
            >
              <dt className="text-label text-muted">{item.label}</dt>
              <dd className="mt-2 text-sm">{item.value}</dd>
            </div>
          ))}
        </dl>

        {/* Inside .shell so it lines up with the content edge at any width */}
        <ScrollCue className="intro-fade absolute bottom-36 left-[clamp(16px,4vw,64px)] hidden lg:flex" style={d(1200)} />
      </div>
    </section>
  );
}
