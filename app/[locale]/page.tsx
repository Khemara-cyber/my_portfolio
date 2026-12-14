import type { Metadata } from "next";
import { isLocale } from "@/i18n/routing";
import { alternates, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/ui/primitives/JsonLd";
import { Approach } from "@/ui/sections/home/Approach";
import { Hero } from "@/ui/sections/home/Hero";
import { Intro } from "@/ui/sections/home/Intro";
import { StackTeaser } from "@/ui/sections/home/StackTeaser";
import { Work } from "@/ui/sections/home/Work";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: alternates(locale, ""), openGraph: { url: `/${locale}` } };
}

/** Home: the spotlight, the work, who I am, how I work, the stack. */
export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <noscript>
        <style>{"[data-hero] [data-anim]{opacity:1!important}"}</style>
      </noscript>
      <Hero />
      <Work />
      <Intro />
      <Approach />
      <StackTeaser />
    </>
  );
}
