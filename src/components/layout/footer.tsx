import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { activeSocials, displayName, getSite, publicEmail, site } from "@/content/site";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { CurrentYear } from "@/components/ui/current-year";
import { Light } from "@/components/ui/light";

const linkCls = "inline-flex min-h-10 items-center text-fg/85 transition-colors duration-(--dur-small) hover:text-accent-text";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-label text-muted">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/**
 * The end of every page.
 * 1. One last spotlight: the invitation to talk (hidden on /contact,
 *    which is that conversation).
 * 2. A calm index: who I am in a line, the pages, where to find me, where
 *    I'm based.
 * 3. My name, set huge across the full width and fading into the dark,
 *    as the closing frame.
 * Language and theme live in the header, so they're not repeated here.
 */
export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { location } = getSite(locale);
  const pages = [{ key: "home", href: "/" } as const, ...site.nav, { key: "journey", href: "/journey" } as const, { key: "resume", href: "/resume" } as const];

  return (
    <footer className="relative isolate overflow-hidden">
      <section data-footer-cta aria-labelledby="footer-cta" className="shell relative flex flex-col items-center pt-(--section-y) pb-28 text-center md:pb-36">
        <div aria-hidden className="breathe pointer-events-none absolute inset-0 -z-10">
          <Light strong className="bottom-[-55%] left-1/2 w-[min(1100px,160vw)] -translate-x-1/2" />
        </div>
        <p className="text-label text-accent-text">
          {t("common.contact")}
        </p>
        {/* Scales 0.92 → 1 with the scroll as the section enters (desktop);
            the glow behind grows with it */}
        <h2
          id="footer-cta"
          data-scale-scrub
          lang={locale}
          className="mt-6 max-w-[14ch] font-display text-[clamp(2.75rem,7.5vw,7rem)] leading-[0.98] font-bold tracking-[-0.045em] [&:lang(km)]:max-w-[18ch] [&:lang(km)]:leading-[1.3] [&:lang(km)]:tracking-normal"
        >
          {t("footer.closing")}
        </h2>
        <div className="mt-10 flex flex-col items-center gap-5">
          <ButtonLink href="/contact" icon={<ArrowUpRight />}>
            {t("footer.write")}
          </ButtonLink>
          {publicEmail && (
            <div className="flex flex-col items-center gap-1 text-muted min-[480px]:flex-row min-[480px]:gap-3">
              <span>{t("footer.or")}</span>
              <CopyEmail email={publicEmail} className="justify-center text-fg max-[479px]:flex-col max-[479px]:gap-1" />
            </div>
          )}
        </div>
      </section>

      <div className="shell grid gap-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo className="text-fg" />
          <p lang={locale} className="mt-5 max-w-[34ch] text-muted">
            {t("hero.sentence")}
          </p>
        </div>

        <nav aria-label={t("footer.footerNav")} className="lg:col-span-3">
          <Column title={t("footer.pages")}>
            <ul className="grid grid-cols-2 gap-x-6">
              {pages.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
        </nav>

        <div className="lg:col-span-4 lg:pl-6">
          <Column title={t("footer.connect")}>
            <ul>
              {publicEmail && (
                <li>
                  <a href={`mailto:${publicEmail}`} lang="en" className={`${linkCls} break-all`}>
                    {publicEmail}
                  </a>
                </li>
              )}
              <li>
                <a href={site.phone.href} lang="en" className={linkCls}>
                  {site.phone.display}
                </a>
              </li>
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={`${linkCls} group gap-1`}>
                    <span lang="en">{s.label}</span>
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-3.5 text-accent-text transition-transform duration-(--dur-small) group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only">{t("common.newTab")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Column>
          <p lang={locale} className="mt-8 text-meta text-muted">
            {t("about.basedIn")} {location.city}, {location.country}
          </p>
        </div>
      </div>

      <div className="shell flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-meta text-muted">
        <p>{t.rich("footer.rights", { year: () => <CurrentYear /> })}</p>
        <p lang={locale}>{t("hero.role")}</p>
      </div>

      {/* Closing frame: my name across the full width, fading into the dark,
          its top half showing above the bottom edge; it rises from below as
          the footer comes in (scrubbed). Khmer, set to the same rules: the
          Khmer face reserves a tall band above its letters for stacked
          vowels (empty in this word), so the top margin pulls the ink up to
          where the English sits (ink 0.63em below the line box top against
          0.046em); 45vw spans the width like the English; the bottom margin
          crops it to the same share (about half its height). */}
      <p
        aria-hidden
        data-rise-scrub
        lang={locale}
        className="pointer-events-none mt-6 -mb-[0.2em] text-center font-display text-[23.5vw] leading-[0.8] font-bold tracking-[-0.055em] whitespace-nowrap select-none [background-image:linear-gradient(to_bottom,color-mix(in_oklab,var(--text)_18%,transparent),transparent_80%)] bg-clip-text text-transparent [&:lang(km)]:mt-[calc(1.5rem-0.584em)] [&:lang(km)]:-mb-[0.68em] [&:lang(km)]:text-[45vw] [&:lang(km)]:leading-[0.86] [&:lang(km)]:tracking-normal"
      >
        {displayName(locale).short}
      </p>
    </footer>
  );
}
