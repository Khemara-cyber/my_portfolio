import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getTimeline } from "@/data/experience";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";

/** 04 — Education: a timeline, year on the left, title and description on the right. */
export function Experience({ id = "education-title" }: { id?: string }) {
  const t = useTranslations("education");
  return (
    <section id="education" aria-labelledby={id} className="shell section-y border-t border-line">
      <SectionLabel index="04">{t("label")}</SectionLabel>
      <h2 id={id} className="text-section mt-6">
        {t("title")}
      </h2>
      <EducationTimeline className="mt-12 md:mt-16" />
    </section>
  );
}

export function EducationTimeline({ className }: { className?: string }) {
  const timeline = getTimeline(useLocale() as Locale);
  return (
    <ol className={className}>
      {timeline.map((entry, i) => (
        <li key={`${entry.title}-${i}`} data-reveal className="grid-12 gap-y-2 border-t border-line py-8 last:border-b">
          <p className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">
            {filled(entry.period) ? <time>{entry.period}</time> : null}
          </p>
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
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
