import type { Metadata } from "next";
import { InView } from "@/components/motion/InView";
import { WorkCarousel } from "@/components/sections/work/WorkCarousel";
import { WorkIndex } from "@/components/sections/work/WorkIndex";
import { KhmerDivider } from "@/components/ui/KhmerOrnament";
import { projects } from "@/data/projects";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Case studies: NexHire, ESAME and KhmerCraft — full-stack web projects by Khemara.",
};

export default function WorkPage() {
  return (
    <>
      <header className="shell pt-[calc(var(--nav-h)+clamp(64px,12vh,144px))] pb-16 md:pb-24">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <p className="text-label text-muted">(01) — Work</p>
            <h1 className="text-display-xl mt-8">
              Selected <em className="text-accent-ink">work</em>
            </h1>
          </div>
          <InView variant="fade" className="col-span-4 md:col-span-2 lg:col-span-3 lg:col-start-10">
            <p className="text-muted">
              {pad(projects.length)} full projects: a job platform, an online exam system and a
              marketplace for Cambodian artisans.
            </p>
          </InView>
        </div>
      </header>

      <WorkCarousel projects={projects} />

      <section aria-labelledby="index-title" className="shell section-y">
        <div className="grid-12 mb-12 gap-y-6 md:mb-16">
          <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">(02) — Index</p>
          <h2 id="index-title" className="text-h1 col-span-4 md:col-span-8 lg:col-span-9">
            Every project, <em>filtered</em>
          </h2>
        </div>
        <WorkIndex projects={projects} />
        <KhmerDivider className="mt-24" />
      </section>
    </>
  );
}
