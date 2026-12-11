import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseStudy } from "@/components/sections/case/CaseStudy";
import { getProject, projectSlugs } from "@/data/projects";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/work/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug, locale);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: alternates(locale, `/work/${project.slug}`),
    openGraph: { type: "article", url: `/${locale}/work/${project.slug}`, title: project.name, description: project.summary },
  };
}

/**
 * The slug is read inside Suspense so every link to a case study can share
 * one prefetched shell (instant navigation). Known slugs are prerendered.
 */
export default function CaseStudyPage({ params }: PageProps<"/[locale]/work/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden className="min-h-svh" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}
