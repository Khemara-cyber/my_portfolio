import type { CSSProperties } from "react";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionRail } from "@/components/layout/SectionRail";
import { DepthScene } from "@/components/motion/DepthScene";
import { HeroCard } from "@/components/sections/home/HeroCard";
import { ButtonLink } from "@/components/ui/Button";
import { cvLink, cvReady, displayName, getSite } from "@/data/site";
import { getStats } from "@/data/skills";
import type { Locale } from "@/i18n/routing";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Home hero, an immersive 3D stage.
 * Left: status, my name (two lines, the second in a sand→gold gradient),
 * one sentence, two actions and two quick facts.
 * Right: a student-style card on a lanyard (HeroCard): drag to swing it,
 * click to flip it. On scroll
 * the scene tips back and sinks away, as if diving into the page.
 * Below 1024px the scene sits under the text.
 */
export function Hero() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const tc = useTranslations("common");
  const cv = cvLink(locale);
  const site = getSite(locale);
  const name = displayName(locale).full;
  const [first, ...rest] = name.split(" ");
  const [projects, , team] = getStats(locale);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <SectionRail />

      {/* Backdrop: gold and sand light, and a perspective floor */}
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="glow absolute top-[12%] right-[-8%] aspect-square w-[min(880px,120vw)] lg:right-[2%]" />
        <div className="absolute -top-[30%] -left-[20%] aspect-square w-[70vw] rounded-full bg-[radial-gradient(closest-side,var(--glow-sand),transparent)]" />
        <div className="floor-grid absolute inset-x-[-50%] bottom-[-35%] h-[70%]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <DepthScene className="shell grid-12 relative min-h-svh items-center gap-y-12 pt-[calc(var(--nav-h)+40px)] pb-20 lg:pb-16">
        {/* Text */}
        <div className="col-span-4 md:col-span-8 lg:col-span-6">
          <p className="intro-up glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-ui text-fg" style={d(100)}>
            <span aria-hidden className="pulse-dot size-2 rounded-full bg-accent" />
            {t("status")}
          </p>

          <p className="text-label intro-up mt-7 text-muted" style={d(160)}>
            {t("role")} · {site.location.city}
          </p>
          <h1 id="hero-title" className="mt-4">
            <span className="text-hero intro-up block lg:text-[min(6.4vw,7.25rem)]" style={d(220)}>
              {first}
            </span>
            <span className="text-hero text-gradient intro-up block pb-[0.08em] max-sm:text-[min(12.6vw,3.5rem)] lg:text-[min(6.4vw,7.25rem)]" style={d(300)}>
              {rest.join(" ")}
            </span>
          </h1>

          <p className="text-lead intro-up mt-7 max-w-[36ch] text-fg/85" style={d(420)}>
            {t("sentence")}
          </p>

          <div className="intro-up mt-9 flex flex-wrap gap-3" style={d(500)}>
            <ButtonLink href="#work" icon={<ArrowDown />}>
              {t("seeWork")}
            </ButtonLink>
            {cvReady && (
              <ButtonLink href={cv.href} download={cv.download} newTab variant="ghost" icon={<Download />} srHint={tc("resumeHint")}>
                {tc("resume")}
              </ButtonLink>
            )}
          </div>

          <dl className="intro-up mt-12 grid max-w-[360px] grid-cols-2 gap-4 border-t border-line pt-6" style={d(580)}>
            {[
              [t("factProjectsLabel"), `0${projects.value}`],
              [t("factTeamLabel"), `0${team.value}`],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-micro text-muted">{label}</dt>
                <dd lang="en" className="font-display text-2xl font-semibold tracking-[-0.04em] md:text-3xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Lanyard card */}
        <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-7">
          <div
            className="intro-scene relative pt-28 lg:pt-4"
            style={{ ...d(200), transform: "rotateX(calc(var(--sp, 0) * 14deg)) translateY(calc(var(--sp, 0) * 60px)) scale(calc(1 - var(--sp, 0) * 0.12))" }}
          >
            <HeroCard />
          </div>
        </div>

        {/* Scroll hint */}
        <a
          href="#glance"
          className="intro-fade text-label absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-muted transition-colors hover:text-fg lg:flex"
          style={d(1300)}
        >
          {t("scrollHint")}
          <ArrowRight aria-hidden className="size-3.5 rotate-90" />
        </a>
      </DepthScene>
    </section>
  );
}
