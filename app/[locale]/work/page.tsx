import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getProjects, type Project } from "@/data/projects";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { PageHead } from "@/ui/sections/PageHead";
import { FilterItem, FilterProvider } from "@/ui/sections/work/Filter";
import { ProjectFeature } from "@/ui/sections/work/ProjectFeature";

export async function generateMetadata({ params }: PageProps<"/[locale]/work">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("workTitle"), description: t("workDescription"), alternates: alternates(locale, "/work") };
}

/** Technologies worth filtering by, in this order (only those some project uses). */
const FILTERS = ["Next.js", "Angular", "PostgreSQL", "Drizzle ORM", "Cloudinary"];
/** "Neon PostgreSQL" → "PostgreSQL", "Angular 18" → "Angular" */
const techs = (p: Project) => FILTERS.filter((f) => p.stack.some((s) => s.includes(f)));

/** Work: every project, big, with a filter by technology. */
export default async function WorkPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const projects = getProjects(locale);
  const tags = projects.map(techs);
  const options = FILTERS.filter((f) => tags.some((list) => list.includes(f)));

  return (
    <>
      <PageHead label={t("workPage.label")} title={t("workPage.title")} intro={t("workPage.intro", { count: projects.length })} />
      <section aria-labelledby="all-title" className="shell pb-(--section-y)">
        <h2 id="all-title" className="sr-only">
          {t("workPage.all")}
        </h2>
        <FilterProvider options={options} tags={tags} allLabel={t("workPage.all")}>
          <div className="mt-16 flex flex-col gap-[clamp(7rem,14vw,12rem)] md:mt-24">
            {projects.map((p, i) => (
              <FilterItem key={p.slug} tags={tags[i]}>
                <ProjectFeature project={p} index={i} total={projects.length} priority={i === 0} />
              </FilterItem>
            ))}
          </div>
        </FilterProvider>
      </section>
    </>
  );
}
