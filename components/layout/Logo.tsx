import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { displayName } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** The "K" mark (same drawing as app/icon.svg): sand K on navy with an accent dot, + the short name. */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  return (
    <Link href="/" onNavigate={onNavigate} className={cn("group/logo inline-flex min-h-11 items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" aria-hidden className="size-9 rounded-[11px] ring-1 ring-line-strong transition-transform duration-300 ease-(--ease-spring) group-hover/logo:-rotate-6 group-hover/logo:scale-105">
        <rect width="64" height="64" rx="18" fill="#1d0f0f" />
        <circle cx="48" cy="16" r="6" className="fill-accent transition-transform duration-300 group-hover/logo:-translate-y-0.5" />
        <path d="M22 16v32M22 33l16-17M27 28l13 20" fill="none" stroke="#e8dcc8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span lang={locale} className="font-display text-xl leading-none font-semibold tracking-[-0.035em] [&:lang(km)]:leading-normal [&:lang(km)]:tracking-normal">
        {displayName(locale).short}
      </span>
      <span className="sr-only">{t("homeSuffix")}</span>
    </Link>
  );
}
