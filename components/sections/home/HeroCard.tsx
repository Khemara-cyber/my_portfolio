import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { LanyardCard } from "@/components/motion/LanyardCard";
import { portraitCutout as portrait } from "@/data/about";
import { displayName, publicEmail, site } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const FACE =
  "relative size-full overflow-hidden rounded-[24px] text-fg ring-1 ring-[rgb(255_255_255/0.09)] shadow-[0_50px_90px_-35px_rgb(0_0_0/0.9)]";

/** Faint dot texture, strongest at the top and fading out */
const DOTS =
  "pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] bg-[size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]";

/** Slot for the clip */
function Slot() {
  return <span aria-hidden className="absolute top-4 left-1/2 z-10 h-2 w-14 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />;
}

/** A soft sheen that slides across on hover */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-[linear-gradient(105deg,transparent_35%,rgb(255_255_255/0.08)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover/card:translate-x-full"
    />
  );
}

/**
 * Hero card on a lanyard (LanyardCard handles the swing and the flip).
 * Kept deliberately simple, and black.
 * Front: my photo under a soft spotlight, name and role over the bottom.
 * Back: a large faint "K", my name, role and email.
 */
export function HeroCard() {
  const t = useTranslations("hero");
  const tc = useTranslations("hero.card");
  const locale = useLocale() as Locale;
  const name = displayName(locale);

  const front = (
    <div data-theme="dark" className={`${FACE} bg-[radial-gradient(90%_60%_at_50%_32%,#2b2b2b,#141414_55%,#070707)]`}>
      <span aria-hidden className={DOTS} />
      <Slot />
      {/* Photo larger than the card: head and shoulders, the sides run off the edges */}
      <div className="absolute -inset-x-[22%] top-[11%] bottom-[6%] origin-bottom transition-transform duration-700 ease-out group-hover/card:scale-[1.03]">
        <Image src={portrait.src} alt={portrait.alt} fill preload fetchPriority="high" sizes="440px" className="object-contain object-bottom" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_bottom,transparent,rgb(7_7_7/0.55)_38%,rgb(7_7_7/0.94)_72%,#070707)]" />
      <div className="absolute inset-x-5 bottom-5">
        <p lang={locale} className="font-display text-[1.75rem] leading-[1.02] font-semibold tracking-[-0.035em] [&:lang(km)]:leading-snug [&:lang(km)]:tracking-normal">
          {name.full}
        </p>
        <p className="text-ui mt-2 text-fg/70">
          {t("role")}
        </p>
      </div>
      <Sheen />
    </div>
  );

  const back = (
    <div data-theme="dark" className={`${FACE} bg-[radial-gradient(100%_70%_at_50%_20%,#222,#0f0f0f_60%,#070707)]`}>
      <span aria-hidden className={DOTS} />
      <Slot />
      <span
        aria-hidden
        lang="en"
        className="font-display pointer-events-none absolute -right-6 -bottom-16 text-[22rem] leading-none font-semibold tracking-[-0.08em] text-[rgb(255_255_255/0.04)] select-none"
      >
        K
      </span>
      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center">
        <p lang={locale} className="font-display text-4xl font-semibold tracking-[-0.03em] [&:lang(km)]:tracking-normal">
          {name.short}
        </p>
        <p className="text-ui mt-2 text-fg/70">{t("role")}</p>
      </div>
      {publicEmail && (
        <p lang="en" className="text-meta absolute inset-x-6 bottom-6 border-t border-[rgb(255_255_255/0.12)] pt-4 text-center text-fg/80 [overflow-wrap:anywhere]">
          {publicEmail}
        </p>
      )}
      <Sheen />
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
