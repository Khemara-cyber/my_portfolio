import { ArrowDown } from "lucide-react";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { KhmerKnot } from "@/components/ui/KhmerOrnament";
import { LocalTime } from "@/components/ui/LocalTime";
import { SocialIcons } from "@/components/ui/SocialIcons";
import Link from "next/link";
import { activeSocials, cvLinkProps, cvReady, publicEmail, site } from "@/data/site";

/** Column label: Geist Mono, 12px, uppercase, muted */
const labelCls = "text-label text-muted";
/** Footer link: 15px, full text colour, accent on hover/focus (150ms), 44px tall */
const linkCls =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-fg transition-colors duration-150 hover:text-accent-ink focus-visible:text-accent-ink";

const PAGES = [{ label: "Home", href: "/" }, ...site.nav];

/**
 * Site footer on its own --surface band (the single contact call-to-action
 * is the contact section on Home, so the footer doesn't repeat one):
 *   1. who I am · pages · contact · follow (12-col grid; 2×2 on phones)
 *   2. copyright, the Khmer line, and a status line like an IDE status bar
 * Empty items (unset socials, missing CV) are left out.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell pt-16 pb-8">
        {/* Four columns */}
        <div className="grid-12 gap-y-10">
          <div className="col-span-2 md:col-span-4 lg:col-span-4">
            <p className="font-display text-[1.5rem] leading-tight tracking-[-0.01em]">{site.name.full}</p>
            <p className="mt-3 max-w-[32ch] text-[0.9375rem] text-muted">
              Full-stack engineer based in {site.location.city}, {site.location.country}.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 text-[0.9375rem]">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              Open to work
            </p>
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-4 lg:col-span-2 lg:col-start-6">
            <p className={labelCls}>Pages</p>
            <ul className="mt-4">
              {PAGES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-4 lg:col-span-3">
            <p className={labelCls}>Contact</p>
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
                <a href={site.phone.href} className={linkCls}>
                  {site.phone.display}
                </a>
              </li>
              {cvReady && (
                <li>
                  <a {...cvLinkProps} className={linkCls}>
                    Résumé
                    <ArrowDown aria-hidden strokeWidth={1.25} className="size-3.5" />
                    <span className="sr-only">(PDF, opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {activeSocials.length > 0 && (
            <div className="col-span-2 md:col-span-4 lg:col-span-2 lg:col-start-11">
              <p className={labelCls}>Follow</p>
              <SocialIcons className="mt-2" />
            </div>
          )}
        </div>

        {/* Bottom bar: copyright · the Khmer line · an IDE-style status line */}
        <div className="mt-12 grid items-center gap-4 border-t border-line pt-6 text-[0.8125rem] text-muted md:mt-16 lg:grid-cols-[1fr_auto_1fr]">
          <p>
            &copy; <CurrentYear /> {site.name.full}
          </p>
          <KhmerKnot width={120} className="hidden text-accent lg:block lg:justify-self-center" />
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.6875rem] tracking-[0.02em] lg:justify-self-end">
            <span className="tabular-nums">
              {site.location.city} <LocalTime withZone={false} />
            </span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-1.5 rounded-full bg-accent" />
              Open to work
            </span>
            <span aria-hidden>·</span>
            <span>Built with Next.js</span>
            {process.env.BUILD_MONTH && (
              <>
                <span aria-hidden>·</span>
                <span>Last updated {process.env.BUILD_MONTH}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
