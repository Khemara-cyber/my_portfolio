import type { Metadata } from "next";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { Experience } from "@/components/sections/home/Experience";
import { Glance } from "@/components/sections/home/Glance";
import { Hero } from "@/components/sections/home/Hero";
import { Principles } from "@/components/sections/home/Principles";
import { Stack } from "@/components/sections/home/Stack";
import { Work } from "@/components/sections/home/Work";
import { JsonLd } from "@/components/ui/JsonLd";
import { isLocale } from "@/i18n/routing";
import { alternates, personJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: alternates(locale, ""), openGraph: { url: `/${locale}` } };
}

/** Home: hero, at a glance, work, the stack, how I work, the path, contact. */
export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Glance />
      <Work />
      <Stack />
      <Principles />
      <Experience />
      <ContactCta />
    </>
  );
}
