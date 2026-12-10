import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { bio, interests, languages, languagesNote, portrait, principles } from "@/data/about";
import { education } from "@/data/experience";
import { cvReady, site } from "@/data/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: `About ${site.name.short} — ${site.description}`,
};

/** A quiet sub-heading inside the reading column. */
function Subhead({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-label border-b border-line pb-3 text-muted">
      {children}
    </h2>
  );
}

export default function AboutPage() {
  const [lead, ...rest] = bio.filter((p) => filled(p));
  const years = [filled(education.started), filled(education.expectedGraduation)].filter(Boolean).join(" – ");

  const facts = [
    { term: "Based in", value: `${site.location.city}, ${site.location.country}` },
    {
      term: "Education",
      value: `${education.degree}, ${education.school}${years ? ` · ${years}` : ""}`,
    },
    { term: "Year", value: filled(education.currentYear) },
    { term: "GPA", value: education.gpa },
    {
      term: "Languages",
      value: [...languages.map((l) => `${l.name} (${l.level.toLowerCase()})`), filled(languagesNote)].filter(Boolean).join(", "),
    },
    { term: "Open to", value: filled(site.availability.openTo) },
  ].filter((f): f is { term: string; value: string } => Boolean(f.value));

  return (
    <div className="shell page-top pb-(--section-y)">
      <div className="grid gap-y-10 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-x-12 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-x-20">
        {/* Photo: stays in view beside the text on large screens */}
        <div className="max-w-[360px]">
          <figure className="relative aspect-[4/5] overflow-hidden bg-surface md:sticky md:top-[calc(var(--nav-h)+32px)]">
            <Image
              src={portrait.src}
              alt={portrait.alt}
              fill
              priority
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 260px, 92vw"
              className="object-cover object-[50%_35%]"
            />
          </figure>
        </div>

        {/* Reading column: ~66 characters a line */}
        <div className="max-w-[640px]">
          <h1 className="text-h1">About</h1>

          {lead && <p className="mt-8 text-[1.25rem] leading-[1.5]">{lead}</p>}
          {rest.map((p, i) => (
            <p key={i} className="mt-5 text-[1.0625rem] leading-[1.7] text-muted">
              {p}
            </p>
          ))}

          {principles.length > 0 && (
            <section aria-labelledby="principles-title" className="mt-14">
              <Subhead id="principles-title">How I work</Subhead>
              <dl className="divide-y divide-line">
                {principles.map((p) => (
                  <div key={p.title} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-medium">{p.title}</dt>
                    <dd className="text-muted">{p.text}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section aria-labelledby="details-title" className="mt-14">
            <Subhead id="details-title">Details</Subhead>
            <dl className="divide-y divide-line">
              {facts.map((f) => (
                <div key={f.term} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {interests && (
            <section aria-labelledby="interests-title" className="mt-14">
              <Subhead id="interests-title">Outside of code</Subhead>
              <p className="mt-4">{interests}</p>
            </section>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
            {cvReady && (
              <ButtonLink href={site.cv.href} download={site.cv.fileName} srHint="(PDF)" icon={<ArrowDown strokeWidth={1.25} />}>
                Download résumé
              </ButtonLink>
            )}
            <TransitionLink href="/work" className="u-link inline-flex min-h-11 items-center">
              See my work
            </TransitionLink>
            <TransitionLink href="/contact" className="u-link inline-flex min-h-11 items-center">
              Get in touch
            </TransitionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
