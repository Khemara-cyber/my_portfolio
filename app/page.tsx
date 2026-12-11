import type { Metadata } from "next";
import { KhmerSpine } from "@/components/motion/KhmerSpine";
import { Capabilities } from "@/components/sections/home/Capabilities";
import { ContactCta } from "@/components/sections/home/ContactCta";
import { Experience } from "@/components/sections/home/Experience";
import { Hero } from "@/components/sections/home/Hero";
import { LiveWork } from "@/components/sections/home/LiveWork";
import { Statement } from "@/components/sections/home/Statement";
import { JsonLd } from "@/components/ui/JsonLd";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

/**
 * "Built in Cambodia, shipped live." The hero opens through a Khmer arch;
 * below it one Khmer line runs down the page, tying a knot at every section
 * (KhmerSpine), past the work shown as live, coded demos.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <KhmerSpine>
        <Statement />
        <LiveWork />
        <Capabilities />
        <Experience />
        <ContactCta />
      </KhmerSpine>
    </>
  );
}
