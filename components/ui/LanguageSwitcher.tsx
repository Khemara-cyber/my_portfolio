"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import { cn } from "@/lib/utils";

/**
 * Switches between English and Khmer on the same page and at the same scroll
 * position. The choice is saved in the NEXT_LOCALE cookie, which wins over
 * the browser language on later visits.
 *
 * `inline`: "EN | ខ្មែរ" (nav, footer). `buttons`: two full buttons (mobile menu).
 */
export function LanguageSwitcher({
  variant = "inline",
  onSwitch,
  className,
}: {
  variant?: "inline" | "buttons";
  onSwitch?: () => void;
  className?: string;
}) {
  const t = useTranslations("lang");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [, startTransition] = useTransition();

  const switchTo = (locale: Locale) => {
    if (locale === current) return;
    rememberLocale(locale);
    onSwitch?.();
    startTransition(() => {
      router.replace(`${pathname}${window.location.hash}`, { locale, scroll: false });
    });
  };

  const labels: Record<Locale, string> = { en: variant === "inline" ? t("enShort") : t("en"), km: t("km") };

  return (
    <div role="group" aria-label={t("label")} className={cn("flex items-center", variant === "buttons" ? "gap-2" : "gap-1", className)}>
      {routing.locales.map((locale, i) => {
        const active = locale === current;
        return (
          <span key={locale} className="contents">
            {variant === "inline" && i > 0 && (
              <span aria-hidden className="text-muted/60">
                |
              </span>
            )}
            <button
              type="button"
              lang={locale}
              aria-pressed={active}
              onClick={() => switchTo(locale)}
              className={cn(
                "transition-colors duration-150",
                variant === "inline"
                  ? "flex min-h-11 min-w-11 items-center justify-center px-1 text-meta"
                  : "h-12 flex-1 rounded-full border px-6 text-ui",
                active
                  ? "font-semibold text-fg"
                  : "text-muted hover:text-fg",
                variant === "buttons" && (active ? "border-accent-ink text-accent-ink" : "border-line hover:border-line-strong"),
              )}
            >
              {labels[locale]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
