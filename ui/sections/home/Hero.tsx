"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { portraitCutout as portrait } from "@/data/about";
import { displayName } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/ui/primitives/Button";
import s from "./hero.module.css";

/** Latin names animate letter by letter; Khmer by word (its letters combine). */
const pieces = (word: string, locale: Locale) => (locale === "km" ? [word] : Array.from(word));

/**
 * Home hero, "Spotlight".
 *
 * Intro (~1.9s): my name fills the screen and resolves letter by letter,
 * blur to sharp; it then settles into place while a dark-red stage light
 * swells behind it and my photo rises out of the dark; the title, line and
 * buttons arrive last.
 *
 * Scroll (pinned, scrubbed): the title, line and buttons fade first; the
 * name parts to the sides and is gone before the photo, growing, moves up
 * into the center of the light; then photo and light fade to black just as
 * the next section rises in under them (it overlaps the end of the pin). Nothing passes over the face at any point.
 *
 * Layout: a column. Text on top, then the photo in whatever height is
 * left, always at least 48px below the buttons and never cropped
 * (object-contain). Reduced motion: that layout, still.
 */
export function Hero() {
  const locale = useLocale() as Locale;
  const t = useTranslations("hero");
  const [first, ...rest] = displayName(locale).full.split(" ");
  const last = rest.join(" ");
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const one = (sel: string) => q(sel)[0] as HTMLElement;
      const name = one("[data-name]");
      const box = one("[data-photo-box]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Intro ─────────────────────────────────────────────
        // Name: scaled up to fill the screen's width, centered on it
        const nr = name.getBoundingClientRect();
        const sr = el.getBoundingClientRect();
        const big = Math.min((window.innerWidth * 0.9) / nr.width, (el.clientHeight * 0.5) / nr.height, 2.4);
        const toCenter = el.clientHeight / 2 - (nr.top - sr.top + nr.height / 2);

        gsap.set(name, { scale: big, y: toCenter });
        gsap.set(q("[data-letter]"), { opacity: 0, yPercent: 18, filter: "blur(16px)" });
        gsap.set(q("[data-light]"), { opacity: 0, scale: 0.55 });
        gsap.set(q("[data-photo]"), { opacity: 0, y: 140, filter: "brightness(0.25)" });
        gsap.set(q("[data-fade]"), { opacity: 0, y: 16 });
        el.classList.remove(s.pending);

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to(q("[data-letter]"), { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 0.75, stagger: 0.035 }, 0.05)
          .to(name, { scale: 1, y: 0, duration: 0.8, ease: "power3.inOut" }, 0.72)
          .to(q("[data-light]"), { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 0.75)
          .to(q("[data-photo]"), { opacity: 1, y: 0, filter: "brightness(1)", duration: 0.8, clearProps: "filter" }, 1.1)
          .to(q("[data-fade]"), { opacity: 1, y: 0, duration: 0.6, stagger: 0.06 }, 1.25);

        // ── Scroll moment ─────────────────────────────────────
        // Where the visible photo is (bottom-centered square inside its box)
        const photo = () => {
          const size = Math.min(box.offsetWidth, box.offsetHeight, 560);
          return { size, centerY: box.offsetTop + box.offsetHeight - size / 2 };
        };
        const grow = () => Math.min(1.6, (el.clientHeight * 0.78) / photo().size);

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "+=150%", pin: true, scrub: true, invalidateOnRefresh: true },
          })
          .to(q("[data-meta]"), { opacity: 0, y: -32, ease: "power1.in", duration: 0.18 }, 0)
          .to(q("[data-split=l]"), { xPercent: -70, x: () => -window.innerWidth * 0.12, opacity: 0, ease: "power2.in", duration: 0.3 }, 0)
          .to(q("[data-split=r]"), { xPercent: 70, x: () => window.innerWidth * 0.12, opacity: 0, ease: "power2.in", duration: 0.3 }, 0)
          .to(box, { y: () => el.clientHeight / 2 - photo().centerY, scale: grow, ease: "power2.inOut", duration: 0.5 }, 0.1)
          .to(q("[data-photo]"), { opacity: 0, scale: 0.96, ease: "power1.in", duration: 0.2 }, 0.62)
          .to(q("[data-light]"), { opacity: 0, scale: 1.25, ease: "power1.in", duration: 0.24 }, 0.62)
          .to({}, { duration: 0.14 }, 0.86);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => el.classList.remove(s.pending));
      return () => mm.revert();
    },
    { scope: root },
  );

  const word = (w: string, side: "l" | "r") => (
    <span data-split={side} className="inline-block whitespace-nowrap">
      {pieces(w, locale).map((p, i) => (
        <span key={i} data-anim data-letter className="inline-block will-change-transform">
          {p}
        </span>
      ))}
    </span>
  );

  return (
    <section ref={root} data-hero aria-labelledby="hero-title" className={cn(s.pending, "relative isolate h-svh min-h-[620px] overflow-hidden")}>
      <div className="flex h-full flex-col items-center px-(--page-x) pt-[calc(var(--nav-h)+clamp(0.75rem,5svh,3.5rem))] text-center">
        <p data-meta className="text-label text-muted">
          <span data-anim data-fade className="inline-block">
            {t("role")}
          </span>
        </p>

        <h1
          id="hero-title"
          aria-label={`${first} ${last}`}
          lang={locale}
          className="relative z-10 mt-4 font-display text-[clamp(3rem,min(7.4vw,12.5svh),7.75rem)] leading-[0.95] font-bold tracking-[-0.045em] text-fg [&:lang(km)]:text-[clamp(2.5rem,min(7vw,11svh),7rem)] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal"
        >
          <span data-name aria-hidden className="flex flex-col items-center will-change-transform md:flex-row md:gap-[0.25em]">
            {word(first, "l")}
            {word(last, "r")}
          </span>
        </h1>

        <div data-meta className="mt-5 flex flex-col items-center">
          <p data-anim data-fade className="text-lead max-w-[34ch] text-muted">
            {t("sentence")}
          </p>
          <div data-anim data-fade className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/work" icon={<ArrowRight />}>
              {t("seeWork")}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              {t("getInTouch")}
            </ButtonLink>
          </div>
        </div>

        {/* The photo takes the height that's left, 48px below the buttons */}
        <div data-photo-box className="relative mt-12 min-h-[180px] w-full flex-1 will-change-transform">
          <div className="absolute bottom-0 left-1/2 aspect-square h-full max-h-[560px] max-w-full -translate-x-1/2">
            <div data-anim data-light aria-hidden className={cn(s.light, "pointer-events-none absolute -inset-[70%] -z-10")} />
            <div data-anim data-photo className={cn(s.fade, "absolute inset-0")}>
              <Image
                src={portrait.src}
                alt={t("portrait")}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 768px) 560px, 92vw"
                className="object-contain object-bottom"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
