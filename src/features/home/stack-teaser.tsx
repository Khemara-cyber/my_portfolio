import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getLayers } from "@/content/skills";
import { getTech } from "@/content/tech";
import type { Locale } from "@/i18n/routing";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RevealText } from "@/components/motion/reveal-text";
import { ButtonLink } from "@/components/ui/button";
import { TechLogo } from "@/components/ui/tech-logo";

/**
 * Home: the four layers of a product as columns, each with the logos of
 * what I use there. The logos come in one after another; hovering a
 * column brings its logos up to full brightness.
 */
export function StackTeaser() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const layers = getLayers(locale);
  const tech = getTech(locale);

  return (
    <section aria-labelledby="stack-title" className="shell py-(--section-y)">
      <Eyebrow>{t("stack.label")}</Eyebrow>
      <RevealText id="stack-title" lang={locale} text={t("stack.title")} className="text-h1 mt-5 max-w-[14ch]" />
      <p className="text-lead mt-6 max-w-[52ch] text-muted">
        {t("stack.intro")}
      </p>

      <ul className="mt-16 grid border-t border-border sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {layers.map((l, col) => (
          <li
            key={l.key}
            className="group/col border-b border-border py-8 sm:px-6 sm:odd:pl-0 lg:border-b-0 lg:border-l lg:px-7 lg:first:border-l-0 lg:first:pl-0"
          >
            <p className="text-label text-muted">
              0{col + 1}
            </p>
            <h3 lang={locale} className="text-h3 mt-3">
              {l.title}
            </h3>
            <ul className="mt-6 flex flex-col gap-3.5">
              {tech
                .filter((x) => x.layer === l.key)
                .map((x) => (
                  <li key={x.key} className="text-fg/70 transition-colors duration-(--dur-small) group-hover/col:text-fg">
                    {/* the reveal sits on an inner span so it doesn't take over the hover transition */}
                    <span className="flex items-center gap-3">
                      <TechLogo tech={x} className="size-5" />
                      <span lang="en" className="text-body">
                        {x.name}
                      </span>
                    </span>
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-14">
        <ButtonLink href="/stack" variant="ghost" icon={<ArrowRight />}>
          {t("home.stackCta")}
        </ButtonLink>
      </div>
    </section>
  );
}
