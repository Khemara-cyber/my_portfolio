import { ArrowUpRight } from "lucide-react";
import { getContributions } from "@/lib/github";
import { cn } from "@/lib/utils";

const LEVEL_CLASS = ["bg-line", "bg-accent/25", "bg-accent/50", "bg-accent/75", "bg-accent"] as const;

/**
 * GitHub contributions for the last year, as a heatmap in the site's
 * colours (line → accent). Data comes from the server, refreshed daily;
 * if it can't be loaded, nothing is shown.
 */
export async function GithubHeatmap({ login, href }: { login: string; href: string }) {
  const data = await getContributions(login);
  if (!data) return null;

  return (
    <section aria-labelledby="github-title" className="shell section-y border-t border-line">
      <p className="text-label text-muted">GitHub</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="github-title" className="text-subsection">
          {data.total.toLocaleString("en-US")} contributions in the last year
        </h2>
        <a href={href} target="_blank" rel="noopener noreferrer" className="group/gh text-label inline-flex min-h-11 items-center gap-2">
          <span className="link-draw">@{login}</span>
          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <div className="mt-8 overflow-x-auto pb-2" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
        <div className="flex w-max gap-[3px]">
          {data.weeks.map((week, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} on ${d.date}`} className={cn("size-[11px] rounded-[2px]", LEVEL_CLASS[d.level])} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="text-meta mt-4 flex items-center justify-end gap-2 text-muted">
        Less
        {LEVEL_CLASS.map((c) => (
          <span key={c} className={cn("size-[11px] rounded-[2px]", c)} />
        ))}
        More
      </div>
    </section>
  );
}
