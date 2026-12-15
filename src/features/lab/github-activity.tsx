import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getContributions } from "@/lib/github";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";

// Low → high: neutral greys up to full text colour (red stays for accents)
const LEVEL = ["bg-surface-deep", "bg-fg/20", "bg-fg/40", "bg-fg/65", "bg-fg"] as const;

/**
 * A year of GitHub contributions, in neutral greys. Fetched on the server
 * (the token never reaches the browser), cached for a day; if it can't be
 * loaded, the section isn't shown at all.
 */
export async function GithubActivity({ login, href }: { login: string; href: string }) {
  const data = await getContributions(login);
  if (!data) return null;
  const t = await getTranslations();
  const count = data.total.toLocaleString("en-US");

  return (
    <section aria-labelledby="github-title" className="shell py-(--section-y)">
      <Eyebrow>{t("github.label")}</Eyebrow>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <h2 id="github-title" className="text-h2">
          {t("github.contributions", { count })}
        </h2>
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
          <span lang="en" className="link-draw">
            @{login}
          </span>
          <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text" />
          <span className="sr-only">{t("common.newTab")}</span>
        </a>
      </div>
      {/* The cells fill in a diagonal wave, column by column (~600ms) */}
      <div data-wave className="mt-10 overflow-x-auto pb-2" role="img" aria-label={t("github.imgLabel", { count })}>
        <div className="flex w-max gap-[3px]">
          {data.weeks.map((week, i) => (
            <div key={i} data-col className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} · ${d.date}`} className={cn("size-[11px] rounded-[3px]", LEVEL[d.level])} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="mt-4 flex items-center justify-end gap-2 text-meta text-muted">
        {t("github.less")}
        {LEVEL.map((c) => (
          <span key={c} className={cn("size-[11px] rounded-[3px]", c)} />
        ))}
        {t("github.more")}
      </div>
    </section>
  );
}
