import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getProjects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { Eyebrow, RevealWords } from "@/ui/motion/RevealWords";
import { ButtonLink } from "@/ui/primitives/Button";
import { Light } from "@/ui/primitives/Light";
import { ProjectFeature } from "@/ui/sections/work/ProjectFeature";

/** Home: the three projects, each running live in its frame. */
export function Work() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const projects = getProjects(locale);

  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate z-10 pt-[clamp(6rem,14vw,10rem)] pb-(--section-y) motion-safe:-mt-[30svh]">
      <div className="shell">
        <div className="relative flex flex-col items-center text-center">
          <Light className="-top-1/2 left-1/2 w-[min(900px,140vw)] -translate-x-1/2" />
          <Eyebrow>{t("work.label")}</Eyebrow>
          <RevealWords id="work-title" lang={locale} text={t("work.title")} className="text-h1 mt-5 max-w-[16ch]" />
          <p data-reveal className="text-lead mt-6 max-w-[52ch] text-muted">
            {t("work.intro")}
          </p>
        </div>

        <div className="mt-[clamp(5rem,10vw,8rem)] flex flex-col gap-[clamp(7rem,14vw,12rem)]">
          {projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} index={i} total={projects.length} />
          ))}
        </div>

        <div data-reveal className="mt-[clamp(5rem,10vw,8rem)] flex justify-center">
          <ButtonLink href="/work" variant="secondary" icon={<ArrowRight />}>
            {t("work.seeAll")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
