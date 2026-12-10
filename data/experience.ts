/**
 * Timeline: education and roles. Projects live on /work, so they only
 * appear here when they were a role (e.g. backend developer in a team).
 * Add internships or jobs as `kind: "work"`.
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
];
