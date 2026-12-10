import type { Metadata } from "next";
import { Suspense } from "react";
import { CaseStudy } from "@/components/sections/case/CaseStudy";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", url: `/work/${project.slug}`, title: project.name, description: project.summary },
  };
}

/**
 * The slug is read inside Suspense so every link to a case study can share
 * one prefetched shell (instant navigation). Known slugs are prerendered in
 * full; the fallback only shows mid-navigation, under the page wipe.
 */
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden className="min-h-svh" />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}
