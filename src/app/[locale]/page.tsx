import type { Metadata } from "next";
import { isLocale } from "@/i18n/routing";
import { alternates, personJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/features/home/hero";
import { Intro } from "@/features/home/intro";
import { StackTeaser } from "@/features/home/stack-teaser";
import { Work } from "@/features/home/work";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { alternates: alternates(locale, ""), openGraph: { url: `/${locale}` } };
}

/** Home: the spotlight, the work, who I am, the stack; the footer is the
 * invitation to talk. (How I work lives on About only.) */
export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Work />
      <Intro />
      <StackTeaser />
    </>
  );
}
