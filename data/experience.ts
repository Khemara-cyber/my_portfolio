/**
 * Timeline entries. No work experience was provided yet, so the timeline
 * focuses on education and projects. Add `kind: "work"` entries later.
 */

export type TimelineEntry = {
  kind: "education" | "project" | "work" | "award";
  /** Mono date label, e.g. "2023 — 2027" */
  period: string;
  title: string;
  org: string;
  description: string;
  href?: string;
};

export const education = {
  school: "Kirirom Institute of Technology (KIT)",
  degree: "B.Sc. Software Engineering",
  started: "[TODO: start year]",
  expectedGraduation: "[TODO: expected graduation]",
  currentYear: "[TODO: current year of study]",
  gpa: null as string | null, // [TODO: GPA, or leave null to hide]
};

export const timeline: TimelineEntry[] = [
  {
    kind: "education",
    period: `${education.started} — ${education.expectedGraduation}`,
    title: "Software Engineering",
    org: education.school,
    description: "[TODO: one line about your studies or focus at KIT]",
  },
  {
    kind: "project",
    period: "2026",
    title: "Backend developer, ESAME",
    org: "KIT team project · team of 4",
    description:
      "Built about 90 API files for the admin, organization, teacher and student modules and handled the team's Git workflow.",
    href: "/work/esame",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: "NexHire",
    org: "[TODO: solo or team]",
    description:
      "Full-stack job platform with role-based dashboards, messaging, OAuth and an admin panel.",
    href: "/work/nexhire",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: "KhmerCraft",
    org: "[TODO: solo or team]",
    description: "Artisan marketplace in Angular 18 with a reusable product, store and category system.",
    href: "/work/khmercraft",
  },
];
