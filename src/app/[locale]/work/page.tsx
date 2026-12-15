import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getProjects } from "@/content/projects";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { PageHead } from "@/components/layout/page-head";
import { ProjectFeature } from "@/features/work/project-feature";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("workTitle"), description: t("workDescription"), alternates: alternates(locale, "/work") };
}

/** Work: every project, big. */
export default async function WorkPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const projects = getProjects(locale);

  return (
    <>
      <PageHead label={t("workPage.label")} title={t("workPage.title")} intro={t("workPage.intro", { count: projects.length })} />
      <section aria-labelledby="all-title" className="shell pb-(--section-y)">
        <h2 id="all-title" className="sr-only">
          {t("workPage.all")}
        </h2>
        <div className="mt-16 flex flex-col gap-[clamp(7rem,14vw,12rem)] md:mt-24">
          {projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} total={projects.length} priority={i === 0} />
          ))}
        </div>
      </section>
    </>
  );
}
