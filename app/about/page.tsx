import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink } from "@/components/ui/Button";
import { KhmerDivider } from "@/components/ui/KhmerOrnament";
import { bio, interests, languages, languagesNote, portrait, principles } from "@/data/about";
import { education } from "@/data/experience";
import { capabilities } from "@/data/skills";
import { cvLinkProps, cvReady, site } from "@/data/site";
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
  const years = [filled(education.started), filled(education.expectedGraduation)].filter(Boolean);

  return (
    <>
      {/* Intro: portrait + bio */}
      <section aria-labelledby="about-title" className="shell page-top">
        <p className="text-label text-muted">(02) — About</p>
        <h1 id="about-title" className="text-h1 mt-5">
          Hello, I&rsquo;m <em className="text-accent-ink">{site.name.short}</em>.
        </h1>

        <div className="grid-12 mt-12 gap-y-12 md:mt-16">
          {/* The only photo on the site */}
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            {portrait.src && (
              <Parallax className="aspect-[4/5] w-full max-w-[400px] border border-line bg-surface">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 400px, 92vw"
                  className="object-cover object-top"
                />
              </Parallax>
            )}
            <p className="text-label mt-3 text-muted">
              {site.location.city} · {site.location.coordinates}
            </p>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-7 lg:col-start-6">
            <div className="flex flex-col gap-6">
              {paragraphs.map((p, i) => (
                <InView key={i} delay={i * 0.05}>
                  <p className={cn(i === 0 ? "text-h3" : "max-w-[60ch] text-muted")}>{p}</p>
                </InView>
              ))}
            </div>

            <dl className="mt-12 border-t border-line">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[10rem_1fr]">
                  <dt className="text-label pt-0.5 text-muted">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              {cvReady && (
                <ButtonLink
                  href={cvLinkProps.href}
                  download={cvLinkProps.download}
                  newTab
                  srHint="(PDF, opens in a new tab)"
                  icon={<ArrowDown strokeWidth={1.25} />}
                >
                  Download résumé
                </ButtonLink>
              )}
              <ButtonLink href="/contact" variant={cvReady ? "outline" : "primary"} icon={<ArrowUpRight strokeWidth={1.25} />}>
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section aria-labelledby="principles-title" className="shell section-y-tight">
        <div className="grid-12 gap-y-6 border-t border-line pt-12 md:pt-16">
          <h2 id="principles-title" className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">
            How I work
          </h2>
          <ol className="col-span-4 grid gap-10 md:col-span-6 md:grid-cols-3 lg:col-span-8 lg:col-start-5">
            {principles.map((p, i) => (
              <li key={p.title}>
                <InView delay={i * 0.06}>
                  <h3 className="text-h3">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.text}</p>
                </InView>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What I work with — the same capabilities as the home page, condensed */}
      <section aria-labelledby="toolkit-title" className="shell pb-(--section-y)">
        <div className="grid-12 gap-y-6 border-t border-line pt-12 md:pt-16">
          <h2 id="toolkit-title" className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">
            (01) — Toolkit
          </h2>
          <div className="col-span-4 grid gap-10 md:col-span-6 md:grid-cols-3 lg:col-span-8 lg:col-start-5">
            {capabilities.map((c, i) => (
              <InView key={c.title} delay={i * 0.08}>
                <h3 className="text-h3">{c.title}</h3>
                <ul className="mt-4 flex flex-col gap-1.5 text-muted">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {c.also && (
                  <p className="text-label mt-4 text-muted">
                    {c.also.label}: <span className="normal-case">{c.also.items.join(", ")}</span>
                  </p>
                )}
              </InView>
            ))}
          </div>
        </div>

        <div className="grid-12 mt-16 gap-y-6 border-t border-line pt-12 md:mt-24 md:pt-16">
          <h2 className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">(02) — Education</h2>
          <InView className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">
            <p className="text-title">{education.degree}</p>
            <p className="mt-2 text-muted">{education.school}</p>
            {years.length > 0 && <p className="text-label mt-4 text-muted">{years.join(" — ")}</p>}
          </InView>
        </div>

        {interests && (
          <div className="grid-12 mt-16 gap-y-6 border-t border-line pt-12 md:mt-24 md:pt-16">
            <h2 className="text-label col-span-4 text-muted md:col-span-2 lg:col-span-3">(03) — Outside of code</h2>
            <InView className="col-span-4 md:col-span-6 lg:col-span-8 lg:col-start-5">
              <p className="text-h3">{interests}</p>
            </InView>
          </div>
        )}

        <KhmerDivider className="mt-24" />
      </section>
    </>
  );
}
