"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { portraitCutout as portrait } from "@/content/about";
import { displayName } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { HeroLight } from "@/features/home/hero-light";
import { INTRO_CLASS } from "@/features/home/hero-intro";
import s from "@/features/home/hero.module.css";

/**
 * Whether the full intro is still owed to this page load: decided once,
 * from the pre-paint class, by the first hero to mount (the hero can mount
 * again while hydrating, after the class is gone). Spent once a full intro
 * has mostly played; later visits from inside the site get the short one.
 */
let fullIntroOwed: boolean | null = null;

/** Resolves when the fonts are ready and the photo is decoded, or after INTRO.waitMax */
function ready(img: HTMLImageElement | undefined) {
  const decoded = img ? (img.complete && img.naturalWidth ? Promise.resolve() : img.decode().catch(() => {})) : Promise.resolve();
  return Promise.race([Promise.all([document.fonts.ready, decoded]), new Promise((r) => setTimeout(r, INTRO.waitMax * 1000))]);
}

/**
 * Home hero, "Spotlight".
 *
 * Intro (one GSAP timeline, ~2.8s, tokens in lib/motion.ts → INTRO): a
 * short hold on the dark; my name rises word by word from a mask, blur to
 * sharp; the red light swells behind the photo as it rises; the label's
 * letter-spacing settles; the line and the buttons fade up. The navbar is
 * never part of it. It starts only once the fonts and the photo are ready
 * (900ms at most) and always from the top of the page. Scrolling during it
 * plays it 3× faster rather than jumping. Back on Home from inside the
 * site, the same order plays in 1.2s. Khmer: the name moves by line, never
 * by character. Reduced motion: no intro, the final state fades in (200ms).
 * The light is a WebGL shader (<HeroLight>, lazy) over its CSS fallback.
 *
 * Scroll (pinned, scrubbed): the title, line and buttons fade first; the
 * name parts to the sides and is gone before the photo, growing from its
 * base (which stays on the bottom edge of the screen), fills the light;
 * then photo and light fade to black, and
 * only then does the work section slide up over the hero like a sheet (it
 * overlaps the end of the pin), the hero behind stepping back to 0.95 and
 * darkening. Nothing ever passes over the face.
 *
 * The intro and the scroll moment never move the same element: the intro
 * animates inner wrappers (words, photo, light, buttons), the scroll
 * moment their parents.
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
  const light = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const html = document.documentElement;
      const q = gsap.utils.selector(el);
      const box = q("[data-photo-box]")[0] as HTMLElement;
      const img = q("[data-photo-in] img")[0] as HTMLImageElement | undefined;
      // A full load of Home (the pre-paint class is there) plays the whole
      // intro; arriving from another page plays the short one.
      fullIntroOwed ??= html.classList.contains(INTRO_CLASS);
      const fullLoad = fullIntroOwed;
      const reveal = () => html.classList.remove(INTRO_CLASS);
      // The intro's parts. Never the navbar: that lives in the layout and
      // only its own show/hide-on-scroll moves it.
      const parts = () => q("[data-anim]");
      /** The final state, always: no animation leaves anything hidden */
      const settle = () => {
        reveal();
        gsap.set(parts(), { clearProps: "opacity,transform,filter,letterSpacing" });
      };
      const mm = gsap.matchMedia();


      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Intro ─────────────────────────────────────────────
        // On a full load the safety timeout may already have shown
        // everything: no intro over it. (Arriving from another page always
        // plays the short intro.)
        if (fullLoad && html.dataset.heroIntro === "skip") {
          settle();
        } else {
          const words = q("[data-word]");
          const label = q("[data-label]")[0] as HTMLElement;
          const tagline = q("[data-tagline]")[0] as HTMLElement;
          // The opening frame, set before paint (this runs as a layout effect)
          gsap.set(parts(), { opacity: 0 });

          let split: { lines: Element[]; revert: () => void } | null = null;
          let safety = 0;
          let intro: gsap.core.Timeline | null = null;
          let cancelled = false;
          let pace = 1;
          // Scrolling during the intro: no jump, it just finishes 3× faster
          const hurry = () => intro?.isActive() && intro.timeScale(pace * INTRO.hurry);
          const events = ["wheel", "touchmove", "keydown"] as const;

          // Runs after an await, so outside GSAP's context: cleaned up by hand below
          const start = async () => {
            const splitter = locale === "km" ? null : import("@/lib/gsap-split").then((m) => m.SplitText).catch(() => null);
            await ready(img);
            const SplitText = await splitter;
            if (cancelled) return;

            // Tagline by line (English; Khmer moves as one block)
            if (SplitText) split = SplitText.create(tagline, { type: "lines" }) as unknown as typeof split;
            const lines = split?.lines.length ? split.lines : [tagline];
            // Khmer name: by line, so the words move together when they share one
            const sameLine = words.length > 1 && Math.abs(words[0].getBoundingClientRect().top - words[1].getBoundingClientRect().top) < 2;
            const nameStagger = locale === "km" && sameLine ? 0 : INTRO.name.stagger;
            // Khmer keeps its letter-spacing at 0 (spacing breaks its joined letters)
            const tracking = getComputedStyle(label).letterSpacing;
            const fromTracking = locale === "km" ? tracking : INTRO.label.tracking;

            intro = gsap.timeline({
              defaults: { ease: INTRO.ease },
              onComplete: () => {
                fullIntroOwed = false;
                events.forEach((e) => window.removeEventListener(e, hurry));
                split?.revert();
                split = null;
                settle();
              },
            });
            intro
              .fromTo(words, { yPercent: INTRO.name.yPercent, opacity: 0, filter: `blur(${INTRO.name.blur}px)` }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: INTRO.name.duration, stagger: nameStagger, clearProps: "filter" }, INTRO.name.at)
              .fromTo(q("[data-glow]"), { opacity: 0 }, { opacity: 1, duration: INTRO.glow.duration, ease: INTRO.glow.ease }, INTRO.glow.at)
              .fromTo(q("[data-photo-in]"), { y: INTRO.photo.y, scale: INTRO.photo.scale, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: INTRO.photo.duration }, INTRO.photo.at)
              .fromTo(label, { opacity: 0, letterSpacing: fromTracking }, { opacity: 1, letterSpacing: tracking, duration: INTRO.label.duration }, INTRO.label.at)
              .fromTo(lines, { y: INTRO.tagline.y, opacity: 0 }, { y: 0, opacity: 1, duration: INTRO.tagline.duration, stagger: INTRO.tagline.stagger }, INTRO.tagline.at);
            if (split) intro.set(tagline, { opacity: 1 }, INTRO.tagline.at);
            intro.fromTo(q("[data-button]"), { y: INTRO.buttons.y, opacity: 0 }, { y: 0, opacity: 1, duration: INTRO.buttons.duration, stagger: INTRO.buttons.stagger }, INTRO.buttons.at);
            // From another page: same order, about 1.2s
            if (!fullLoad) intro.timeScale((pace = intro.duration() / INTRO.short));

            reveal();
            events.forEach((e) => window.addEventListener(e, hurry, { passive: true }));
          };
          // Safety: never stay hidden if something above fails
          start().catch(settle);
          // Safety net: one second after the intro should have ended (the
          // wait for fonts and photo, then the full or the short version),
          // anything still invisible at the top of the page gets its final
          // state. Further down, the scroll moment fades things on purpose.
          const expected = INTRO.waitMax + (fullLoad ? 2.9 : INTRO.short);
          safety = window.setTimeout(() => {
            if (intro?.isActive() || window.scrollY > 10) return;
            if (parts().some((p) => parseFloat(getComputedStyle(p).opacity) < 0.99)) {
              intro?.progress(1).kill();
              split?.revert();
              settle();
            }
          }, (expected + 1) * 1000);

          return () => {
            cancelled = true;
            window.clearTimeout(safety);
            if (intro && intro.progress() > 0.5) fullIntroOwed = false;
            events.forEach((e) => window.removeEventListener(e, hurry));
            intro?.kill();
            split?.revert();
            // Leaving: nothing the intro set stays behind (it ran outside
            // GSAP's context, so the revert below can't undo it)
            settle();
          };
        }
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ── Scroll moment ─────────────────────────────────────
        // The visible photo is a bottom-centered square inside its box. It
        // grows from its base, and the base stays on the bottom edge of the
        // screen: the cut at the chest is never seen floating mid-screen.
        const size = () => Math.min(box.offsetWidth, box.offsetHeight, 560);
        const grow = () => Math.min(1.25, (el.clientHeight * 0.78) / size());
        const toFloor = () => el.clientHeight - (box.offsetTop + box.offsetHeight);
        // Phones: the name sits on two lines, each nearly full width, so it
        // parts only a little and fades before it can touch the screen edge.
        const narrow = () => window.innerWidth < 768;
        const part = () => (narrow() ? 14 : 70);
        const push = () => (narrow() ? 0 : window.innerWidth * 0.12);

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top top", end: "+=100%", pin: true, scrub: true, invalidateOnRefresh: true },
          })
          .to(q("[data-meta]"), { opacity: 0, y: -24, ease: "exit", duration: 0.18 }, 0)
          .to(q("[data-split=l]"), { xPercent: () => -part(), x: () => -push(), opacity: 0, ease: "exit", duration: 0.3 }, 0)
          .to(q("[data-split=r]"), { xPercent: part, x: push, opacity: 0, ease: "exit", duration: 0.3 }, 0)
          .to(box, { y: toFloor, scale: grow, transformOrigin: "50% 100%", ease: "inOut", duration: 0.5 }, 0.1)
          // Gone before the work sheet's edge (rising from below) reaches the face
          .to(q("[data-photo]"), { opacity: 0, scale: 0.96, ease: "exit", duration: 0.16 }, 0.4)
          // The light is brightest at the start and fades as the photo zooms
          .to(q("[data-light]"), { opacity: 0, scale: 1.25, ease: "exit", duration: 0.4 }, 0.34)
          .to({}, { duration: 0.14 }, 0.86);

        // ── Handover ─────────────────────────────────────────
        // The work section slides up over the pinned hero like a sheet; the
        // hero behind it steps back (0.95) and darkens. Scrubbed.
        const work = document.getElementById("work");
        if (work) {
          gsap
            .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: work, start: "top bottom", end: "top top", scrub: true } })
            .fromTo(q("[data-stage]"), { scale: 1 }, { scale: 0.95 }, 0)
            .fromTo(q("[data-dim]"), { opacity: 0 }, { opacity: 0.55 }, 0);
        }
      });

      // Reduced motion: no intro; the final state fades in
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(parts(), { opacity: 0 });
        reveal();
        gsap.to(parts(), { opacity: 1, duration: INTRO.reducedFade, ease: "none", clearProps: "opacity" });
      });

      return () => {
        mm.revert();
      };
    },
    { scope: root },
  );

  // Each word rises inside its own mask (clipped top and bottom only; the
  // padding keeps Khmer marks and the blur inside it, the margin undoes it)
  const word = (w: string, side: "l" | "r") => (
    <span data-split={side} className="-my-[0.2em] inline-block overflow-y-clip py-[0.2em] whitespace-nowrap">
      <span data-anim data-word className="inline-block">
        {w}
      </span>
    </span>
  );

  return (
    <section ref={root} data-hero aria-labelledby="hero-title" className={cn(s.stage, "relative isolate h-svh min-h-[620px] overflow-hidden")}>
      {/* Darkens the hero as the work section slides over it */}
      <div data-dim aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
      <div data-stage className="flex h-full flex-col items-center px-(--page-x) pt-[calc(var(--nav-h)+clamp(0.75rem,5svh,3.5rem))] text-center">
        <p data-meta className="text-label text-muted">
          <span data-anim data-label className="inline-block">
            {t("role")}
          </span>
        </p>

        <h1
          id="hero-title"
          aria-label={`${first} ${last}`}
          lang={locale}
          className="relative z-10 mt-4 font-display text-[clamp(3rem,min(7.4vw,12.5svh),7.75rem)] leading-[0.95] font-bold tracking-[-0.045em] text-fg [&:lang(km)]:text-[clamp(2.5rem,min(7vw,11svh),7rem)] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal"
        >
          <span data-name aria-hidden className="flex flex-col items-center md:flex-row md:gap-[0.25em]">
            {word(first, "l")}
            {word(last, "r")}
          </span>
        </h1>

        <div data-meta className="mt-5 flex flex-col items-center">
          <p data-anim data-tagline className={cn("text-lead max-w-[34ch] text-muted", locale === "km" && "text-balance")}>
            {t("sentence")}
          </p>
          {/* Each button in its own wrapper: the intro moves the wrapper, the
              button keeps its own hover and press */}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <span data-anim data-button className="inline-flex">
              <ButtonLink href="/work" icon={<ArrowRight />}>
                {t("seeWork")}
              </ButtonLink>
            </span>
            <span data-anim data-button className="inline-flex">
              <ButtonLink href="/contact" variant="secondary">
                {t("getInTouch")}
              </ButtonLink>
            </span>
          </div>
        </div>

        {/* The photo takes the height that's left, 48px below the buttons */}
        <div data-photo-box className="relative mt-12 min-h-[180px] w-full flex-1">
          <div className="absolute bottom-0 left-1/2 aspect-square h-full max-h-[560px] max-w-full -translate-x-1/2">
            {/* Intro fades the glow wrapper; the scroll moment the light */}
            <div data-anim data-glow aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div ref={light} data-light className={cn(s.light, "absolute -inset-[70%]")} />
            </div>
            <HeroLight host={light} />
            <div data-photo className="absolute inset-0">
              <div data-anim data-photo-in className="absolute inset-0">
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
            {/* The photo itself is never tinted: its lower edge fades into the
                page colour (light and photo together), not into the red. */}
            <div aria-hidden className={cn(s.floor, "pointer-events-none absolute inset-x-[-70%] top-[55%] -bottom-[70%]")} />
          </div>
        </div>
      </div>
    </section>
  );
}
