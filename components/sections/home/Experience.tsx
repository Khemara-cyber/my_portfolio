import { ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { timeline } from "@/data/experience";
import { filled } from "@/lib/content";

/**
 * Education and experience as a CV-style table: when · what and where ·
 * what I did. The contribution column is full-strength text because it's
 * the part a reader is looking for; dates and places stay quiet.
 */
export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="shell section-y">
      <div className="grid-12 gap-y-8">
        <h2 id="experience-title" className="text-h2 col-span-4 md:col-span-8 lg:col-span-3">
          Education and experience
        </h2>

        <InView className="col-span-4 md:col-span-8 lg:col-span-9">
          {/* Column headings for wide screens; on phones each entry reads top to bottom */}
          <div aria-hidden className="text-label hidden grid-cols-9 gap-x-8 pb-3 text-muted md:grid">
            <span className="col-span-2">When</span>
            <span className="col-span-3">Role / study</span>
            <span className="col-span-4">Contribution</span>
          </div>
          <ol className="border-t border-line">
            {timeline.map((entry) => {
              const period = filled(entry.period) ?? (entry.kind === "education" ? "Current" : null);
              const description = filled(entry.description);
              return (
                <li key={entry.title} className="grid grid-cols-1 gap-y-2 border-b border-line py-6 md:grid-cols-9 md:gap-x-8">
                  <p className="text-label pt-[0.3em] text-muted md:col-span-2">{period && <time>{period}</time>}</p>
                  <div className="md:col-span-3">
                    <h3 className="font-medium">
                      {entry.href ? (
                        <TransitionLink href={entry.href} className="group inline-flex min-h-11 items-start gap-1.5 md:min-h-0">
                          <span className="u-link">{entry.title}</span>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.5}
                            className="mt-[0.2em] size-4 shrink-0 text-muted transition-colors duration-150 group-hover:text-accent-ink"
                          />
                        </TransitionLink>
                      ) : (
                        entry.title
                      )}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] text-muted">{entry.org}</p>
                  </div>
                  {description && <p className="max-w-[52ch] leading-[1.6] md:col-span-4">{description}</p>}
                </li>
              );
            })}
          </ol>
        </InView>
      </div>
    </section>
  );
}
