import type { CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { OpenOnScroll } from "@/components/motion/OpenOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { alsoUsed, getLayers } from "@/data/skills";
import type { Locale } from "@/i18n/routing";

/**
 * 03 — The stack, layer by layer. Left: an exploded isometric view of four
 * glass plates (interface, server, data, ship) that spread apart as the
 * section scrolls in. Right: each layer explained with the tools I use for
 * it. Hovering or focusing a layer on the right lights up its plate.
 */
export function Stack() {
  const t = useTranslations("stack");
  const layers = getLayers(useLocale() as Locale);

  return (
    <section id="stack" aria-labelledby="stack-title" className="layers shell section-y relative scroll-mt-(--nav-h)">
      <SectionLabel index="03">{t("label")}</SectionLabel>
      <h2 id="stack-title" className="text-section mt-5 max-w-[16ch]">
        {t("title")}
      </h2>
      <p className="text-body mt-5 max-w-[52ch] text-muted">{t("intro")}</p>

      <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
        {/* Exploded view */}
        <OpenOnScroll className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-6">
          <div aria-hidden className="glow absolute inset-[10%]" />
          <div className="absolute inset-0 grid place-items-center [perspective:1600px]">
            <div className="preserve-3d relative size-[58%] [transform:rotateX(58deg)_rotateZ(-40deg)]">
              {[...layers].reverse().map((l, i) => (
                <div
                  key={l.key}
                  data-plane={l.key}
                  className="plane absolute inset-0 rounded-[22px] border transition-[background-color,border-color,box-shadow] duration-300"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span lang="en" className="text-label absolute bottom-4 left-5 text-[0.625rem] text-fg/80">
                    {String(layers.length - i).padStart(2, "0")} · {l.title}
                  </span>
                  <span className="absolute top-4 right-4 flex gap-1.5">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-1.5 rounded-full bg-fg/30" />
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </OpenOnScroll>

        {/* Layers explained */}
        <ol className="flex flex-col gap-3 lg:col-span-6">
          {layers.map((l, i) => (
            <li key={l.key} data-layer={l.key} data-reveal className="card card-hover group/layer p-6 md:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-h3 flex items-baseline gap-3">
                  <span lang="en" className="text-label text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {l.title}
                </h3>
              </div>
              <p className="text-ui mt-3 text-muted">{l.text}</p>
              <ul lang="en" className="mt-5 flex flex-wrap gap-2">
                {l.items.map((s) => (
                  <li key={s} className="chip transition-colors duration-200 group-hover/layer:border-accent/60">
                    {s}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <p className="text-meta mt-6 text-muted lg:ml-[50%] lg:pl-4">
        {t("also")} <span lang="en">{alsoUsed.join(" · ")}</span>
      </p>
    </section>
  );
}
