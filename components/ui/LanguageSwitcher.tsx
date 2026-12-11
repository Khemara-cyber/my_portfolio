"use client";

import { useRef, useState, useTransition } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import { cn } from "@/lib/utils";

/** One half of the pill (and the thumb's travel), in px */
const HALF = 40;
const SPRING = { type: "spring", stiffness: 400, damping: 32, mass: 0.8 } as const;
/** Let the thumb get going before the page re-renders in the new language */
const SWITCH_DELAY = 150;

/**
 * One pill toggle, "EN | KH". A purple thumb slides behind the active
 * language on a spring and stretches in the direction of travel like a drop
 * of liquid (scaleX 1 → 1.35 → 1, anchored on the side it leaves). Only
 * transform is animated. The language switches 150ms after the click, in a
 * transition, so the slide never stalls. Reduced motion: instant, no stretch.
 * role="switch": checked = Khmer. The choice is saved in NEXT_LOCALE.
 */
export function LanguageSwitcher({ onSwitch, className }: { onSwitch?: () => void; className?: string }) {
  const t = useTranslations("lang");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const reduced = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  // Optimistic: the thumb and labels move on click, before the page changes
  const [km, setKm] = useState(current === "km");
  // Follow a language change made elsewhere (Back button, another toggle)
  const [seen, setSeen] = useState(current);
  if (seen !== current) {
    setSeen(current);
    setKm(current === "km");
  }
  const pending = useRef(false);

  const toggle = () => {
    if (pending.current) return;
    pending.current = true;
    const next = !km;
    const locale: Locale = next ? "km" : "en";
    setKm(next);

    const thumb = scope.current;
    if (reduced) {
      animate(thumb, { x: next ? HALF : 0, scaleX: 1 }, { duration: 0 });
    } else {
      // Anchor on the side it moves away from, so it stretches forward
      animate(thumb, { originX: next ? 0 : 1 }, { duration: 0 });
      animate(thumb, { x: next ? HALF : 0 }, SPRING);
      animate(thumb, { scaleX: 1.35 }, { duration: 0.12, ease: "easeOut" }).then(() => animate(thumb, { scaleX: 1 }, SPRING));
    }

    window.setTimeout(() => {
      rememberLocale(locale);
      onSwitch?.();
      startTransition(() => {
        router.replace(`${pathname}${window.location.hash}`, { locale, scroll: false });
      });
      pending.current = false;
    }, SWITCH_DELAY);
  };

  const label = "relative z-10 flex w-10 items-center justify-center text-micro tracking-[0.08em] transition-colors duration-200";

  return (
    <button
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
        ref={scope}
        aria-hidden
        initial={false}
        style={{ x: km ? HALF : 0 }}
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
