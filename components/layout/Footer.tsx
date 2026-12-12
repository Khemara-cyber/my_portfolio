import { ArrowDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { LocalTime } from "@/components/ui/LocalTime";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { Logo } from "@/components/layout/Logo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { activeSocials, cvLink, cvReady, displayName, getSite, publicEmail, site } from "@/data/site";

/** Column label: Geist Mono, 12px, uppercase, muted */
const labelCls = "text-label text-muted";
/** Footer link: 15px, muted, full text on hover/focus (200ms), 44px tall */
const linkCls =
  "inline-flex min-h-11 items-center gap-2 text-ui text-muted transition-colors duration-200 hover:text-fg focus-visible:text-fg";

const PAGES = [{ key: "home", href: "/" } as const, ...site.nav];

/**
 * Site footer: a deep navy band with a faint coral light at the top.
 *   1. who I am · pages · contact · follow (12-col grid; 2×2 on phones)
 *   2. my short name as a giant wordmark, fading into the band
 *   3. copyright, local time and the language switcher
 * Empty items (unset socials, missing CV) are left out.
 */
export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const cv = cvLink(locale);
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-deep">
      <div aria-hidden className="absolute top-0 left-1/2 h-px w-[min(900px,90vw)] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,var(--accent),transparent)]" />
      <div aria-hidden className="glow absolute -top-40 left-1/2 aspect-[2/1] w-[min(900px,120vw)] -translate-x-1/2 opacity-50" />
      <div className="shell relative pt-20 pb-8">
        {/* Four columns */}
        <div className="grid-12 gap-y-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <Logo />
            <p lang={locale} className="font-display mt-6 text-2xl font-semibold tracking-[-0.03em] [&:lang(km)]:tracking-normal">{displayName(locale).full}</p>
            <p className="mt-3 max-w-[32ch] text-ui text-muted">
              {t("footer.tagline")}
            </p>
          </div>

          <nav aria-label={t("footer.footerNav")} className="col-span-2 md:col-span-4 lg:col-span-2 lg:col-start-6">
            <p className={labelCls}>{t("footer.pages")}</p>
            <ul className="mt-4">
              {PAGES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <p className={labelCls}>{t("footer.contact")}</p>
            <ul className="mt-4">
              {publicEmail && (
                <li className="flex flex-wrap items-center gap-x-3">
                  <a href={`mailto:${publicEmail}`} className={`${linkCls} [overflow-wrap:anywhere]`}>
                    {publicEmail.split("@")[0]}
                    <wbr />@{publicEmail.split("@")[1]}
                  </a>
                  <CopyEmail email={publicEmail} compact />
                </li>
              )}
              <li>
                <a href={site.phone.href} lang="en" className={linkCls}>
                  {site.phone.display}
                </a>
              </li>
              {cvReady && (
                <li>
                  <a {...cv} className={linkCls}>
                    {t("common.resume")}
                    <ArrowDown aria-hidden strokeWidth={1.5} className="size-3.5" />
                    <span className="sr-only">{t("common.resumeHint")}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {activeSocials.length > 0 && (
            <div className="col-span-2 md:col-span-4 lg:col-span-2 lg:col-start-11">
              <p className={labelCls}>{t("footer.follow")}</p>
              <SocialIcons round className="mt-4" />
            </div>
          )}
        </div>

        {/* Wordmark */}
        <p
          aria-hidden
          lang={locale}
          className="font-display pointer-events-none mt-16 -mb-[0.12em] bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--text)_22%,transparent),transparent_85%)] bg-clip-text text-center text-[clamp(4.5rem,21vw,19rem)] leading-[0.9] font-bold tracking-[-0.06em] text-transparent select-none [&:lang(km)]:text-[clamp(3.5rem,15vw,13rem)] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal"
        >
          {displayName(locale).short}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-meta text-muted">
          <p>{t.rich("footer.rights", { year: () => <CurrentYear /> })}</p>
          <div className="flex items-center gap-5">
            <p className="text-micro hidden items-center gap-2 sm:flex">
              <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-accent" />
              {getSite(locale).location.city} · <LocalTime />
            </p>
            <LanguageSwitcher place="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
