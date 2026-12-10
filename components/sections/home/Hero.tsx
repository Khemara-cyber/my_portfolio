import Image from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { portrait } from "@/data/about";
import { education } from "@/data/experience";
import { cvReady, site } from "@/data/site";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { filled } from "@/lib/content";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Name and face in the first screen.
 *
 * Desktop (≥1280): a centred two-column composition inside 1200px:
 * 480px text, 80px gap, 400px portrait (4:5), vertically centred on each other.
 * Tablet: the same two columns, narrower, with smaller type.
 * Phones: name, then portrait beside two short facts, then the intro and actions.
 *
 * Only the name moves (two lines, ≈0.5s). The portrait is the LCP image,
 * so it's static and loads with priority.
 */
export function Hero() {
  const [first, last] = site.name.full.split(" ");
  const openTo = filled(site.availability.openTo);

  const facts = [
    { term: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { term: "Studying", value: "Software Engineering, KIT" },
  ];

  return (
    <section aria-labelledby="hero-title" className="shell page-top pb-(--section-y)">
      <div
        className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:items-center md:gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-x-14 xl:grid-cols-[480px_400px] xl:justify-center xl:gap-x-20"
      >
        {/* Text column. On phones its children join the grid so the portrait can sit between name and intro. */}
        <div className="contents md:col-start-1 md:row-start-1 md:block">
          <div className="order-1 col-span-2">
            {/* Shown only once availability is filled in data/site.ts */}
            {openTo && <p className="mb-5 text-sm text-muted">Open to {openTo.toLowerCase()}</p>}
            <h1
              id="hero-title"
              className="font-display text-[clamp(2.5rem,10.5vw,3.25rem)] leading-[0.9] font-normal tracking-[-0.025em] md:text-[3.25rem] lg:text-[4.25rem] xl:text-[6rem]"
            >
              <span className="intro-mask">
                <span className="intro-line">{first}</span>
              </span>
              <span className="intro-mask">
                <span className="intro-line" style={d(60)}>
                  {last}
                </span>
              </span>
            </h1>
          </div>

          <div className="intro-fade order-4 col-span-2 md:mt-8" style={d(150)}>
            <p className="max-w-[40ch] text-[1.0625rem] leading-[1.5] lg:text-[1.125rem]">{site.intro}</p>
            <p className="mt-3 max-w-[44ch] text-sm leading-[1.6] text-muted lg:text-base">
              {education.degree} student at {education.school}.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="/work">See my work</ButtonLink>
              {cvReady ? (
                <a href={site.cv.href} download={site.cv.fileName} className="u-link inline-flex min-h-11 items-center">
                  Download résumé<span className="sr-only"> (PDF)</span>
                </a>
              ) : (
                <TransitionLink href="/contact" className="u-link inline-flex min-h-11 items-center">
                  Get in touch
                </TransitionLink>
              )}
            </div>
          </div>
        </div>

        <figure className="relative order-2 col-span-1 aspect-[4/5] w-full overflow-hidden bg-surface md:order-none md:col-start-2 md:row-start-1">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 360px, (min-width: 768px) 300px, 46vw"
            className="object-cover object-[50%_35%]"
          />
        </figure>

        <dl className="order-3 col-span-1 flex flex-col justify-end gap-4 text-sm md:hidden">
          {facts.map((f) => (
            <div key={f.term}>
              <dt className="text-muted">{f.term}</dt>
              <dd className="mt-0.5">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
