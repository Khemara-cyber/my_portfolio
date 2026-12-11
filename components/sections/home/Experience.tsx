import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getTimeline } from "@/data/experience";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { cn } from "@/lib/utils";

/** 05 — Education: a vertical timeline (line in --border, dots in --accent-text). */
export function Experience({ id = "education-title" }: { id?: string }) {
  const t = useTranslations("education");
  return (
    <section id="education" aria-labelledby={id} className="shell section-y">
      <SectionLabel index="05">{t("label")}</SectionLabel>
      <h2 id={id} className="text-section mt-5">
        {t("title")}
      </h2>
      <EducationTimeline className="mt-12 md:mt-16" />
    </section>
  );
}

export function EducationTimeline({ className }: { className?: string }) {
  const timeline = getTimeline(useLocale() as Locale);
  return (
    <ol className={cn("relative ml-1.5 border-l border-line", className)}>
      {timeline.map((entry, i) => (
        <li key={`${entry.title}-${i}`} data-reveal className="relative pb-10 pl-8 last:pb-0 md:pl-12">
          <span aria-hidden className="absolute top-8 -left-[5px] size-[9px] rounded-full bg-accent-ink ring-4 ring-bg" />
          <div className="card max-w-3xl">
            {filled(entry.period) ? (
              <p className="text-label mb-3 text-accent-ink">
                <time>{entry.period}</time>
              </p>
            ) : null}
            <h3 className="text-h3">
              {entry.href ? (
                <Link href={entry.href} className="group/t inline-flex items-baseline gap-2">
                  <span className="link-draw">{entry.title}</span>
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
                </Link>
              ) : (
                entry.title
              )}
            </h3>
            {filled(entry.org) && <p className="mt-1 text-ui text-muted">{entry.org}</p>}
            {filled(entry.description) && <p className="text-body mt-4 max-w-[65ch] text-muted">{entry.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
