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
 *   0–700ms     photo opens from the bottom (clip-path) and settles (scale)
 *   150–830ms   the name rises line by line (80ms apart)
 *   450–970ms   label, sentence and buttons fade up (60ms apart)
 *   scroll      the image layer drifts down 10% as the hero leaves (GSAP)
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

        <HeroParallax className="order-first col-span-4 md:col-span-6 lg:order-none lg:col-span-5 lg:justify-self-end">
          <figure
            data-hero-photo
            className="hero-photo relative aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-xs bg-surface lg:h-[min(550px,calc(100svh-var(--nav-h)-96px))] lg:w-auto"
          >
            {/* Taller than the frame by 12% at the top, so the drift never shows an edge */}
            <div data-parallax className="absolute inset-x-0 -top-[12%] bottom-0 will-change-transform">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 440px, (min-width: 768px) 60vw, 92vw"
                className="hero-photo-img object-cover object-top"
              />
            </div>
          </figure>
        </HeroParallax>
      </div>
    </section>
  );
}
