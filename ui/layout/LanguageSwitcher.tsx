"use client";

import { startTransition, useEffect, useRef, useSyncExternalStore } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import { cn } from "@/lib/utils";

/** One half of the pill (and the thumb's travel), in px */
const HALF = 40;
/** Duration-based spring: predictable, and it picks up speed mid-flight if re-targeted */
const SLIDE = { type: "spring", duration: 0.25, bounce: 0.15 } as const;
/** The page changes this long after the last click (lets the slide finish first) */
const SETTLE = 250;
/** Passed to the navigation so the page crossfade and morphs sit this one out */
export const LANG_SWITCH = "lang-switch";
/** Which toggle was used, so focus can return to it after the page re-renders */
export const FOCUS_KEY = "lang-focus";

/*
 * Shared by every toggle and kept outside React, because a switch re-mounts
 * the toggles: a click made while the new page is drawing must not be lost.
 */
/**
 * The language the toggle was last set to, until the page is in it. A store,
 * so every toggle shows it, including one Next.js restores from its hidden
 * copy of a page you just left (which would otherwise keep its old state).
 */
let wanted: Locale | null = null;
const listeners = new Set<() => void>();
const setWanted = (locale: Locale | null) => {
  wanted = locale;
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
/** The language last asked of the router, while that navigation is on its way */
let requested: Locale | null = null;
/** Pending "change the page" after the last click */
let timer: number | undefined;

/**
 * One pill toggle, "EN | KH", with a purple thumb behind the active language.
 *
 * Every click counts, however fast: the thumb and labels flip at once and
 * the thumb springs to its new side (re-targeting smoothly mid-slide). The
 * page itself changes 250ms after the LAST click, to whichever language the
 * toggle ends on, so a quick run of clicks never fights the router.
 * Changing language re-mounts the layout; the new toggle draws its thumb in
 * place, with no animation. The other language's page is prefetched on hover
 * or focus. Scroll position is kept and focus returns to the toggle.
 * Reduced motion: no slide or stretch.
 * role="switch": checked = Khmer. The choice is saved in NEXT_LOCALE.
 */
export function LanguageSwitcher({
  place,
  onSwitch,
  className,
}: {
  /** Where this toggle is; used to give it focus back after the switch */
  place: "nav" | "menu" | "footer";
  onSwitch?: () => void;
  className?: string;
}) {
  const t = useTranslations("lang");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const button = useRef<HTMLButtonElement>(null);

  // What the toggle shows: moves on click, ahead of the page
  const target = useSyncExternalStore(subscribe, () => wanted, () => null) ?? current;
  const km = target === "km";

  // The thumb, set only here so it is right whether or not the toggle re-mounts
  const x = useMotionValue((wanted ?? current) === "km" ? HALF : 0);
  const scaleX = useMotionValue(1);
  const originX = useMotionValue(0);

  // The page is now in `current`: settle the thumb there, and give focus back
  // to the toggle that was used (it was re-mounted).
  useEffect(() => {
    if (requested === current) requested = null;
    if (wanted === current && timer === undefined) setWanted(null);
    x.jump((wanted ?? current) === "km" ? HALF : 0);
    scaleX.jump(1);
    if (sessionStorage.getItem(FOCUS_KEY) !== place) return;
    sessionStorage.removeItem(FOCUS_KEY);
    if (button.current?.checkVisibility()) button.current.focus({ preventScroll: true });
  }, [current, place, x, scaleX]);

  const prefetch = () => router.prefetch(pathname, { locale: current === "km" ? "en" : "km" });

  const go = (locale: Locale) => {
    // Already there (or already on the way): nothing to do
    if (locale === (requested ?? current)) {
      if (requested === null) setWanted(null);
      return;
    }
    requested = locale;
    rememberLocale(locale);
    sessionStorage.setItem(FOCUS_KEY, place);
    onSwitch?.();
    startTransition(() => {
      router.replace(`${pathname}${window.location.search}${window.location.hash}`, {
        locale,
        scroll: false,
        transitionTypes: [LANG_SWITCH],
      });
    });
  };

  const toggle = () => {
    const next = !km;
    setWanted(next ? "km" : "en");

    if (reduced) {
      x.jump(next ? HALF : 0);
    } else {
      // Springs from wherever the thumb is now; stretches from the side it leaves
      originX.jump(next ? 0 : 1);
      animate(x, next ? HALF : 0, SLIDE);
      animate(scaleX, [scaleX.get(), 1.2, 1], { duration: 0.25, times: [0, 0.4, 1], ease: "easeInOut" });
    }

    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      timer = undefined;
      go(next ? "km" : "en");
    }, reduced ? 0 : SETTLE);
  };

  const label = "relative z-10 flex w-10 items-center justify-center text-micro font-semibold tracking-[0.08em] transition-colors duration-200";

  return (
    <button
      ref={button}
      type="button"
      role="switch"
      aria-checked={km}
      aria-label={t("label")}
      title={km ? t("en") : t("km")}
      onClick={toggle}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      className={cn(
        // 36px pill; the ::before stretches the hit area to 44px
        "relative inline-flex h-10 shrink-0 touch-manipulation items-stretch rounded-full border border-border bg-[color-mix(in_oklab,var(--surface)_55%,transparent)] p-[3px] select-none",
        "before:absolute before:-inset-y-1 before:inset-x-0 before:content-['']",
        "transition-colors duration-200 hover:border-border-strong",
        className,
      )}
    >
      <motion.span
        aria-hidden
        initial={false}
        style={{ x, scaleX, originX }}
        className="absolute inset-y-[3px] left-[3px] w-10 rounded-full bg-accent will-change-transform"
      />
      <span aria-hidden lang="en" className={cn(label, km ? "text-muted" : "text-on-accent")}>
        EN
      </span>
      <span aria-hidden lang="en" className={cn(label, km ? "text-on-accent" : "text-muted")}>
        KH
      </span>
    </button>
  );
}
