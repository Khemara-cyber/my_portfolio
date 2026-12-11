import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { displayName } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** The purple "K" mark (same drawing as app/icon.svg) + the short name. */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  return (
    <Link href="/" onNavigate={onNavigate} className={cn("group/logo inline-flex min-h-11 items-center gap-3", className)}>
      <svg viewBox="0 0 64 64" aria-hidden className="size-8 transition-transform duration-200 ease-out group-hover/logo:-rotate-6">
        <rect width="64" height="64" rx="16" className="fill-accent" />
        <path d="M22 16v32M22 33l16-17M27 28l13 20" fill="none" className="stroke-on-accent" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span lang={locale} className="font-display text-lg leading-none font-bold tracking-[-0.02em] [&:lang(km)]:leading-normal [&:lang(km)]:tracking-normal">
        {displayName(locale).short}
      </span>
      <span className="sr-only">{t("homeSuffix")}</span>
    </Link>
  );
}
