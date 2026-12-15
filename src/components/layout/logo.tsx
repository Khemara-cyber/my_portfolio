import { useLocale, useTranslations } from "next-intl";
import { displayName } from "@/content/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** The "K" mark (as in app/icon.svg) and my short name. Hover: the red dot lifts. */
export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  return (
    <Link href="/" onNavigate={onNavigate} className={cn("group/logo inline-flex min-h-11 shrink-0 items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" aria-hidden className="size-8">
        <rect width="64" height="64" rx="16" className="fill-(--mark-bg)" />
        <circle cx="47" cy="17" r="6" className="fill-(--mark-dot) transition-transform duration-(--dur-small) ease-(--ease-out) group-hover/logo:-translate-y-1" />
        <path d="M22 16v32M22 33l16-17M27 28l13 20" fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-(--mark-ink)" />
      </svg>
      <span lang={locale} className="font-display text-lg leading-none font-semibold tracking-[-0.03em] [&:lang(km)]:leading-normal [&:lang(km)]:tracking-normal">
        {displayName(locale).short}
      </span>
      <span className="sr-only">{t("homeSuffix")}</span>
    </Link>
  );
}
