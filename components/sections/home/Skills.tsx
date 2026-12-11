import { createElement } from "react";
import type { IconType } from "react-icons";
import {
  SiAngular,
  SiCloudinary,
  SiDart,
  SiDrizzle,
  SiFlutter,
  SiGit,
  SiNeon,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale, useTranslations } from "next-intl";
import { getCapabilities, techMarquee } from "@/data/skills";
import type { Locale } from "@/i18n/routing";

const ICONS: Record<string, IconType> = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  angular: SiAngular,
  flutter: SiFlutter,
  postgresql: SiPostgresql,
  neon: SiNeon,
  drizzle: SiDrizzle,
  cloudinary: SiCloudinary,
  vercel: SiVercel,
  git: SiGit,
  dart: SiDart,
};

/** Brand icon for a skill, matched by name ("PostgreSQL (Neon)" → PostgreSQL). */
const ICON_FOR = [...techMarquee[0], ...techMarquee[1]].filter((c) => c.icon);
function iconFor(item: string) {
  const chip = ICON_FOR.find((c) => item.startsWith(c.name));
  return chip?.icon ? createElement(ICONS[chip.icon], { "aria-hidden": true, className: "size-3.5 text-accent-ink" }) : null;
}

function SkillChip({ item, quiet }: { item: string; quiet?: boolean }) {
  return (
    <li lang="en" className={quiet ? "chip" : "chip border-line-strong/50 text-fg"}>
      {iconFor(item)}
      {item}
    </li>
  );
}

/**
 * 04 — Skills: one --surface card with three groups (Frontend / Backend /
 * Tools), each a cloud of chips with brand icons. "Also worked with"
 * items are quieter.
 */
export function Skills() {
  const t = useTranslations("skills");
  const capabilities = getCapabilities(useLocale() as Locale);
  return (
    <section id="skills" aria-labelledby="skills-title" className="shell section-y">
      <SectionLabel index="04">{t("label")}</SectionLabel>
      <h2 id="skills-title" className="text-section mt-5 max-w-[20ch]">
        {t("title")}
      </h2>

      <div data-reveal className="card mt-12 grid gap-10 p-6 md:grid-cols-3 md:gap-0 md:p-0">
        {capabilities.map((cap, i) => (
          <div key={cap.title} className={i > 0 ? "md:border-l md:border-line md:p-8" : "md:p-8"}>
            <h3 className="text-h3">{cap.title}</h3>
            <p className="mt-2 text-ui text-muted">{cap.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {cap.items.map((item) => (
                <SkillChip key={item} item={item} />
              ))}
            </ul>
            {cap.also && (
              <>
                <p className="text-label mt-6 text-muted">{cap.also.label}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {cap.also.items.map((item) => (
                    <SkillChip key={item} item={item} quiet />
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
