import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { SectionRail } from "@/components/layout/SectionRail";
import { PortraitHover } from "@/components/motion/PortraitHover";
import { HeroParallax } from "@/components/motion/HeroParallax";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { portraitCutout as portrait } from "@/data/about";
import { useLocale, useTranslations } from "next-intl";
import { cvLink, cvReady, displayName } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Sizes, as CSS variables on the section:
 *   --name  the display name: 10vw (max 9rem), never wider than the column
 *   --L     one line of the name
 *   --ov    how much of the second line the photo covers (in lines)
 *   --ph    photo height on desktop: what's left of the screen after the nav
 *           and the name (2 lines, minus the part the photo covers); the
 *           photo stands on the bottom edge of the first screen
 */
const ph = "clamp(340px, calc(100svh - var(--nav-h) - 24px - (2 - var(--ov)) * var(--L)), 540px)";
const sizes: Record<Locale, CSSProperties> = {
  en: {
    "--name": "min(clamp(3.5rem, 10vw, 9rem), calc((100vw - 2 * var(--page-x)) * 0.135))",
    "--L": "calc(var(--name) * 0.88)",
    "--ov": "0.85",
    "--ph": ph,
  } as CSSProperties,
  // Khmer: smaller, with room above and below the line for vowel marks and subscripts
  km: {
    "--name": "min(clamp(2.75rem, 8vw, 7rem), calc((100vw - 2 * var(--page-x)) * 0.17))",
    "--L": "calc(var(--name) * 1.3)",
    "--ov": "0.3", // the Khmer name is narrower: cover less of it
    "--ph": ph,
  } as CSSProperties,
};

/**
 * Home hero. Desktop (≥1280px): the name in huge uppercase, centred, with
 * my photo in front of its second line and a soft purple glow behind;
 * role, sentence and buttons bottom-left, social buttons bottom-right,
 * section rail on the left edge. Below 1280px everything stacks, no overlap.
 *
 * Intro (CSS, globals.css), done by ~1s: the name rises line by line
 * (150 / 230ms), the photo opens and settles (0–700ms), the rest fades up
 * (450–570ms). On scroll the photo frame drifts down 6% (GSAP).
 */
export function Hero() {
  const locale = useLocale() as Locale;
  const name = displayName(locale).full;
  const [first, ...rest] = name.split(" ");
  const t = useTranslations();
  const cv = cvLink(locale);

  return (
    <section id="top" aria-labelledby="hero-title" style={sizes[locale]} className="relative overflow-hidden">
      <SectionRail />
      {/* Glow behind the photo (the only gradient on the page) */}
      <div aria-hidden className="glow absolute top-[22%] left-1/2 aspect-square w-[min(820px,130vw)] -translate-x-1/2 xl:top-[20%]" />
      {/* Light that follows the cursor over the portrait (PortraitHover) */}
      <div aria-hidden className="hero-spot pointer-events-none absolute inset-0" />

      <div className="shell relative flex flex-col items-center pt-[calc(var(--nav-h)+24px)] pb-16 xl:h-svh xl:max-h-[1000px] xl:min-h-[680px] xl:pb-10">
        <h1
          id="hero-title"
          lang={locale}
          aria-label={name}
          style={{ fontSize: "var(--name)", lineHeight: locale === "km" ? 1.3 : 0.88, translate: "var(--name-x, 0px) var(--name-y, 0px)" }}
          className="text-hero relative z-0 text-center"
        >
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

        {/* Photo (background removed): in front of the name's second line on desktop, below it on smaller screens */}
        <HeroParallax className="relative z-10 mt-4 w-full max-w-[400px] xl:-mt-[calc(var(--L)*var(--ov))] xl:-mb-10 xl:w-auto xl:max-w-none">
          <figure
            data-hero-photo
            data-parallax
            className="hero-photo relative aspect-square w-full will-change-transform [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,black_78%,transparent),linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] xl:h-(--ph) xl:w-auto"
          >
            <PortraitHover>
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1280px) 620px, 400px"
                className="hero-photo-img object-contain object-bottom"
              />
            </PortraitHover>
          </figure>
        </HeroParallax>

        {/* Role, sentence, buttons */}
        <div className="relative z-10 mt-10 flex max-w-[44ch] flex-col items-center text-center xl:absolute xl:bottom-10 xl:left-(--page-x) xl:mt-0 xl:w-[calc(50%-var(--ph)*0.5-1.5rem)] xl:max-w-[400px] xl:items-start xl:text-left">
          <p className="text-label intro-up text-muted" style={d(450)}>
            {t("hero.role")}
          </p>
          <p className="text-lead intro-up mt-4 text-fg/90" style={d(510)}>
            {t("hero.sentence")}
          </p>
          <div className="intro-up mt-8 flex flex-wrap justify-center gap-3 xl:justify-start" style={d(570)}>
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

        {/* Socials, bottom-right (desktop) */}
        <div className="intro-fade absolute right-(--page-x) bottom-10 z-10 hidden xl:block" style={d(600)}>
          <SocialIcons round />
        </div>
      </div>
    </section>
  );
}
