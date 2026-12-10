import { CountUp } from "@/components/motion/CountUp";
import { InView } from "@/components/motion/InView";
import { stats } from "@/data/skills";
import { cn } from "@/lib/utils";

/**
 * (07) Numbers. Only real, confirmed figures — two, shown big, split by
 * a hairline. The figure is the focus; the label explains it.
 */
export function Numbers() {
  return (
    <section aria-labelledby="numbers-title" className="shell section-y border-t border-line">
      <div className="grid-12 gap-y-6">
        <h2 id="numbers-title" className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">
          (07) — In numbers
        </h2>
      </div>

      <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:mt-16">
        {stats.map((stat, i) => (
          <InView
            key={stat.label}
            delay={i * 0.08}
            className={cn(
              "flex flex-col-reverse justify-end gap-4 border-line py-8 pr-4 md:pr-8",
              // hairlines between cells: left border except first in each row
              i > 0 && "border-t sm:border-t-0 sm:border-l sm:pl-8",
            )}
          >
            <dt className="text-label max-w-[22ch] text-muted">{stat.label}</dt>
            <dd className="font-display text-[clamp(5rem,14vw,13rem)] leading-[0.85] tracking-[-0.03em] tabular-nums">
              {stat.prefix && <span className="text-muted">{stat.prefix}</span>}
              <CountUp value={stat.value} />
              {stat.suffix && <span className="text-accent-ink">{stat.suffix}</span>}
            </dd>
          </InView>
        ))}
      </dl>
    </section>
  );
}
