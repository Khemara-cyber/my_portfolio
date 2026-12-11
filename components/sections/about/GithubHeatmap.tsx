import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getContributions } from "@/lib/github";
import { cn } from "@/lib/utils";

// The three theme colours, low → high: surface → surface-deep → accent → accent-text
const LEVEL_CLASS = ["bg-surface border border-line", "bg-surface-deep", "bg-accent/70", "bg-accent", "bg-accent-ink"] as const;

/**
 * GitHub contributions for the last year, as a heatmap in the site's
 * colours (line → accent). Data comes from the server, refreshed daily;
 * if it can't be loaded, nothing is shown.
 */
export async function GithubHeatmap({ login, href }: { login: string; href: string }) {
  const data = await getContributions(login);
  if (!data) return null;
  const t = await getTranslations();
  const count = data.total.toLocaleString("en-US");

  return (
    <section aria-labelledby="github-title" className="shell section-y border-t border-line">
      <p className="text-label text-muted">GitHub</p>
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="github-title" className="text-subsection">
          {t("github.contributions", { count })}
        </h2>
        <a href={href} target="_blank" rel="noopener noreferrer" className="group/gh text-label inline-flex min-h-11 items-center gap-2">
          <span lang="en" className="link-draw">@{login}</span>
          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
          <span className="sr-only">{t("common.newTab")}</span>
        </a>
      </div>
      <div className="mt-8 overflow-x-auto pb-2" role="img" aria-label={t("github.imgLabel", { count })}>
        <div className="flex w-max gap-[3px]">
          {data.weeks.map((week, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} · ${d.date}`} className={cn("size-[11px] rounded-[2px]", LEVEL_CLASS[d.level])} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="text-meta mt-4 flex items-center justify-end gap-2 text-muted">
        {t("github.less")}
        {LEVEL_CLASS.map((c) => (
          <span key={c} className={cn("size-[11px] rounded-[2px]", c)} />
        ))}
        {t("github.more")}
      </div>
    </section>
  );
}
