import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getLayers } from "@/data/skills";
import { LAYERS, getTech, techByKey } from "@/data/tech";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { pad } from "@/lib/utils";
import { Eyebrow } from "@/ui/motion/text";
import { RevealText } from "@/ui/motion/RevealText";
import { ExplodedStack, ProjectChip, type LayerView } from "@/ui/sections/stack/ExplodedStack";
import { FlowDiagram } from "@/ui/sections/stack/FlowDiagram";
import { TechLogo } from "@/ui/tech/TechLogo";

export async function generateMetadata({ params }: PageProps<"/[locale]/stack">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("stackTitle"), description: t("stackDescription"), alternates: alternates(locale, "/stack") };
}

/** Phones, tablets and reduced motion: the four layers as plain cards. */
function LayerCards({ layers, className }: { layers: LayerView[]; className: string }) {
  return (
    <ol className={className}>
      {layers.map((l, i) => (
        <li key={l.key} className="rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-8">
          <p className="text-label text-muted">
            <span className="text-accent-text tabular-nums">{pad(i + 1)}</span> / {pad(layers.length)}
          </p>
          <h3 className="text-h2 mt-3">{l.title}</h3>
          <p className="text-body mt-3 max-w-[52ch] text-muted">{l.text}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {l.tools.map((t) => (
              <li key={t.key} lang="en" className="flex items-center gap-2.5 text-body">
                <TechLogo tech={t} className="size-5" />
                {t.name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/**
 * Stack: how the layers of a product fit together, not just a list.
 * 1. Title, and the main logos lighting up one by one.
 * 2. The exploded stack (desktop) / layer cards (phones, reduced motion).
 * 3. Every tool, grouped by layer, with where I used it.
 * 4. How the pieces connect: one request, browser to database and back.
 * 5. Also built with. (The footer brings the contact invitation.)
 */
export default async function StackPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const tech = getTech(locale);
  const byKey = techByKey(locale);
  const layerCopy = getLayers(locale);
  const layers: LayerView[] = LAYERS.map((key) => {
    const copy = layerCopy.find((l) => l.key === key)!;
    const tools = tech.filter((x) => x.layer === key);
    return { key, title: copy.title, text: copy.text, tools };
  });
  const main = tech.filter((x) => x.layer !== "also");
  const also = tech.filter((x) => x.layer === "also");
  const titleLines = t.raw("stackPage.titleLines") as string[];
  const flow = t.raw("stackPage.flow") as Parameters<typeof FlowDiagram>[0]["labels"];

  return (
    <>
      {/* 1. Header */}
      <section aria-labelledby="stack-title" className="shell pt-[calc(var(--nav-h)+clamp(3rem,9vw,7rem))] pb-[clamp(4rem,8vw,6rem)]">
        <p className="text-label text-accent-text">{t("stackPage.label")}</p>
        <h1 id="stack-title" lang={locale} aria-label={titleLines.join(" ")} className="mt-5 font-display text-[clamp(3rem,8.5vw,8rem)] leading-[0.95] font-bold tracking-[-0.045em] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal">
          {titleLines.map((line, i) => (
            <span key={i} aria-hidden className="line-mask">
              <span>
                {line}
              </span>
            </span>
          ))}
        </h1>
        <p lang={locale} className="text-lead mt-7 max-w-[48ch] text-muted">
          {t("stackPage.intro")}
        </p>
        {/* Hover one: it lifts and shows its name, the rest step back */}
        <ul className="group/row mt-12 flex flex-wrap items-center gap-x-7 gap-y-8 md:mt-16">
          {main.map((x) => (
            <li
              key={x.key}
              className="group/tech relative transition-[opacity,translate] duration-(--dur-small) ease-(--ease-out) group-hover/row:opacity-35 hover:-translate-y-0.5 hover:opacity-100!"
            >
              <span className="block">
                <TechLogo tech={x} label className="size-7 text-fg md:size-8" />
              </span>
              <span
                aria-hidden
                lang="en"
                className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 translate-y-1 text-[0.75rem] whitespace-nowrap text-muted opacity-0 transition-[opacity,translate] duration-(--dur-small) ease-out group-hover/tech:translate-y-0 group-hover/tech:opacity-100"
              >
                {x.name}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. The exploded stack */}
      <div className="hidden lg:motion-safe:block">
        <ExplodedStack layers={layers} labels={{ title: t("stackPage.layersTitle") }} />
      </div>
      <section aria-label={t("stackPage.layersTitle")} className="shell pb-(--section-y) lg:motion-safe:hidden">
        <LayerCards layers={layers} className="grid gap-4 md:grid-cols-2" />
      </section>

      {/* 3. Every tool, and where I used it */}
      <section aria-labelledby="tools-title" className="shell py-(--section-y)">
        <RevealText id="tools-title" lang={locale} text={t("stackPage.toolsTitle")} className="text-h1 max-w-[18ch]" />
        <div className="mt-16 flex flex-col gap-16 lg:mt-20">
          {layers.map((l) => (
            <div key={l.key} className="grid gap-6 border-t border-border pt-8 lg:grid-cols-12 lg:gap-10">
              <h3 lang={locale} className="text-h3 lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:col-span-3 lg:self-start">
                {l.title}
              </h3>
              <ul data-reveal="fade" className="grid gap-3 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
                {l.tools.map((x) => (
                  <li
                    key={x.key}
                   
                   
                    className="group/tech flex flex-col rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-[border-color,translate] duration-(--dur-small) ease-(--ease-out) focus-within:-translate-y-0.5 focus-within:border-border-strong hover:-translate-y-0.5 hover:border-border-strong"
                  >
                    <span className="flex items-center gap-3">
                      <TechLogo tech={x} className="size-7" />
                      <span lang="en" className="font-display text-lg font-semibold tracking-[-0.01em]">
                        {x.name}
                      </span>
                    </span>
                    {x.use && (
                      <p lang={locale} className="text-body mt-4 text-muted">
                        {x.use}
                      </p>
                    )}
                    {x.concepts && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {x.concepts.map((c) => (
                          <li key={c} lang="en" className="rounded-full bg-surface-deep px-2.5 py-1 text-[0.75rem] text-fg/85">
                            {c}
                          </li>
                        ))}
                      </ul>
                    )}
                    {x.usedIn.length > 0 && (
                      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-5">
                        <span className="mr-1 text-meta text-muted">{t("stackPage.usedIn")}</span>
                        {x.usedIn.map((p) => (
                          <ProjectChip key={p.slug} project={p} />
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How the pieces connect */}
      <section aria-labelledby="flow-title" className="shell py-(--section-y)">
        <RevealText id="flow-title" lang={locale} text={t("stackPage.flowTitle")} className="text-h1 max-w-[18ch]" />
        <p lang={locale} className="text-lead mt-6 max-w-[48ch] text-muted">
          {t("stackPage.flowIntro")}
        </p>
        <div className="mt-14 lg:mt-20">
          <FlowDiagram tech={byKey} labels={flow} alt={t("stackPage.flowAlt")} />
        </div>
      </section>

      {/* 5. Also built with */}
      <section aria-labelledby="also-title" className="shell pb-[clamp(3rem,6vw,5rem)]">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-border pt-10">
          <Eyebrow className="text-muted!">
            <span id="also-title">{t("stackPage.alsoTitle")}</span>
          </Eyebrow>
          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            {also.map((x) => (
              <li key={x.key} lang="en" className="group/tech flex items-center gap-3 text-lead">
                <TechLogo tech={x} className="size-7" />
                {x.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
