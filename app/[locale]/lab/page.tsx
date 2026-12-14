import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Star } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { getProjects } from "@/data/projects";
import { activeSocials } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { getRepos } from "@/lib/github";
import { alternates } from "@/lib/seo";
import { pad } from "@/lib/utils";
import { ProjectPreview } from "@/ui/demos/ProjectPreview";
import { Eyebrow, RevealWords } from "@/ui/motion/RevealWords";
import { PageHead } from "@/ui/sections/PageHead";

export async function generateMetadata({ params }: PageProps<"/[locale]/lab">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("labTitle"), description: t("labDescription"), alternates: alternates(locale, "/lab") };
}

/** Latest public repositories; left out if GitHub can't be reached. */
async function Repos({ login, href }: { login: string; href: string }) {
  const repos = await getRepos(login);
  if (!repos) return null;
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const date = new Intl.DateTimeFormat(locale === "km" ? "km-KH" : "en-GB", { month: "short", year: "numeric" });

  return (
    <section aria-labelledby="repos-title" className="shell py-(--section-y)">
      <Eyebrow>{t("labPage.reposLabel")}</Eyebrow>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
        <RevealWords id="repos-title" lang={locale} text={t("labPage.reposTitle")} className="text-h1" />
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
          <span className="link-draw">{t("labPage.viewAll")}</span>
          <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text" />
          <span className="sr-only">{t("common.newTab")}</span>
        </a>
      </div>
      <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((r) => (
          <li key={r.url} data-reveal>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-[var(--radius-card)] bg-surface p-7 transition-[background-color,box-shadow] duration-300 hover:bg-surface-deep hover:shadow-[0_30px_80px_-40px_var(--glow)]"
            >
              <span className="flex items-start justify-between gap-4">
                <span lang="en" className="font-display text-xl font-semibold tracking-[-0.02em] break-all">
                  {r.name}
                </span>
                <ArrowUpRight aria-hidden strokeWidth={2} className="size-5 shrink-0 text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              {r.description && (
                <span lang="en" className="mt-3 text-body text-muted">
                  {r.description}
                </span>
              )}
              <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-8 text-meta text-muted">
                {r.language && <span lang="en">{r.language}</span>}
                {r.stars > 0 && (
                  <span className="inline-flex items-center gap-1">
                    <Star aria-hidden strokeWidth={1.75} className="size-3.5" />
                    {t("labPage.stars", { count: r.stars })}
                  </span>
                )}
                <span>{t("labPage.updated", { date: date.format(new Date(r.pushedAt)) })}</span>
              </span>
              <span className="sr-only">{t("common.newTab")}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Lab: how this site itself was built, each project running, my latest code. */
export default async function LabPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const notes = t.raw("labPage.site") as { title: string; text: string }[];
  const projects = getProjects(locale);
  const github = activeSocials.find((x) => x.label === "GitHub");

  return (
    <>
      <PageHead label={t("labPage.label")} title={t("labPage.title")} intro={t("labPage.intro")} />

      <section aria-labelledby="site-title" className="shell py-[clamp(6rem,12vw,10rem)]">
        <Eyebrow>{t("labPage.siteLabel")}</Eyebrow>
        <RevealWords id="site-title" lang={locale} text={t("labPage.siteTitle")} className="text-h1 mt-5 max-w-[16ch]" />
        <ol className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((n, i) => (
            <li key={n.title} data-reveal>
              <span aria-hidden className="text-label text-accent-text">
                {pad(i + 1)}
              </span>
              <h3 lang={locale} className="text-h3 mt-3">
                {n.title}
              </h3>
              <p lang={locale} className="text-body mt-3 text-muted">
                {n.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="demos-title" className="shell py-(--section-y)">
        <Eyebrow>{t("labPage.demosLabel")}</Eyebrow>
        <RevealWords id="demos-title" lang={locale} text={t("labPage.demosTitle")} className="text-h1 mt-5 max-w-[16ch]" />
        <p data-reveal className="text-lead mt-6 max-w-[52ch] text-muted">
          {t("labPage.demosIntro")}
        </p>
        <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projects.map((p) => (
            <li key={p.slug} data-reveal>
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-surface transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-40px_var(--glow)]">
                  <ProjectPreview slug={p.slug} media={p.cover} sizes="(min-width: 1024px) 400px, 100vw" />
                </div>
                <span className="mt-4 flex items-baseline justify-between gap-4">
                  <span lang="en" className="text-h3 transition-colors duration-200 group-hover:text-accent-text">
                    {p.name}
                  </span>
                  <span className="text-label text-muted">{t("labPage.demosNote")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {github && (
        <Suspense fallback={null}>
          <Repos login={github.href.replace(/\/$/, "").split("/").pop() ?? ""} href={github.href} />
        </Suspense>
      )}
    </>
  );
}
