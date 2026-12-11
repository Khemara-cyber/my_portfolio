import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { WorkGrid } from "@/components/sections/work/WorkGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { activeSocials } from "@/data/site";

/**
 * 03 — Work. Every project except the featured one, as --surface cards in
 * two columns (one on phones), each tilting in as it scrolls up. Then
 * links to all projects and to GitHub.
 */
export function SelectedWork() {
  const github = activeSocials.find((s) => s.label === "GitHub");
  const t = useTranslations();
  const rest = getProjects(useLocale() as Locale).filter((p) => !p.featured);

  return (
    <section id="work" aria-labelledby="work-title" className="shell section-y scroll-mt-(--nav-h)">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel index="03">{t("work.label")}</SectionLabel>
          <h2 id="work-title" className="text-section mt-5">
            {t("work.title")}
          </h2>
        </div>
        <Link href="/work" className="group/all text-label inline-flex min-h-11 items-center gap-3 text-fg">
          <span className="link-draw">{t("work.seeAll")}</span>
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink transition-transform duration-200 group-hover/all:translate-x-1" />
        </Link>
      </div>

      <WorkGrid projects={rest} live morph="primary" className="mt-12" />

      {github && (
        <a
          href={github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group/gh text-label mt-10 inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-200 hover:text-fg"
        >
          <span className="link-draw">{t("common.codeOnGithub")}</span>
          <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
          <span className="sr-only">{t("common.newTab")}</span>
        </a>
      )}
    </section>
  );
}
