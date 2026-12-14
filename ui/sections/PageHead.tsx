import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Light } from "@/ui/primitives/Light";

/**
 * The top of every inner page: a red label, a large title that resolves
 * word by word, one line of intro, under a soft light. Lots of room.
 */
export function PageHead({ label, title, intro, children, className }: { label: string; title: string; intro?: string; children?: ReactNode; className?: string }) {
  const locale = useLocale() as Locale;
  return (
    <header className={cn("shell relative isolate pt-[calc(var(--nav-h)+clamp(4rem,10vw,8rem))] pb-4", className)}>
      <Light className="-top-[30%] left-[10%] w-[min(900px,150vw)] -translate-x-1/2" />
      <p className="text-label intro-rise text-accent-text">{label}</p>
      <h1 lang={locale} className="mt-5 max-w-[15ch] font-display text-[clamp(3rem,8.5vw,8rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:max-w-[20ch] [&:lang(km)]:text-[clamp(2.5rem,6vw,5.5rem)] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
        <RevealIntro text={title} />
      </h1>
      {intro && (
        <p className="text-lead intro-rise mt-8 max-w-[52ch] text-muted" style={{ animationDelay: "350ms" }}>
          {intro}
        </p>
      )}
      {children}
    </header>
  );
}

/** Words of a page title, blurring in one after another on load (CSS). */
function RevealIntro({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="intro-word" style={{ animationDelay: `${80 + i * 60}ms` }}>
            {w}
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}

