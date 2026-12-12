import { useLocale, useTranslations } from "next-intl";
import { Tilt } from "@/components/motion/Tilt";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAbout } from "@/data/about";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * 04 — How I work: four principles as glass cards on a 2×2 grid that tilt
 * toward the pointer. The cards in the right column sit lower, so the grid
 * reads as staggered planes. The first card is solid sand.
 */
export function Principles() {
  const t = useTranslations("approach");
  const { principles } = getAbout(useLocale() as Locale);

  return (
    <section id="approach" aria-labelledby="approach-title" className="shell section-y scroll-mt-(--nav-h)">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
            <SectionLabel index="04">{t("label")}</SectionLabel>
            <h2 id="approach-title" className="text-section mt-5">
              {t("title")}
            </h2>
            <p className="text-body mt-5 max-w-[36ch] text-muted">{t("intro")}</p>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
          {principles.map((p, i) => (
            <li key={p.title} className={cn(i % 2 === 1 && "sm:translate-y-14")}>
              <Tilt>
                <article className={cn("card card-hover flex h-full min-h-[260px] flex-col", i === 0 && "on-sand border-transparent bg-[linear-gradient(160deg,var(--block),var(--block-2))] text-on-block")}>
                  <span lang="en" className={cn("font-display text-6xl font-semibold tracking-[-0.06em]", i === 0 ? "text-on-block/25" : "text-accent-ink/80")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-h3 mt-auto pt-10">{p.title}</h3>
                  <p className={cn("text-ui mt-3", i === 0 ? "text-on-block/75" : "text-muted")}>{p.text}</p>
                </article>
              </Tilt>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
