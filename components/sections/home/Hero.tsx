import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { portrait } from "@/data/about";
import { cvLinkProps, cvReady, site } from "@/data/site";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Home hero: text 7/12, photo 5/12 on desktop; photo first on phones.
 * The intro is pure CSS ("Hero intro" in globals.css), done by 1.2s:
 *   0–700ms     photo opens from the bottom (clip-path) and settles (scale)
 *   150–830ms   the name rises line by line (80ms apart)
 *   450–970ms   label, sentence and buttons fade up (60ms apart)
 * Fits the first screen at 1280×720 and 1440×900.
 */
export function Hero() {
  const [first, ...rest] = site.name.full.split(" ");

  return (
    <section aria-labelledby="hero-title" className="shell pt-[calc(var(--nav-h)+32px)] pb-16 lg:pt-[calc(var(--nav-h)+48px)]">
      <div className="grid-12 items-center gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <p className="text-label intro-up text-muted" style={d(450)}>
            {site.role}
          </p>
          <h1 id="hero-title" aria-label={site.name.full} className="text-hero mt-6">
            <span aria-hidden className="intro-mask">
              <span className="intro-line block" style={d(150)}>
                {first}
              </span>
            </span>
            <span aria-hidden className="intro-mask">
              <span className="intro-line block" style={d(230)}>
                {rest.join(" ")}
              </span>
            </span>
          </h1>
          <p className="text-lead intro-up mt-8 max-w-[40ch] text-muted" style={d(510)}>
            {site.heroSentence}
          </p>
          <div className="intro-up mt-8 flex flex-wrap gap-4" style={d(570)}>
            <ButtonLink href="#work" icon={<ArrowDown />}>
              See my work
            </ButtonLink>
            {cvReady && (
              <ButtonLink href={cvLinkProps.href} download={cvLinkProps.download} newTab variant="outline" icon={<Download />} srHint="(PDF)">
                Résumé
              </ButtonLink>
            )}
          </div>
        </div>

        <div className="order-first col-span-4 md:col-span-6 lg:order-none lg:col-span-5 lg:justify-self-end">
          <figure
            data-hero-photo
            className="hero-photo relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-xs bg-surface lg:h-[min(550px,calc(100svh-var(--nav-h)-96px))] lg:w-auto"
          >
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 440px, (min-width: 768px) 60vw, 92vw"
              className="hero-photo-img object-cover object-top"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
