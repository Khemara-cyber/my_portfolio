import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { HeroName, HeroTighten, HeroWindowScale } from "@/components/sections/home/HeroMotion";
import { ARCH_PATH, archPolygon, knotPath } from "@/components/ui/KhmerOrnament";
import { LocalTime } from "@/components/ui/LocalTime";
import { portrait } from "@/data/about";
import { site } from "@/data/site";
import { emphasisWords } from "@/lib/text";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** Apex finial: a short stem rising from the arch into one knot. */
// Drawn upward: a negative scale turns the knot so it is entered from below.
const FINIAL = `M20 64 V46 ${knotPath(20, 34, -0.75)} V12`;

/**
 * Home hero. The photo is seen through a Khmer arch — the lotus-bud outline
 * of a prasat doorway — with the Khmer line as its frame and a knot as
 * its finial. Pure CSS on load (see "Hero reveal" in globals.css):
 *   0–600ms     the window opens from its centre outward (clip-path)
 *   300–880ms   the name rises line by line (60ms apart), then the rest
 *   200–900ms   the frame settles in, the finial knot draws itself
 * Then HeroMotion links the name and window to the scroll.
 * Fits the first screen at 1280×720 and up.
 */
export function Hero() {
  const [family, given] = site.name.full.split(" ");
  const tagline = emphasisWords(site.tagline);

  return (
    <section aria-labelledby="hero-title" className="relative flex flex-col lg:h-svh lg:max-h-[1000px] lg:min-h-[640px]">
      <div className="shell flex flex-1 flex-col pt-[calc(var(--nav-h)+16px)] pb-12 lg:pb-10">
        {/* Margin notes */}
        <div className="text-label intro-fade flex flex-wrap items-start justify-between gap-x-6 gap-y-2 text-muted" style={d(480)}>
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

        <div className="grid flex-1 items-center gap-x-12 gap-y-16 pt-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:pt-4 xl:gap-x-20">
          <HeroName>
            <p className="intro-mask">
              <span className="text-label intro-line block text-muted" style={d(240)}>
                {site.role} — Built in Cambodia, shipped live
              </span>
            </p>
            <h1
              id="hero-title"
              aria-label={site.name.full}
              className="text-display-xl mt-6 text-[clamp(3.25rem,13vw,5rem)] leading-[0.92] lg:text-[min(7.4vw,7.25rem)]"
            >
              <span aria-hidden className="intro-mask">
                <span className="intro-line block" style={d(300)}>
                  {family}
                </span>
              </span>
              <HeroTighten>
                <span aria-hidden className="intro-mask pl-[6%] lg:pl-[12%]">
                  <span className="intro-line block" style={d(360)}>
                    {given}
                  </span>
                </span>
              </HeroTighten>
            </h1>

            <div className="mt-8 lg:mt-10 lg:pl-[12%]">
              <p className="intro-mask">
                <span className="intro-line block max-w-[28ch] text-[clamp(1.125rem,1.6vw,1.4rem)] leading-[1.3] tracking-[-0.01em]" style={d(420)}>
                  {tagline.map((w, i) => (
                    <span key={i}>
                      {w.emphasis ? <em className="font-display text-[1.1em] text-accent-ink">{w.text}</em> : w.text}
                      {i < tagline.length - 1 && !tagline[i + 1].joinPrev && " "}
                    </span>
                  ))}
                </span>
              </p>
              <a href="#work" className="intro-fade group/live text-label mt-6 inline-flex min-h-11 items-center gap-2" style={d(480)}>
                <span className="link-draw">See the work, live</span>
                <ArrowDown
                  aria-hidden
                  strokeWidth={1.25}
                  className="size-3.5 text-accent-ink transition-transform duration-150 ease-out group-hover/live:translate-y-0.5"
                />
              </a>
            </div>
          </HeroName>

          {/* The window */}
          <HeroWindowScale className="mx-auto w-full max-w-[300px] pt-10 sm:max-w-[340px] lg:mx-0 lg:w-auto lg:max-w-none lg:pt-12">
            <figure className="relative aspect-[4/5] w-full lg:h-[min(calc(100svh-var(--nav-h)-150px),640px)] lg:w-auto">
              <div
                className="hero-window absolute inset-0 bg-surface"
                style={{ clipPath: archPolygon(), "--win-from": archPolygon(0.04) } as CSSProperties}
              >
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 520px, 340px"
                  className="object-cover object-top"
                />
              </div>

              {/* The Khmer line as the frame, 10px outside the window */}
              <svg
                aria-hidden
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
                className="hero-frame pointer-events-none absolute -inset-2.5 size-[calc(100%+20px)] overflow-visible text-accent"
              >
                <path d={ARCH_PATH} stroke="currentColor" strokeWidth={1.25} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>

              {/* Finial */}
              <svg
                aria-hidden
                viewBox="0 0 40 64"
                width={40}
                height={64}
                fill="none"
                className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 -translate-y-full overflow-visible text-accent"
              >
                <path
                  d={FINIAL}
                  pathLength={1}
                  stroke="currentColor"
                  strokeWidth={1.25}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  className="knot-draw"
                  style={d(420)}
                />
              </svg>
            </figure>
          </HeroWindowScale>
        </div>
      </div>
    </section>
  );
}
