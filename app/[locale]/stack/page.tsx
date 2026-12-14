import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { alsoUsed, getCapabilities, getLayers } from "@/data/skills";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { pad } from "@/lib/utils";
import { Eyebrow, RevealWords } from "@/ui/motion/RevealWords";
import { PageHead } from "@/ui/sections/PageHead";

export async function generateMetadata({ params }: PageProps<"/[locale]/stack">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("stackTitle"), description: t("stackDescription"), alternates: alternates(locale, "/stack") };
}

/** Stack: the four layers of a product, one per screenful, then the toolbox. */
export default async function StackPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const layers = getLayers(locale);
  const groups = getCapabilities(locale);

  return (
    <>
      <PageHead label={t("stackPage.label")} title={t("stackPage.title")} intro={t("stackPage.intro")} />

      <section aria-label={t("stack.title")} className="shell flex flex-col gap-[clamp(5rem,12vw,10rem)] py-[clamp(6rem,12vw,10rem)]">
        {layers.map((l, i) => (
          <article key={l.key} aria-labelledby={`layer-${l.key}`} className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p data-reveal className="text-label text-accent-text">
                {pad(i + 1)} / {pad(layers.length)}
              </p>
              <RevealWords
                as="h2"
                id={`layer-${l.key}`}
                lang={locale}
                text={l.title}
                className="mt-4 font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal"
              />
            </div>
            <div data-reveal className="lg:col-span-5 lg:col-start-8 lg:pt-10">
              <p lang={locale} className="text-lead text-fg/90">
                {l.text}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {l.items.map((item) => (
                  <li key={item} lang="en" className="rounded-full bg-surface px-4 py-2 text-meta text-fg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section aria-labelledby="toolbox-title" className="shell pb-(--section-y)">
        <Eyebrow>{t("stackPage.toolboxLabel")}</Eyebrow>
        <RevealWords id="toolbox-title" lang={locale} text={t("stackPage.toolboxTitle")} className="text-h1 mt-5 max-w-[16ch]" />
        <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} data-reveal>
              <h3 lang={locale} className="text-h3">
                {g.title}
              </h3>
              <p lang={locale} className="text-body mt-3 text-muted">
                {g.description}
              </p>
              <ul className="mt-6 flex flex-col gap-2">
                {g.items.map((item) => (
                  <li key={item} lang="en" className="text-body">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-16 text-muted">
          {t("stack.also")}: <span lang="en" className="text-fg">{alsoUsed.join(", ")}</span>
        </p>
      </section>
    </>
  );
}
