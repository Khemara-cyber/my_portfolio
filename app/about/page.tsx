import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { Parallax } from "@/components/motion/Parallax";
import { ButtonLink } from "@/components/ui/Button";
import { KhmerDivider } from "@/components/ui/KhmerOrnament";
import { Magnetic } from "@/components/ui/Magnetic";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";
import { bio, interests, languages, languagesNote, portrait } from "@/data/about";
import { education } from "@/data/experience";
import { capabilities } from "@/data/skills";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description: `About ${site.name.short} — ${site.description}`,
};

function isTodo(text: string) {
  return text.trim().startsWith("[TODO");
}

export default function AboutPage() {
  const facts = [
    { term: "Based in", value: `${site.location.city}, ${site.location.country}` },
    { term: "Studying", value: `${education.degree}, ${education.school}` },
    { term: "Year", value: education.currentYear },
    ...(education.gpa ? [{ term: "GPA", value: education.gpa }] : []),
    {
      term: "Languages",
      value: [...languages.map((l) => `${l.name} (${l.level.toLowerCase()})`), ...(languagesNote ? [languagesNote] : [])].join(", "),
    },
    { term: "Open to", value: site.availability.openTo },
  ];

  return (
    <>
      {/* Intro: portrait + bio */}
      <section aria-labelledby="about-title" className="shell pt-[calc(var(--nav-h)+clamp(64px,12vh,144px))]">
        <p className="text-label text-muted">(02) — About</p>
        <h1 id="about-title" className="text-display-xl mt-8">
          Hello, I&rsquo;m <em className="text-accent-ink">{site.name.short}</em>.
        </h1>

        <div className="grid-12 mt-16 gap-y-12 md:mt-24">
          {/* The only photo on the site */}
          <div className="col-span-4 md:col-span-3 lg:col-span-5">
            {portrait.src ? (
              <Parallax className="aspect-[4/5] w-full border border-line">
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, (min-width: 768px) 34vw, 92vw"
                  className="object-cover"
                />
              </Parallax>
            ) : (
              // The placeholder doesn't drift: its TODO label must stay visible.
              <div className="relative aspect-[4/5] w-full border border-line">
                <PortraitPlaceholder label={portrait.todo ?? portrait.alt} />
              </div>
            )}
            <p className="text-label mt-3 text-muted">
              {site.location.city} · {site.location.coordinates}
            </p>
          </div>

          <div className="col-span-4 md:col-span-5 lg:col-span-6 lg:col-start-7">
            <div className="flex flex-col gap-6">
              {bio.map((p, i) => (
                <InView key={i} delay={i * 0.06}>
                  <p className={cn(isTodo(p) ? "text-label text-muted" : i === 0 ? "text-h3" : "text-muted")}>{p}</p>
                </InView>
              ))}
            </div>

            <dl className="mt-12 border-t border-line">
              {facts.map((f) => (
                <div key={f.term} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4 md:grid-cols-[10rem_1fr]">
                  <dt className="text-label pt-0.5 text-muted">{f.term}</dt>
                  <dd className={cn(isTodo(f.value) && "text-label text-muted")}>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <ButtonLink
                  href={site.cv.href}
                  download={site.cv.fileName}
                  srHint="(PDF download)"
                  icon={<ArrowDown strokeWidth={1.25} />}
                >
                  Download résumé
                </ButtonLink>
              </Magnetic>
              <ButtonLink href="/contact" variant="outline" icon={<ArrowUpRight strokeWidth={1.25} />}>
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* What I work with — the same capabilities as the home page, condensed */}
      <section aria-labelledby="toolkit-title" className="shell section-y">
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
            <p className="text-h2">{education.degree}</p>
            <p className="mt-2 text-muted">{education.school}</p>
            <p className="text-label mt-4 text-muted">
              {education.started} — {education.expectedGraduation}
            </p>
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
