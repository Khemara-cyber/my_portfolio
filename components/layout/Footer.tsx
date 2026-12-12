import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { LocalTime } from "@/components/ui/LocalTime";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { activeSocials, cvLink, cvReady, displayName, getSite, publicEmail, site } from "@/data/site";

const linkCls =
  "group/f inline-flex min-h-11 items-center gap-1 text-ui text-fg/70 transition-colors duration-200 hover:text-fg focus-visible:text-fg";
const arrowCls =
  "size-3.5 text-muted transition-[translate,color] duration-200 group-hover/f:translate-x-0.5 group-hover/f:-translate-y-0.5 group-hover/f:text-accent-ink";

/**
 * Curtain footer. It sits under the page (sticky at the bottom, behind
 * <main>, which has rounded bottom corners and a shadow), so the page
 * lifts off it as you reach the end. No scripts, so it also works with
 * reduced motion. Always dark navy, in both themes (data-theme="dark").
 *   1. name, role, Phnom Penh time · pages and links in one slim row
 *   2. copyright · language
 *   3. a giant "Khemara" wordmark, cropped by the bottom edge (decorative)
 */
export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const cv = cvLink(locale);
  const s = getSite(locale);
  const name = displayName(locale);

  return (
    <footer data-theme="dark" className="sticky bottom-0 z-0 overflow-hidden bg-bg-deep text-fg">
      <div className="shell relative pt-16 md:pt-24">
        {/* 1 · Who + links */}
        <div className="flex flex-col gap-8 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p lang={locale} className="text-h3 font-display font-semibold tracking-[-0.02em] [&:lang(km)]:tracking-normal">
              {name.full}
            </p>
            <p className="text-ui mt-2 flex flex-wrap items-center gap-x-2 text-muted">
              <span>{t("hero.role")}</span>
              <span aria-hidden>·</span>
              <span>{s.location.city}</span>
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              <LocalTime className="text-fg tabular-nums" />
            </p>
          </div>

          <nav aria-label={t("footer.footerNav")}>
            <ul className="flex flex-wrap items-center gap-x-6 sm:gap-x-7">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li aria-hidden className="hidden h-4 w-px bg-line-strong sm:block" />
              {publicEmail && (
                <li>
                  <a href={`mailto:${publicEmail}`} className={linkCls}>
                    {t("contact.email")}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrowCls} />
                  </a>
                </li>
              )}
              {activeSocials.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" lang="en" className={linkCls}>
                    {label}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrowCls} />
                    <span className="sr-only">{t("common.newTab")}</span>
                  </a>
                </li>
              ))}
              {cvReady && (
                <li>
                  <a {...cv} className={linkCls}>
                    {t("common.resume")}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrowCls} />
                    <span className="sr-only">{t("common.resumeHint")}</span>
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>

        {/* 2 · Base line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-5">
          <p className="text-meta text-muted">{t.rich("footer.rights", { year: () => <CurrentYear /> })}</p>
          <LanguageSwitcher place="footer" />
        </div>
      </div>

      {/* 3 · Wordmark, cropped by the bottom edge */}
      <div aria-hidden className="relative mt-8 select-none overflow-hidden md:mt-4">
        <p
          lang="en"
          className="font-display translate-y-[22%] bg-[linear-gradient(to_bottom,var(--sand)_10%,color-mix(in_srgb,var(--sand)_28%,transparent))] bg-clip-text text-center text-[23.5vw] leading-[0.8] font-semibold tracking-[-0.06em] whitespace-nowrap text-transparent"
        >
          {site.name.short}
        </p>
      </div>
    </footer>
  );
}
