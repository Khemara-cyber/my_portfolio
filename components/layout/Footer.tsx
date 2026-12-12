import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { LocalTime } from "@/components/ui/LocalTime";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { activeSocials, cvLink, cvReady, displayName, getSite, publicEmail, site } from "@/data/site";

const labelCls = "text-label text-muted";
const linkCls = "group/f inline-flex min-h-10 items-center gap-1.5 text-ui text-fg/80 transition-colors duration-200 hover:text-fg focus-visible:text-fg";
const arrow = "size-3.5 text-muted transition-[translate,color] duration-200 group-hover/f:translate-x-0.5 group-hover/f:-translate-y-0.5 group-hover/f:text-accent-ink";

const PAGES = [{ key: "home", href: "/" } as const, ...site.nav];

/**
 * Footer, editorial: type and hairlines only.
 *   1. a one-line invitation, then my email set large as the headline
 *      (the link draws an underline and nudges its arrow on hover), with copy
 *   2. a four-column index on one grid: pages · contact · elsewhere · local time
 *   3. a quiet base line: copyright, name, language
 * Empty items (unset socials, missing CV, placeholder email) are left out.
 */
export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const cv = cvLink(locale);
  const s = getSite(locale);

  return (
    <footer className="relative border-t border-line bg-bg-deep">
      <div className="shell pt-20 pb-8 md:pt-28">
        {/* 1 · Headline */}
        {publicEmail && (
          <div className="border-b border-line pb-14 md:pb-20">
            <p className="text-ui max-w-[52ch] text-muted">{t("footer.lead")}</p>
            <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-4">
              <a
                href={`mailto:${publicEmail}`}
                lang="en"
                className="group/mail font-display relative inline-flex items-start gap-[0.2em] text-[clamp(1.75rem,5.6vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.045em] [overflow-wrap:normal]"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-[0.04em] transition-[background-size] duration-500 ease-out group-hover/mail:bg-[length:100%_2px] group-focus-visible/mail:bg-[length:100%_2px]">
                  {publicEmail.split("@")[0]}
                  <wbr />@{publicEmail.split("@")[1]}
                </span>
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.5}
                  className="mt-[0.08em] size-[0.6em] shrink-0 text-accent-ink transition-transform duration-300 ease-out group-hover/mail:translate-x-1 group-hover/mail:-translate-y-1"
                />
              </a>
              <CopyEmail email={publicEmail} compact className="mb-2" />
            </div>
          </div>
        )}

        {/* 2 · Index */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 pt-12 md:grid-cols-4 md:pt-14">
          <nav aria-label={t("footer.footerNav")}>
            <p className={labelCls}>{t("footer.pages")}</p>
            <ul className="mt-5">
              {PAGES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={labelCls}>{t("footer.contact")}</p>
            <ul className="mt-5">
              <li>
                <a href={site.phone.href} lang="en" className={linkCls}>
                  {site.phone.display}
                </a>
              </li>
              {cvReady && (
                <li>
                  <a {...cv} className={linkCls}>
                    {t("common.resume")}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrow} />
                    <span className="sr-only">{t("common.resumeHint")}</span>
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact" className={linkCls}>
                  {t("contactCta.write")}
                  <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrow} />
                </Link>
              </li>
            </ul>
          </div>

          {activeSocials.length > 0 && (
            <div>
              <p className={labelCls}>{t("contact.elsewhere")}</p>
              <ul className="mt-5">
                {activeSocials.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" lang="en" className={linkCls}>
                      {label}
                      <ArrowUpRight aria-hidden strokeWidth={1.75} className={arrow} />
                      <span className="sr-only">{t("common.newTab")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <p className={labelCls}>{t("glance.whereTime")}</p>
            <p className="mt-5 flex min-h-10 items-center gap-2.5 text-ui text-fg/80">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              {s.location.city}
            </p>
            <p className="font-display text-3xl font-medium tracking-[-0.03em] tabular-nums">
              <LocalTime />
              <span className="text-micro ml-2 align-middle tracking-normal text-muted">UTC+7</span>
            </p>
          </div>
        </div>

        {/* 3 · Base line */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-line pt-6 md:mt-20">
          <p className="text-meta text-muted">{t.rich("footer.rights", { year: () => <CurrentYear /> })}</p>
          <div className="flex items-center gap-6">
            <p lang={locale} className="text-meta hidden text-muted sm:block">
              {displayName(locale).short} · {t("hero.role")}
            </p>
            <LanguageSwitcher place="footer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
