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
import { getCapabilities, techMarquee, type TechChip } from "@/data/skills";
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

function Chip({ chip, copy }: { chip: TechChip; copy?: boolean }) {
  const Icon = chip.icon ? ICONS[chip.icon] : null;
  return (
    <li lang="en" className={copy ? "marquee-copy flex shrink-0 items-center gap-3 rounded-xs border border-line px-4 py-3 text-ui" : "flex shrink-0 items-center gap-3 rounded-xs border border-line px-4 py-3 text-ui"}>
      {Icon && <Icon aria-hidden className="size-4.5 text-muted" />}
      {chip.name}
    </li>
  );
}

/**
 * One marquee row: the list six times (two equal halves), moved -50% for a
 * seamless loop (35s).
 * Pauses on hover; edges fade out. Screen readers get one plain list.
 * Reduced motion: still, and wrapped.
 */
function Row({ items, reverse }: { items: TechChip[]; reverse?: boolean }) {
  return (
    <div className="marquee" aria-hidden>
      <ul className={reverse ? "marquee-track marquee-reverse" : "marquee-track"}>
        {/* Each half holds the list 3 times, so a half is always wider than the screen */}
        {Array.from({ length: 6 }, (_, n) =>
          items.map((chip) => <Chip key={`${n}-${chip.name}`} chip={chip} copy={n > 0} />),
        )}
      </ul>
    </div>
  );
}

/** 03 — Skills: two marquee rows, then Frontend / Backend / Tools. */
export function Skills() {
  const t = useTranslations("skills");
  const capabilities = getCapabilities(useLocale() as Locale);
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y border-t border-line">
      <div className="shell">
        <SectionLabel index="03">{t("label")}</SectionLabel>
        <h2 id="skills-title" className="text-section mt-6 max-w-[20ch]">
          {t("title")}
        </h2>
      </div>

      <div className="mt-12 flex flex-col gap-4 md:mt-16">
        <Row items={techMarquee[0]} />
        <Row items={techMarquee[1]} reverse />
        <ul className="sr-only">
          {[...techMarquee[0], ...techMarquee[1]].map((c) => (
            <li key={c.name}>{c.name}</li>
          ))}
        </ul>
      </div>

      <div className="shell mt-16 md:mt-24">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {capabilities.map((cap) => (
            <div key={cap.title} data-reveal className="border-t border-line pt-6">
              <h3 className="text-h3">{cap.title}</h3>
              <p className="mt-2 text-ui text-muted">{cap.description}</p>
              <ul lang="en" className="mt-6 flex flex-col gap-2">
                {cap.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {cap.also?.items.map((item) => (
                  <li key={item} className="text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
