import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getProjects } from "@/content/projects";
import type { Locale } from "@/i18n/routing";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { ProjectFeature } from "@/features/work/project-feature";
import { WorkStack } from "@/features/home/work-stack";

/**
 * Home: the three projects, each running live in its frame.
 * The section is a sheet that slides up over the pinned hero (it overlaps
 * the end of the hero's pin); on desktop the projects then stack as cards
 * (<WorkStack>).
 */
export function Work() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const projects = getProjects(locale);

  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate z-10 bg-bg pt-[clamp(6rem,14vw,10rem)] pb-(--section-y) motion-safe:-mt-[55svh] motion-safe:rounded-t-[24px] motion-safe:shadow-(--shadow-sheet)">
      <div className="shell">
        <div className="relative flex flex-col items-center text-center">
          <Eyebrow>{t("work.label")}</Eyebrow>
          <RevealText id="work-title" lang={locale} text={t("work.title")} className="text-h1 mt-5 max-w-[16ch]" />
          <p className="text-lead mt-6 max-w-[52ch] text-muted">
            {t("work.intro")}
          </p>
        </div>

        <WorkStack className="mt-[clamp(5rem,10vw,8rem)] flex flex-col gap-[clamp(7rem,14vw,12rem)]">
          {projects.map((p, i) => (
            // On desktop each panel is a sheet: its own background, a 40px
            // margin above its content (undone by the negative margin), sticky
            <div
              key={p.slug}
              data-panel
              className="lg:motion-safe:sticky lg:motion-safe:top-(--stick) lg:motion-safe:-mt-10 lg:motion-safe:rounded-t-[24px] lg:motion-safe:bg-bg lg:motion-safe:pt-10 lg:motion-safe:shadow-(--shadow-sheet) lg:motion-safe:first:shadow-none"
            >
              <ProjectFeature project={p} index={i} total={projects.length} stacked />
            </div>
          ))}
        </WorkStack>

        <div className="mt-[clamp(5rem,10vw,8rem)] flex justify-center">
          <ButtonLink href="/work" variant="secondary" icon={<ArrowRight />}>
            {t("work.seeAll")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
