import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { LiveTag } from "@/components/demos/ProjectPreview";
import { Morph, MorphFrom } from "@/components/motion/Morph";
import { StackScene } from "@/components/motion/StackScene";
import { BrowserFrame, frameUrl } from "@/components/ui/BrowserFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Link } from "@/i18n/navigation";
import { getProjects, type Project } from "@/data/projects";
import { activeSocials } from "@/data/site";
import type { Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";

/**
 * 02 — Work: every project as a big glass panel with its live demo in a
 * browser frame turned slightly in 3D. On desktop the panels are sticky and
 * stack into a deck as you scroll (StackScene). Each panel links to its case
 * study; the demo and title morph into it.
 */
export function Work() {
  const t = useTranslations();
  const projects = getProjects(useLocale() as Locale);
  const github = activeSocials.find((s) => s.label === "GitHub");

  return (
    <section id="work" aria-labelledby="work-title" className="section-y relative scroll-mt-(--nav-h)">
      <div aria-hidden className="glow absolute top-0 left-[-10%] aspect-square w-[min(700px,100vw)] opacity-70" />
      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="02">{t("work.label")}</SectionLabel>
            <h2 id="work-title" className="text-section mt-5 max-w-[16ch]">
              {t("work.title")}
            </h2>
          </div>
          <p className="text-body max-w-[38ch] text-muted">{t("work.intro")}</p>
        </div>

        <StackScene className="mt-14 flex flex-col gap-8 md:mt-20 lg:gap-[12vh]">
          {projects.map((p, i) => (
            <Panel key={p.slug} project={p} index={i} total={projects.length} />
          ))}
        </StackScene>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/work" className="group/all text-label inline-flex min-h-11 items-center gap-3 text-fg">
            <span className="link-draw">{t("work.seeAll")}</span>
            <ArrowRight aria-hidden className="size-4 text-accent-ink transition-transform duration-200 group-hover/all:translate-x-1" />
          </Link>
          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/gh text-label inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-200 hover:text-fg"
            >
              <span className="link-draw">{t("common.codeOnGithub")}</span>
              <ArrowUpRight aria-hidden className="size-4 text-accent-ink" />
              <span className="sr-only">{t("common.newTab")}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function Panel({ project: p, index, total }: { project: Project; index: number; total: number }) {
  const t = useTranslations();
  const href = `/work/${p.slug}`;
  const meta = [
    filled(p.role) && [t("caseStudy.role"), p.role],
    p.teamSize && [t("caseStudy.team"), p.teamSize === 1 ? t("caseStudy.solo") : t("caseStudy.teamOf", { n: p.teamSize })],
    filled(p.year) && [t("caseStudy.year"), p.year],
  ].filter(Boolean) as [string, string][];

  return (
    <div data-panel className="stage-3d lg:sticky lg:top-[calc(var(--nav-h)+24px)]">
      <article
        data-panel-inner
        aria-labelledby={`panel-${p.slug}`}
        className="group/panel relative grid overflow-hidden rounded-[28px] border border-(--glass-edge) bg-[linear-gradient(155deg,var(--surface-deep)_0%,var(--surface)_55%,var(--bg)_130%)] shadow-(--shadow-3d) will-change-transform lg:min-h-[min(640px,calc(100svh-var(--nav-h)-64px))] lg:grid-cols-12"
      >
        {/* Info */}
        <div className="relative z-10 flex flex-col p-7 md:p-10 lg:col-span-5 lg:p-12">
          <p lang="en" className="text-label flex items-center gap-3 text-muted">
            <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-8 bg-line-strong" />
            {String(total).padStart(2, "0")}
          </p>
          <Morph slug={p.slug} part="title">
            <h3 id={`panel-${p.slug}`} lang="en" className="text-section mt-6 w-fit">
              {p.name}
            </h3>
          </Morph>
          <p className="text-body mt-5 max-w-[44ch] text-fg/85">{p.summary}</p>

          {meta.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-micro text-muted">{k}</dt>
                  <dd className="mt-1 text-ui font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul lang="en" className="mt-8 flex flex-wrap gap-2" aria-label={t("common.tech")}>
            {p.stack.slice(0, 5).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-10">
            <MorphFrom slug={p.slug}>
              <Link
                href={href}
                className="btn bg-accent text-on-accent shadow-[0_10px_30px_-10px_var(--accent)] hover:-translate-y-0.5"
              >
                {t("common.readCaseStudy")}
                <ArrowUpRight aria-hidden className="size-4.5 transition-transform duration-250 group-hover/panel:translate-x-0.5 group-hover/panel:-translate-y-0.5" />
              </Link>
            </MorphFrom>
          </div>
        </div>

        {/* Demo, turned in 3D; flattens on hover */}
        <div className="stage-3d relative p-4 pt-0 md:p-8 md:pt-0 lg:col-span-7 lg:flex lg:items-center lg:p-10 lg:pl-0">
          <div className="relative aspect-[16/10] w-full transition-transform duration-500 ease-out lg:[transform:rotateY(-12deg)_rotateX(4deg)] lg:group-hover/panel:[transform:rotateY(-3deg)_rotateX(1deg)_translateZ(20px)] motion-reduce:transform-none">
            <div aria-hidden className="absolute -inset-6 rounded-[32px] bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" />
            <Morph slug={p.slug} part="frame">
              <div className="absolute inset-0 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]">
                <BrowserFrame url={frameUrl(p)} tag={<LiveTag />}>
                  <LiveDemo slug={p.slug} />
                </BrowserFrame>
              </div>
            </Morph>
          </div>
        </div>
      </article>
    </div>
  );
}
