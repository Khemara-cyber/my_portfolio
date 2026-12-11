import type { Metadata } from "next";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { WorkCarousel } from "@/components/sections/work/WorkCarousel";
import { WorkIndex } from "@/components/sections/work/WorkIndex";
import { projects } from "@/data/projects";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Case studies: NexHire, ESAME and KhmerCraft — full-stack web projects by Khemara.",
};

export default function WorkPage() {
  return (
    <MotionProvider>
      <header className="shell pt-[calc(var(--nav-h)+clamp(64px,12vh,144px))] pb-16 md:pb-24">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-4 md:col-span-6 lg:col-span-8">
            <p className="text-label text-muted">(01) — Work</p>
            <h1 className="text-section mt-8">
              Selected <em className="text-accent-ink">work</em>
            </h1>
          </div>
          <div className="col-span-4 md:col-span-2 lg:col-span-3 lg:col-start-10">
            <p className="text-muted">
              {pad(projects.length)} full projects: a job platform, an online exam system and a
              marketplace for Cambodian artisans.
            </p>
          </div>
        </div>
      </header>

      <WorkCarousel projects={projects} />

      <section aria-labelledby="index-title" className="shell section-y">
        <div className="grid-12 mb-12 gap-y-6 md:mb-16">
          <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">(02) — Index</p>
          <h2 id="index-title" className="text-section col-span-4 md:col-span-8 lg:col-span-9">
            Every project, <em>filtered</em>
          </h2>
        </div>
        <WorkIndex projects={projects} />
      </section>
    </MotionProvider>
  );
}
