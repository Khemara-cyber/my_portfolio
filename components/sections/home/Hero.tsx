import type { CSSProperties } from "react";
import Image from "next/image";
import { GridLines } from "@/components/ui/GridLines";
import { IntroChars } from "@/components/ui/IntroText";
import { LocalTime } from "@/components/ui/LocalTime";
import { RotatingBadge } from "@/components/ui/RotatingBadge";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { portrait } from "@/data/about";
import { site } from "@/data/site";
import { filled } from "@/lib/content";
import { emphasisWords } from "@/lib/text";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Home hero: the name, the photo, and margin notes like a technical drawing.
 *
 * Reveal order (CSS, see "Intro system" in globals.css), all done by ~0.9s:
 *   0ms     grid lines start drawing
 *   80ms    name rises per character (22ms stagger, 500ms each)
 *   100ms   coordinates + live Phnom Penh clock
 *   150ms   photo fades in
 *   250ms   role line, 300ms tagline
 *   300ms+  spec sheet (40ms apart), 350ms badge, 450ms scroll cue
 */
export function Hero() {
  const [family, given] = site.name.full.split(" ");
  const tagline = emphasisWords(site.tagline);

  // Placeholder values ([TODO …]) are simply left out.
  const spec = [
    { label: "Role", value: filled(site.role) },
    { label: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { label: "Stack", value: filled(site.stackSummary) },
    { label: "Status", value: filled(site.availability.openTo) },
  ].filter((s): s is { label: string; value: string } => Boolean(s.value));

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex flex-col overflow-hidden lg:min-h-svh">
      <GridLines intro />

      <div className="shell relative z-(--z-content) flex flex-1 flex-col pt-[calc(var(--nav-h)+20px)] md:pt-[calc(var(--nav-h)+28px)]">
        {/* Margin notes */}
        <div className="text-label intro-fade flex flex-wrap items-start justify-between gap-x-6 gap-y-2 text-muted" style={d(100)}>
          <p>
            {site.location.city.toUpperCase()}, {site.location.countryCode}
            <span className="hidden sm:inline"> · {site.location.coordinates}</span>
          </p>
          <p className="flex gap-3">
            <span>Local</span>
            <LocalTime withZone={false} className="text-fg" />
            <span>{site.location.timeZoneLabel}</span>
          </p>
        </div>

        <div className="grid flex-1 items-center gap-x-16 gap-y-14 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(300px,380px)] xl:gap-x-24">
          {/* Name + tagline */}
          <div>
            <h1
              id="hero-title"
              aria-label={site.name.full}
              className="text-display-xl text-[clamp(3rem,12vw,5rem)] leading-[0.92] lg:text-[min(6.7vw,6rem)]"
            >
              <span aria-hidden className="block">
                <IntroChars text={family} delayMs={80} />
              </span>
              <span aria-hidden className="block pl-[6%] lg:pl-[10%]">
                <IntroChars text={given} delayMs={80} startIndex={family.length} />
              </span>
            </h1>

            <div className="mt-8 md:mt-10 lg:pl-[10%]">
              {filled(site.role) && (
                <p className="text-label intro-fade mb-3 text-muted" style={d(250)}>
                  (01) — {site.role}
                </p>
              )}
              <div className="intro-mask">
                <p className="intro-line max-w-[30ch] text-[clamp(1.125rem,1.7vw,1.5rem)] leading-[1.3] tracking-[-0.01em]" style={d(300)}>
                  {tagline.map((w, i) => (
                    <span key={i}>
                      {w.emphasis ? <em className="font-display text-[1.1em] text-accent-ink">{w.text}</em> : w.text}
                      {i < tagline.length - 1 && !tagline[i + 1].joinPrev && " "}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>

          {/* Photo, with the rotating badge over its corner */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:mx-0 lg:max-w-none">
            <div className="intro-fade relative aspect-[4/5] overflow-hidden border border-line bg-surface" style={d(150)}>
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 340px"
                className="object-cover object-top"
              />
            </div>
            <RotatingBadge className="intro-badge absolute -bottom-10 -left-10 md:-bottom-12 md:-left-14" style={d(350)} />
          </div>
        </div>

        {/* Spec sheet ("title block" of the drawing). Opaque so the grid
            lines stop at its top edge instead of running through the text. */}
        {spec.length > 0 && (
          <dl className="relative grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line bg-bg py-6 md:py-7 lg:grid-cols-4">
            {spec.map((item, i) => (
              <div key={item.label} className="intro-fade" style={d(300 + i * 40)}>
                <dt className="text-label text-muted">{item.label}</dt>
                <dd className="mt-1.5 text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ScrollCue className="intro-fade absolute right-(--page-x) bottom-28 hidden lg:flex" style={d(450)} />
      </div>
    </section>
  );
}
