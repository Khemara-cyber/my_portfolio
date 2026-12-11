import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { timeline, type TimelineEntry } from "@/data/experience";
import { filled } from "@/lib/content";

const KIND_LABEL: Record<TimelineEntry["kind"], string> = {
  education: "Education",
  project: "Project",
  work: "Work",
  award: "Award",
};

/** Education & experience: date and kind, entry, description. */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" data-spine-section className="shell section-y">
      <div className="grid-12 gap-y-6">
        <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">Experience</p>
        <h2 id="experience-title" className="text-section col-span-4 md:col-span-8 lg:col-span-9">
          Education &amp; <em>experience</em>
        </h2>
      </div>

      <div className="mt-12 md:mt-16">
        <ol className="flex flex-col">
          {timeline.map((entry, i) => (
            <li key={`${entry.title}-${i}`} className="grid-12 gap-y-3 border-t border-line py-8 md:py-12">
              <div className="col-span-4 md:col-span-8 lg:col-span-3">
                {filled(entry.period) && (
                  <p className="text-label text-muted">
                    <time>{entry.period}</time>
                  </p>
                )}
                <p className={filled(entry.period) ? "text-label mt-1 text-muted" : "text-label text-muted"}>{KIND_LABEL[entry.kind]}</p>
              </div>

              <div className="col-span-4 md:col-span-4 lg:col-span-4 lg:col-start-4">
                <h3 className="text-h3">
                  {entry.href ? (
                    <Link href={entry.href} className="group/t inline-flex items-baseline gap-2">
                      <span className="link-draw">{entry.title}</span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.5}
                        className="size-4 translate-y-0.5 text-accent-ink transition-transform duration-150 ease-out group-hover/t:translate-x-0.5 group-hover/t:-translate-y-0"
                      />
                    </Link>
                  ) : (
                    entry.title
                  )}
                </h3>
                {filled(entry.org) && <p className="mt-2 text-muted">{entry.org}</p>}
              </div>

              <div className="col-span-4 md:col-span-4 lg:col-span-5">
                {filled(entry.description) && <p className="max-w-[48ch] text-muted">{entry.description}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
