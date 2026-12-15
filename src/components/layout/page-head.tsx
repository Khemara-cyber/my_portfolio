import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * The top of every inner page: a red label, a large title, one line of
 * intro. Lots of room. No entrance of its own: it arrives with the page
 * transition.
 */
export function PageHead({ label, title, intro, children, className }: { label: string; title: string; intro?: string; children?: ReactNode; className?: string }) {
  const locale = useLocale() as Locale;
  return (
    <header className={cn("shell relative isolate pt-[calc(var(--nav-h)+clamp(4rem,10vw,8rem))] pb-4", className)}>
      <p className="text-label text-accent-text">{label}</p>
      <h1 lang={locale} className="mt-5 max-w-[15ch] font-display text-[clamp(3rem,8.5vw,8rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:max-w-[20ch] [&:lang(km)]:text-[clamp(2.5rem,6vw,5.5rem)] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
        {title}
      </h1>
      {intro && (
        <p className="text-lead mt-8 max-w-[52ch] text-muted">
          {intro}
        </p>
      )}
      {children}
    </header>
  );
}
