import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { LanyardCard } from "@/components/motion/LanyardCard";
import { portraitCutout as portrait } from "@/data/about";
import { displayName, getSite, publicEmail, site } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const FACE =
  "relative size-full overflow-hidden rounded-[24px] text-fg ring-1 ring-[rgb(255_255_255/0.09)] shadow-[0_50px_90px_-35px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.1)]";

/** Faint dot texture, strongest at the top. The foil layer lights the same dots. */
const DOTS =
  "pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]";

/** Slot for the clip */
function Slot() {
  return <span aria-hidden className="absolute top-4 left-1/2 z-10 h-2 w-14 -translate-x-1/2 rounded-full bg-black shadow-[inset_0_1px_2px_rgb(0_0_0/0.9)] ring-1 ring-white/10" />;
}

/** Light that moves with the card (see .badge-glare/.badge-foil in globals.css) */
function Light() {
  return (
    <>
      <span aria-hidden className="badge-foil">
        <span />
      </span>
      <span aria-hidden className="badge-glare" />
      <span aria-hidden className="badge-shine" />
      <span aria-hidden className="badge-rim" />
    </>
  );
}

/** A decorative barcode, the same every build (bar widths come from the text) */
function Barcode({ seed }: { seed: string }) {
  const bars: number[] = [];
  let h = 7;
  for (let i = 0; bars.length < 46; i++) {
    h = (h * 31 + seed.charCodeAt(i % seed.length)) % 9973;
    bars.push(1 + (h % 3));
  }
  return (
    <div aria-hidden className="flex h-9 items-stretch justify-center gap-[2px] opacity-60">
      {bars.map((w, i) => (
        <span key={i} className="bg-fg" style={{ width: w, opacity: i % 7 === 3 ? 0.45 : 1 }} />
      ))}
    </div>
  );
}

/**
 * Hero badge on a lanyard (LanyardCard does the strap physics, the light and the flip).
 * Black, and kept to a few words.
 * Front: my photo under a soft spotlight, name and role over the bottom.
 * Back: name and role, a decorative barcode, where I'm based and my email.
 */
export function HeroCard() {
  const t = useTranslations("hero");
  const tc = useTranslations("hero.card");
  const locale = useLocale() as Locale;
  const name = displayName(locale);
  const { location } = getSite(locale);

  const front = (
    <div data-theme="dark" className={`${FACE} bg-[radial-gradient(90%_60%_at_50%_32%,#2b2b2b,#141414_55%,#070707)]`}>
      <span aria-hidden className={DOTS} />
      <Light />
      <Slot />
      {/* Photo larger than the card: head and shoulders, the sides run off the edges */}
      <div className="absolute -inset-x-[22%] top-[11%] bottom-[6%] origin-bottom transition-transform duration-700 ease-out group-hover/badge:scale-[1.03]">
        <Image src={portrait.src} alt={portrait.alt} fill preload fetchPriority="high" sizes="440px" className="object-contain object-bottom" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_bottom,transparent,rgb(7_7_7/0.55)_38%,rgb(7_7_7/0.94)_72%,#070707)]" />
      <div className="absolute inset-x-5 bottom-5">
        <p lang={locale} className="font-display text-[1.75rem] leading-[1.02] font-semibold tracking-[-0.035em] [&:lang(km)]:leading-snug [&:lang(km)]:tracking-normal">
          {name.full}
        </p>
        <p className="text-ui mt-2 text-fg/70">{t("role")}</p>
      </div>
    </div>
  );

  const back = (
    <div data-theme="dark" className={`${FACE} flex flex-col bg-[radial-gradient(100%_70%_at_50%_20%,#222,#0f0f0f_60%,#070707)] px-6 pt-14 pb-6`}>
      <span aria-hidden className={DOTS} />
      <Light />
      <Slot />
      <div className="relative flex flex-1 flex-col items-center justify-center text-center">
        <p lang={locale} className="font-display text-4xl font-semibold tracking-[-0.03em] [&:lang(km)]:tracking-normal">
          {name.short}
        </p>
        <p className="text-ui mt-2 text-fg/70">{t("role")}</p>
        <div className="mt-8 w-full max-w-[200px]">
          <Barcode seed={site.name.full} />
        </div>
      </div>
      <div className="text-meta relative space-y-1 border-t border-[rgb(255_255_255/0.12)] pt-4 text-center text-fg/75">
        <p>
          {location.city}, {location.country}
        </p>
        {publicEmail && (
          <p lang="en" className="text-fg/90 [overflow-wrap:anywhere]">
            {publicEmail}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <LanyardCard
      front={front}
      back={back}
      strapText={site.name.short.toUpperCase()}
      toBack={tc("toBack")}
      toFront={tc("toFront")}
    />
  );
}
