import { ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { ScrollRail } from "@/components/motion/ScrollRail";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { timeline, type TimelineEntry } from "@/data/experience";
import { filled } from "@/lib/content";

/** Centre of the gutter between columns 3 and 4 of the 12-col grid (lg+). */
const RAIL_X = "lg:left-[calc((100%-11*var(--gutter))/12*3+2.5*var(--gutter))]";

const KIND_LABEL: Record<TimelineEntry["kind"], string> = {
  education: "Education",
  project: "Project",
  work: "Work",
  award: "Award",
};

/**
 * (06) Experience & Education. Dates sit left of a rail in mono, the
 * entry on the right — the rail fills with accent as you read down.
 * Mobile: rail on the far left, date above each title.
 */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="shell section-y">
      <div className="grid-12 gap-y-6">
        <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">(06) — Experience</p>
        <h2 id="experience-title" className="text-h1 col-span-4 md:col-span-8 lg:col-span-9">
          Education &amp; <em>experience</em>
        </h2>
      </div>

      <div className="relative mt-12 md:mt-16">
        {/* Rail: between columns 3 and 4 on desktop, far left on mobile */}
        <ScrollRail className={`absolute top-0 bottom-0 left-0 ${RAIL_X}`} />

        <ol className="flex flex-col">
          {timeline.map((entry, i) => (
            <li key={`${entry.title}-${i}`} className="relative grid-12 gap-y-3 py-8 pl-6 md:py-10 lg:pl-0">
              {/* Marker on the rail */}
              <span
                aria-hidden
                className={`absolute top-[calc(2rem+0.45em)] left-0 size-2 -translate-x-1/2 rotate-45 border border-accent bg-bg md:top-[calc(2.5rem+0.45em)] ${RAIL_X}`}
              />

              <InView variant="fade" className="col-span-4 md:col-span-8 lg:col-span-3 lg:pr-12 lg:text-right">
                {filled(entry.period) && (
                  <p className="text-label text-muted">
                    <time>{entry.period}</time>
                  </p>
                )}
                <p className={filled(entry.period) ? "text-label mt-1 text-muted" : "text-label text-muted"}>{KIND_LABEL[entry.kind]}</p>
              </InView>

              <InView delay={0.06} className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-4 lg:pl-12">
                <h3 className="text-h3">
                  {entry.href ? (
                    <TransitionLink href={entry.href} className="group/t inline-flex items-baseline gap-2">
                      <span className="link-draw">{entry.title}</span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.25}
                        className="size-4 translate-y-0.5 text-accent-ink transition-transform duration-150 ease-out group-hover/t:translate-x-0.5 group-hover/t:-translate-y-0"
                      />
                    </TransitionLink>
                  ) : (
                    entry.title
                  )}
                </h3>
                {filled(entry.org) && <p className="mt-2 text-muted">{entry.org}</p>}
              </InView>

              <InView delay={0.12} className="col-span-4 md:col-span-4 lg:col-span-5">
                {filled(entry.description) && <p className="max-w-[48ch] text-muted">{entry.description}</p>}
              </InView>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
