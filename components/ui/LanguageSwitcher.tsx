"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import { cn } from "@/lib/utils";

/**
 * One pill toggle, "EN | KH": a purple thumb slides behind the active
 * language (250ms). Clicking anywhere (or Space / Enter) switches to the
 * other language on the same page and scroll position. The choice is saved
 * in the NEXT_LOCALE cookie, which wins over the browser language later.
 * role="switch": checked = Khmer.
 */
export function LanguageSwitcher({ onSwitch, className }: { onSwitch?: () => void; className?: string }) {
  const t = useTranslations("lang");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();
  const km = current === "km";

  const toggle = () => {
    const locale: Locale = km ? "en" : "km";
    rememberLocale(locale);
    onSwitch?.();
    startTransition(() => {
      router.replace(`${pathname}${window.location.hash}`, { locale, scroll: false });
    });
  };

  const half = "relative z-10 flex w-10 items-center justify-center transition-colors duration-250";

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
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-[3px] left-[3px] w-10 rounded-full bg-accent transition-transform duration-250 ease-out motion-reduce:transition-none",
          km && "translate-x-10",
        )}
      />
      <span aria-hidden lang="en" className={cn(half, "text-micro tracking-[0.08em]", km ? "text-muted" : "text-on-accent")}>
        EN
      </span>
      <span aria-hidden lang="en" className={cn(half, "text-micro tracking-[0.08em]", km ? "text-on-accent" : "text-muted")}>
        KH
      </span>
    </button>
  );
}
