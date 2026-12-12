import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CountUp } from "@/components/motion/CountUp";
import { Tilt } from "@/components/motion/Tilt";
import { LocalTime } from "@/components/ui/LocalTime";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Link } from "@/i18n/navigation";
import { portrait } from "@/data/about";
import { getEducation } from "@/data/experience";
import { getSite } from "@/data/site";
import { getStats } from "@/data/skills";
import type { Locale } from "@/i18n/routing";

const card = "card card-hover h-full overflow-hidden";

/**
 * 01 — At a glance: a bento of glass cards that tilt toward the pointer.
 * Who I am (with a link to About), where I am (a turning wireframe globe and
 * the live time in Phnom Penh), what I'm studying, one real number and the
 * tools I use every day. Facts only: everything comes from data/*.
 */
export function Glance() {
  const locale = useLocale() as Locale;
  const t = useTranslations("glance");
  const site = getSite(locale);
  const edu = getEducation(locale);
  const stats = getStats(locale);
  const api = stats.find((s) => s.prefix === "~") ?? stats[1];

  return (
    <section id="glance" aria-labelledby="glance-title" className="shell section-y scroll-mt-(--nav-h)">
      <SectionLabel index="01">{t("label")}</SectionLabel>
      <h2 id="glance-title" className="text-section mt-5 max-w-[18ch]">
        {t("title")}
      </h2>

      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
        {/* Who */}
        <Tilt className="md:col-span-6 lg:col-span-5 lg:row-span-2" max={5}>
          <article className={`${card} flex flex-col`}>
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-sand ring-1 ring-line-strong">
                <Image src={portrait.src} alt="" fill sizes="64px" loading="eager" className="object-cover object-top" />
              </div>
              <div>
                <p className="text-h3">{t("whoTitle")}</p>
                <p className="text-micro mt-1 text-muted">{t("whoMeta")}</p>
              </div>
            </div>
            <p className="text-body mt-8 text-fg/85">{t("whoText")}</p>
            <p className="text-body mt-4 text-muted">{t("whoText2")}</p>
            <Link href="/about" className="group/more text-label mt-auto inline-flex min-h-11 items-center gap-2 pt-8 text-accent-ink">
              <span className="link-draw">{t("whoLink")}</span>
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
            </Link>
          </article>
        </Tilt>

        {/* Where: globe + live time */}
        <Tilt className="md:col-span-3 lg:col-span-4">
          <article className={`${card} relative min-h-[240px]`}>
            <p className="text-label text-muted">{t("whereLabel")}</p>
            <p className="text-h3 mt-3">
              {site.location.city},
              <br />
              {site.location.country}
            </p>
            <p className="mt-6 flex items-baseline gap-2">
              <LocalTime className="font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums" />
              <span className="text-micro text-muted">{t("whereTime")}</span>
            </p>
            <div aria-hidden className="globe absolute -right-10 -bottom-12 size-48 md:size-44 lg:size-52" />
          </article>
        </Tilt>

        {/* Number */}
        <Tilt className="md:col-span-3 lg:col-span-3">
          <article className={`${card} flex min-h-[240px] flex-col justify-between bg-[linear-gradient(150deg,color-mix(in_oklab,var(--accent)_22%,var(--surface))_0%,var(--glass)_70%)]`}>
            <p className="text-label text-muted">{t("numberLabel")}</p>
            <p lang="en" className="font-display text-7xl font-semibold tracking-[-0.05em]">
              {api.prefix}
              <CountUp value={api.value} />
            </p>
            <p className="text-ui text-fg/85">{api.label}</p>
          </article>
        </Tilt>

        {/* Study */}
        <Tilt className="md:col-span-3 lg:col-span-3">
          <article className={`${card} on-sand flex min-h-[220px] flex-col justify-between border-transparent bg-sand text-on-sand`}>
            <p className="text-label opacity-70">{t("studyLabel")}</p>
            <div>
              <p className="text-h3">{edu.degree}</p>
              <p className="text-ui mt-2 opacity-75">{edu.school}</p>
            </div>
          </article>
        </Tilt>

        {/* Daily tools */}
        <Tilt className="md:col-span-3 lg:col-span-4">
          <article className={`${card} flex min-h-[220px] flex-col justify-between`}>
            <p className="text-label text-muted">{t("toolsLabel")}</p>
            <ul lang="en" className="mt-6 flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Git"].map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </article>
        </Tilt>
      </div>
    </section>
  );
}
