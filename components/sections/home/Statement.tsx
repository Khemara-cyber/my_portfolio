import { filled } from "@/lib/content";
import { Fragment } from "react";
import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { education } from "@/data/experience";
import { site } from "@/data/site";
import { emphasisWords } from "@/lib/text";
import { cn } from "@/lib/utils";

/**
 * Who I am, in one paragraph that reads itself in as you scroll.
 * Label sits in the left margin; text runs columns 3–12 on desktop.
 */
export function Statement() {
  const words = emphasisWords(site.statement);

  return (
    <section aria-labelledby="statement-label" className="shell section-y">
      <div className="grid-12 gap-y-8">
        <p id="statement-label" className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">
          (02) — Statement
        </p>

        <div className="col-span-4 md:col-span-8 lg:col-span-10">
          <ScrollHighlight className="text-h2 max-w-[30ch] text-[clamp(1.875rem,4vw,3.75rem)] leading-[1.1]">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className={cn("relative inline-block text-muted", w.emphasis && "italic")}>
                  {w.text}
                  <span data-hl aria-hidden className={cn("pointer-events-none absolute inset-0 select-none", w.emphasis ? "text-accent-ink" : "text-fg")}>
                    {w.text}
                  </span>
                </span>
                {i < words.length - 1 && !words[i + 1].joinPrev && " "}
              </Fragment>
            ))}
          </ScrollHighlight>

          <div className="mt-12 flex flex-col gap-6 border-t border-line pt-6 md:mt-16 md:flex-row md:items-start md:justify-between">
            <dl className="text-label grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-muted">
              <dt>Studying</dt>
              <dd className="text-fg">{education.degree}</dd>
              <dt>At</dt>
              <dd className="text-fg">{education.school}</dd>
              {filled(education.currentYear) && (
                <>
                  <dt>Year</dt>
                  <dd className="text-fg">{education.currentYear}</dd>
                </>
              )}
            </dl>
            <ArrowLink href="/about">More about me</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
