import type { Metadata } from "next";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { Experience } from "@/components/sections/home/Experience";
import { FeaturedProject } from "@/components/sections/home/FeaturedProject";
import { Hero } from "@/components/sections/home/Hero";
import { Numbers } from "@/components/sections/home/Numbers";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { Skills } from "@/components/sections/home/Skills";
import { Statement } from "@/components/sections/home/Statement";
import { JsonLd } from "@/components/ui/JsonLd";
import { isLocale } from "@/i18n/routing";
import { alternates, personJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: alternates(locale, ""), openGraph: { url: `/${locale}` } };
}

/** Home: hero, statement, featured, work, skills, numbers, education, contact. */
export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Statement />
      <FeaturedProject />
      <SelectedWork />
      <Skills />
      <Numbers />
      <Experience />
      <ContactCta />
    </>
  );
}
