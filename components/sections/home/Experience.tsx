import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getTimeline } from "@/data/experience";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { cn } from "@/lib/utils";

/** 05 — The path so far: school and projects on a glowing vertical line. */
export function Experience({ id = "education-title" }: { id?: string }) {
  const t = useTranslations("education");
  return (
    <section id="education" aria-labelledby={id} className="shell section-y scroll-mt-(--nav-h)">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionLabel index="05">{t("label")}</SectionLabel>
          <h2 id={id} className="text-section mt-5">
            {t("title")}
          </h2>
          <p className="text-body mt-5 max-w-[36ch] text-muted">{t("intro")}</p>
        </div>
        <EducationTimeline className="lg:col-span-8" />
      </div>
    </section>
  );
}

/**
 * Timeline: a line that fades from coral to nothing, a glowing node per
 * entry and a glass card beside it. Entries with a link open the case study.
 */
export function EducationTimeline({ className }: { className?: string }) {
  const timeline = getTimeline(useLocale() as Locale);
  return (
    <ol className={cn("relative", className)}>
      <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-[linear-gradient(to_bottom,var(--accent),var(--line-strong)_40%,transparent)]" />
      {timeline.map((entry, i) => (
        <li key={`${entry.title}-${i}`} data-reveal className="relative pb-6 pl-10 last:pb-0 md:pl-14">
          <span aria-hidden className="absolute top-7 left-0 grid size-[15px] place-items-center rounded-full border border-accent/70 bg-bg">
            <span className="size-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          </span>
          <div className="card card-hover group/entry relative">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {filled(entry.period) && (
                <p className="text-label text-accent-ink">
                  <time>{entry.period}</time>
                </p>
              )}
              {filled(entry.org) && <p className="text-micro text-muted">{entry.org}</p>}
            </div>
            <h3 className="text-h3 mt-3">
              {entry.href ? (
                <Link href={entry.href} className="inline-flex items-baseline gap-2 after:absolute after:inset-0 after:rounded-(--radius-card) after:content-['']">
                  <span>{entry.title}</span>
                  <ArrowUpRight aria-hidden className="size-4 text-accent-ink transition-transform duration-200 group-hover/entry:translate-x-0.5 group-hover/entry:-translate-y-0.5" />
                </Link>
              ) : (
                entry.title
              )}
            </h3>
            {filled(entry.description) && <p className="text-ui mt-3 max-w-[62ch] text-muted">{entry.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
