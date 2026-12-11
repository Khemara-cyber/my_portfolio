import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { ButtonLink } from "@/components/ui/Button";
import { portrait } from "@/data/about";
import { useLocale, useTranslations } from "next-intl";
import { cvLink, cvReady, site } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Home hero: text 7/12, photo 5/12 on desktop; photo first on phones.
 * The intro is pure CSS ("Hero intro" in globals.css), done by 1.2s:
 *   0–700ms     photo opens from the bottom (clip-path) and settles (scale 1.04 → 1, from the top edge)
 *   150–830ms   the name rises line by line (80ms apart)
 *   450–970ms   label, sentence and buttons fade up (60ms apart)
 *   scroll      the whole frame drifts down 6% as the hero leaves (GSAP), so the crop never changes
 * Fits the first screen at 1280×720 and 1440×900.
 */
export function Hero() {
  const [first, ...rest] = site.name.full.split(" ");
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);

  return (
    <section aria-labelledby="hero-title" className="shell pt-[calc(var(--nav-h)+32px)] pb-16 lg:pt-[calc(var(--nav-h)+48px)]">
      <div className="grid-12 items-center gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <p className="text-label intro-up text-muted" style={d(450)}>
            {t("hero.role")}
          </p>
          <h1 id="hero-title" lang="en" aria-label={site.name.full} className="text-hero mt-6">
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
            {t("hero.sentence")}
          </p>
          <div className="intro-up mt-8 flex flex-wrap gap-4" style={d(570)}>
            <ButtonLink href="#work" icon={<ArrowDown />}>
              {t("hero.seeWork")}
            </ButtonLink>
            {cvReady && (
              <ButtonLink href={cv.href} download={cv.download} newTab variant="outline" icon={<Download />} srHint={t("common.resumeHint")}>
                {t("common.resume")}
              </ButtonLink>
            )}
          </div>
        </div>

        <HeroParallax className="order-first col-span-4 md:col-span-6 lg:order-none lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-[400px]">
          <figure
            data-hero-photo
            data-parallax
            className="hero-photo relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-xs bg-surface will-change-transform md:max-w-[320px] lg:max-w-[400px]"
          >
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 400px, (min-width: 768px) 320px, min(360px, 92vw)"
              className="hero-photo-img object-cover object-[center_20%]"
            />
          </figure>
        </HeroParallax>
      </div>
    </section>
  );
}
