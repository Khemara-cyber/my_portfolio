import type { Metadata } from "next";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { Experience } from "@/components/sections/home/Experience";
import { FeaturedProject } from "@/components/sections/home/FeaturedProject";
import { Hero } from "@/components/sections/home/Hero";
import { SelectedWork } from "@/components/sections/home/SelectedWork";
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
      <FeaturedProject />
      <SelectedWork />
      <Capabilities />
      <Experience />
      <ContactCta />
    </>
  );
}
