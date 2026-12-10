import type { Metadata } from "next";
import { WorkIndex } from "@/components/sections/work/WorkIndex";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/work" },
  title: "Work",
  description: "Case studies: NexHire, ESAME and KhmerCraft — full-stack web projects by Khemara.",
};

export default function WorkPage() {
  return (
    <div className="shell page-top pb-(--section-y)">
      <header className="grid-12 items-end gap-y-6 pb-12 md:pb-16">
        <h1 className="text-h1 col-span-4 md:col-span-5 lg:col-span-6">Work</h1>
        <p className="col-span-4 max-w-[44ch] text-muted md:col-span-3 lg:col-span-4 lg:col-start-9">
          Three web projects: a job platform, an online exam system built in a team of four, and a marketplace for
          Cambodian artisans.
        </p>
      </header>
      <WorkIndex projects={projects} />
    </div>
  );
}
