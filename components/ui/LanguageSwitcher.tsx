"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import { cn } from "@/lib/utils";

/** One half of the pill (and the thumb's travel), in px */
const HALF = 40;
/** Duration-based spring: settles in a predictable 300ms */
const SLIDE = { type: "spring", duration: 0.3, bounce: 0.15 } as const;
/** Passed to the navigation so the page crossfade and morphs sit this one out */
export const LANG_SWITCH = "lang-switch";
/** Which toggle was used, so focus can return to it after the page re-renders */
const FOCUS_KEY = "lang-focus";

/** One switch at a time, across every toggle on the page (nav, menu, footer). */
let switching = false;

/**
 * One pill toggle, "EN | KH", with a purple thumb behind the active language.
 *
 * Changing language changes the route (/en ↔ /km), which re-mounts the whole
 * layout, this toggle included. So: the thumb slides first (300ms spring,
 * transform only, with a slight stretch toward where it's going), and only
 * when it has finished does the language change. The new page then draws the
 * thumb straight in its final place, with no animation. Clicks during a
 * switch are ignored, the scroll position is kept, and focus returns to the
 * toggle. Reduced motion: no slide, the language changes at once.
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
  const [, startTransition] = useTransition();
  const reduced = useReducedMotion();
  // The thumb's position and stretch. Set here only, so it is right whether
  // the toggle is re-mounted by the switch (nav, footer) or stays (menu).
  const x = useMotionValue(current === "km" ? HALF : 0);
  const scaleX = useMotionValue(1);
  const originX = useMotionValue(0);
  const button = useRef<HTMLButtonElement>(null);
  // Moves on click, ahead of the page; the page's locale takes over after
  const [km, setKm] = useState(current === "km");
  const [seen, setSeen] = useState(current);
  if (seen !== current) {
    setSeen(current);
    setKm(current === "km");
  }

  // A new locale means the switch is done: accept clicks again, and give
  // focus back to the toggle that was used (it was re-mounted).
  useEffect(() => {
    switching = false;
    x.jump(current === "km" ? HALF : 0);
    scaleX.jump(1);
    if (sessionStorage.getItem(FOCUS_KEY) !== place) return;
    sessionStorage.removeItem(FOCUS_KEY);
    if (button.current?.checkVisibility()) button.current.focus({ preventScroll: true });
  }, [current, place, x, scaleX]);

  const toggle = async () => {
    if (switching) return;
    switching = true;
    // If the navigation never lands (offline), don't stay locked
    window.setTimeout(() => (switching = false), 4000);

    const next = !km;
    const locale: Locale = next ? "km" : "en";
    setKm(next);

    if (reduced) {
      x.jump(next ? HALF : 0);
    } else {
      // Stretch from the side it leaves, back to normal width by the end
      originX.jump(next ? 0 : 1);
      await Promise.all([
        animate(x, next ? HALF : 0, SLIDE),
        animate(scaleX, [1, 1.2, 1], { duration: 0.3, times: [0, 0.4, 1], ease: "easeInOut" }),
      ]);
    }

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

  const label = "relative z-10 flex w-10 items-center justify-center text-micro tracking-[0.08em] transition-colors duration-200";

  return (
    <button
      ref={button}
      type="button"
      role="switch"
      aria-checked={km}
      aria-label={t("label")}
      title={km ? t("en") : t("km")}
      onClick={toggle}
      className={cn(
        // 36px pill; the ::before stretches the hit area to 44px
        "relative inline-flex h-9 shrink-0 items-stretch rounded-full border border-line bg-surface p-[3px] select-none",
        "before:absolute before:-inset-y-1 before:inset-x-0 before:content-['']",
        "transition-colors duration-200 hover:border-line-strong",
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
