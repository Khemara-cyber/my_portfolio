import { CountUp } from "@/components/motion/CountUp";
import { useLocale, useTranslations } from "next-intl";
import { getStats } from "@/data/skills";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Three real figures in one row: large number, small label. */
export function Numbers() {
  const t = useTranslations("numbers");
  const stats = getStats(useLocale() as Locale);
  return (
    <section aria-labelledby="numbers-title" className="shell section-y border-t border-line">
      <h2 id="numbers-title" className="sr-only">
        {t("title")}
      </h2>
      <dl className="grid grid-cols-1 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            data-reveal
            className={cn("flex flex-col-reverse justify-end gap-4 border-line py-6 sm:py-0", i > 0 && "border-t sm:border-t-0 sm:border-l sm:pl-8")}
          >
            <dt className="text-label text-muted">{stat.label}</dt>
            <dd className="font-display text-[clamp(4rem,9vw,8rem)] leading-[0.9] tracking-[-0.03em] tabular-nums">
              {stat.prefix && <span className="text-muted">{stat.prefix}</span>}
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
