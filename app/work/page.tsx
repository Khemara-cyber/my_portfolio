import type { Metadata } from "next";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { WorkCarousel } from "@/components/sections/work/WorkCarousel";
import { WorkGrid } from "@/components/sections/work/WorkGrid";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Case studies: NexHire, ESAME and KhmerCraft — full-stack web projects by Khemara.",
};

/** Work: the featured carousel, then every project in a 2-column grid. */
export default function WorkPage() {
  return (
    <MotionProvider>
      <header className="shell page-top pb-12 md:pb-16">
        <SectionLabel index="02">Work</SectionLabel>
        <h1 className="text-section mt-6">Selected work</h1>
        <p className="text-body mt-6 max-w-[52ch] text-muted">
          {projects.length} full projects: a job platform, an online exam system and a marketplace for Cambodian artisans.
        </p>
      </header>

      <WorkCarousel projects={projects} />

      <section aria-labelledby="all-title" className="shell section-y">
        <h2 id="all-title" className="text-subsection">
          All projects
        </h2>
        <WorkGrid projects={projects} className="mt-12" />
      </section>
    </MotionProvider>
  );
}
