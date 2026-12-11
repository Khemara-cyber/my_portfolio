import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { WorkGrid } from "@/components/sections/work/WorkGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getProjects } from "@/data/projects";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("workTitle"), description: t("workDescription"), alternates: alternates(locale, "/work") };
}

/** Work: a short intro, then every project as a card in a 2-column grid. */
export default async function WorkPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const projects = getProjects(locale);

  return (
    <MotionProvider>
      <header className="shell page-top relative pb-12 md:pb-16">
        <SectionLabel>{t("work.label")}</SectionLabel>
        <h1 className="text-section mt-6">{t("workPage.title")}</h1>
        <p className="text-body mt-6 max-w-[52ch] text-muted">{t("workPage.intro", { count: projects.length })}</p>
      </header>

      <section aria-labelledby="all-title" className="shell pb-(--section-y)">
        <h2 id="all-title" className="sr-only">
          {t("workPage.all")}
        </h2>
        <WorkGrid projects={projects} />
      </section>
    </MotionProvider>
  );
}
