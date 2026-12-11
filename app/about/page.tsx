import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Suspense } from "react";
import { GithubHeatmap } from "@/components/sections/about/GithubHeatmap";
import { EducationTimeline } from "@/components/sections/home/Experience";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { bio, languages, languagesNote, portrait, principles } from "@/data/about";
import { education } from "@/data/experience";
import { activeSocials, cvLinkProps, cvReady, site } from "@/data/site";
import { filled, isTodo } from "@/lib/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: `About ${site.name.short} — ${site.description}`,
};

export default function AboutPage() {
  const facts = [
    { term: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { term: "Studying", value: `${education.degree}, ${education.school}` },
    { term: "Year", value: filled(education.currentYear) },
    ...(education.gpa ? [{ term: "GPA", value: education.gpa }] : []),
    {
      term: "Languages",
      value: [...languages.map((l) => `${l.name} (${l.level.toLowerCase()})`), ...(filled(languagesNote) ? [languagesNote] : [])].join(", "),
    },
    { term: "Open to", value: filled(site.availability.openTo) },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));
  const paragraphs = bio.filter((p) => !isTodo(p));
  const github = activeSocials.find((s) => s.label === "GitHub");

  return (
    <>
      {/* Intro: portrait + bio */}
      <section aria-labelledby="about-title" className="shell page-top">
        <p className="text-label text-muted">About</p>
        <h1 id="about-title" className="text-section mt-6">
          Hello, I&rsquo;m <em className="text-accent-ink">{site.name.short}</em>.
        </h1>

        <div className="grid-12 mt-12 gap-y-12 md:mt-16">
          {/* The only photo on the site */}
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            {portrait.src && (
              <div className="relative aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-xs bg-surface">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 768px) 400px, 92vw"
                  className="object-cover object-top"
                />
              </div>
            )}
            <p className="text-label mt-3 text-muted">
              {site.location.city}, {site.location.country}
            </p>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col gap-6">
              {paragraphs.map((p, i) => (
                <p key={i} className={cn(i === 0 ? "text-h3" : "max-w-[60ch] text-muted")}>{p}</p>
              ))}
            </div>

            <dl className="mt-12 border-t border-line">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[10rem_1fr]">
                  <dt className="text-label pt-1 text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
              {cvReady && (
                <ButtonLink
                  href={cvLinkProps.href}
                  download={cvLinkProps.download}
                  newTab
                  srHint="(PDF, opens in a new tab)"
                  icon={<ArrowDown strokeWidth={1.5} />}
                >
                  Download résumé
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant={cvReady ? "outline" : "primary"} icon={<ArrowUpRight strokeWidth={1.5} />}>
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="principles-title" className="shell section-y">
        <p className="text-label text-muted">How I work</p>
        <h2 id="principles-title" className="text-section mt-6">
          Four habits
        </h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <li key={p.title} className="card">
              <h3 className="text-h3">{p.title}</h3>
              <p className="mt-2 text-ui text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section aria-labelledby="edu-title" className="shell section-y border-t border-line">
        <SectionLabel index="04">Education</SectionLabel>
        <h2 id="edu-title" className="text-section mt-6">
          Studies and projects
        </h2>
        <EducationTimeline className="mt-12" />
      </section>

      {github && (
        <Suspense fallback={null}>
          <GithubHeatmap login={github.href.replace(/\/$/, "").split("/").pop() ?? ""} href={github.href} />
        </Suspense>
      )}
    </>
  );
}
