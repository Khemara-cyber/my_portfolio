import { CountUp } from "@/components/motion/CountUp";
import { useLocale, useTranslations } from "next-intl";
import { getStats } from "@/data/skills";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Three real figures in a row on --bg: big display numbers, small uppercase labels. */
export function Numbers() {
  const t = useTranslations("numbers");
  const stats = getStats(useLocale() as Locale);
  return (
    <section aria-labelledby="numbers-title" className="shell py-(--section-y)">
      <h2 id="numbers-title" className="sr-only">
        {t("title")}
      </h2>
      <dl className="grid grid-cols-1 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal
            className={cn("flex flex-col-reverse justify-end gap-3 py-6 sm:py-0 sm:text-center", i > 0 && "border-t border-line sm:border-t-0")}
          >
            <dt className="text-label text-muted">{stat.label}</dt>
            <dd lang="en" className="font-display text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.9] font-bold tracking-[-0.04em] tabular-nums">
              {stat.prefix && <span className="text-muted">{stat.prefix}</span>}
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
