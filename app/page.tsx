import type { Metadata } from "next";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { Experience } from "@/components/sections/home/Experience";
import { FeaturedProject } from "@/components/sections/home/FeaturedProject";
import { Hero } from "@/components/sections/home/Hero";
import { Numbers } from "@/components/sections/home/Numbers";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
import { Statement } from "@/components/sections/home/Statement";
import { TechMarquee } from "@/components/sections/home/TechMarquee";
import { JsonLd } from "@/components/ui/JsonLd";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <Statement />
      <FeaturedProject />
      <SelectedWork />
      <Capabilities />
      <TechMarquee />
      <Experience />
      <Numbers />
      <ContactCta />
    </>
  );
}
