import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { SectionRail } from "@/components/layout/SectionRail";
import { DepthScene } from "@/components/motion/DepthScene";
import { PortraitStage } from "@/components/motion/PortraitStage";
import { ButtonLink } from "@/components/ui/Button";
import { portraitCutout as portrait } from "@/data/about";
import { cvLink, cvReady, displayName, getSite } from "@/data/site";
import { getStats } from "@/data/skills";
import type { Locale } from "@/i18n/routing";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const z = (depth: number, extra?: CSSProperties) => ({ "--z": depth, ...extra }) as CSSProperties;

/**
 * Home hero, an immersive 3D stage.
 * Left: status, my name (two lines, the second in a sand→gold gradient),
 * one sentence, two actions and two quick facts.
 * Right: my photo (background removed) on a disc with a slowly turning
 * ring; the scene drifts with the pointer (DepthScene). On hover the stage
 * tilts toward the pointer, a light follows it across the disc, the rings
 * open out and the photo lifts (PortraitStage). On scroll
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

        {/* 3D scene */}
        <div className="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-7">
          <div
            className="intro-scene preserve-3d relative mx-auto aspect-[4/4.4] w-[86%] max-w-[560px] md:w-full"
            style={{ ...d(200), transform: "rotateX(calc(var(--sp, 0) * 14deg)) translateY(calc(var(--sp, 0) * 60px)) scale(calc(1 - var(--sp, 0) * 0.12))" }}
          >
            <PortraitStage className="absolute inset-0">
            {/* Disc, a light that follows the pointer, and two rings that open out on hover */}
            <div className="depth absolute inset-x-[6%] top-[6%] aspect-square" style={z(0.25)}>
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,var(--disc),var(--disc-2)_55%,color-mix(in_oklab,var(--disc-2)_55%,var(--bg))_100%)] shadow-[0_40px_120px_-30px_var(--glow)] transition-[scale,filter,box-shadow] duration-500 ease-out group-hover/portrait:brightness-125 group-hover/portrait:shadow-[0_40px_140px_-20px_var(--glow)] motion-safe:group-hover/portrait:scale-[1.03]" />
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_var(--px,50%)_var(--py,40%),rgb(255_140_120/0.28),transparent_45%)] opacity-0 mix-blend-screen transition-opacity duration-300 group-hover/portrait:opacity-100" />
              <div className="absolute -inset-[5%] transition-[scale,opacity] duration-700 ease-out motion-safe:group-hover/portrait:scale-[1.05]">
                <div className="size-full rounded-full border border-dashed border-accent/60 motion-safe:animate-[spin-slow_40s_linear_infinite]" />
              </div>
              <div className="absolute -inset-[11%] rounded-full border border-line transition-[scale,border-color] duration-700 ease-out group-hover/portrait:border-accent/40 motion-safe:group-hover/portrait:scale-[1.07]" />
            </div>

            {/* Me: lifts toward you on hover */}
            <div className="depth absolute inset-0" style={z(0.5)}>
              <div className="absolute inset-0 origin-bottom transition-[translate,scale,filter] duration-500 ease-out group-hover/portrait:drop-shadow-[0_24px_40px_var(--glow)] motion-safe:group-hover/portrait:-translate-y-2 motion-safe:group-hover/portrait:scale-[1.035]">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_62%,transparent_96%)]"
              />
              </div>
            </div>
            </PortraitStage>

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
