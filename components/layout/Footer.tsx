import { ArrowDown } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { BackToTop } from "@/components/ui/BackToTop";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { KhmerMotif } from "@/components/ui/KhmerOrnament";
import { LocalTime } from "@/components/ui/LocalTime";
import { SocialIcons } from "@/components/ui/SocialIcons";
import Link from "next/link";
import { activeSocials, cvReady, publicEmail, site } from "@/data/site";

/** Column label: Geist Mono, 12px, uppercase, muted */
const labelCls = "text-label text-muted";
/** Footer link: 15px, full text colour, accent on hover/focus (150ms), 44px tall */
const linkCls =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-fg transition-colors duration-150 hover:text-accent-ink focus-visible:text-accent-ink";

const PAGES = [{ label: "Home", href: "/" }, ...site.nav];

/**
 * Site footer on its own --surface band (the single contact call-to-action
 * is the zoom-out section on Home, so the footer doesn't repeat one):
 *   1. who I am · pages · contact · follow (12-col grid; 2×2 on phones)
 *   2. copyright, Khmer ornament, Phnom Penh time + back to top
 * Empty items (unset socials, missing CV) are left out.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <InView variant="fade" className="shell pt-16 pb-8">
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
                  <a href={site.cv.href} download={site.cv.fileName} className={linkCls}>
                    Résumé
                    <ArrowDown aria-hidden strokeWidth={1.25} className="size-3.5" />
                    <span className="sr-only">(PDF download)</span>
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

        {/* Bottom bar */}
        <div className="mt-12 grid items-center gap-4 border-t border-line pt-6 text-[0.8125rem] text-muted md:mt-16 md:grid-cols-[1fr_auto_1fr]">
          <p>
            &copy; <CurrentYear /> {site.name.full}. All rights reserved.
          </p>
          <KhmerMotif className="text-muted opacity-50 md:justify-self-center" size="h-4 w-24" />
          <div className="flex items-center gap-6 md:justify-self-end">
            <p className="tabular-nums">
              <LocalTime /> <span className="sr-only">in </span>
              <span>{site.location.city}</span>
            </p>
            <BackToTop />
          </div>
        </div>
      </InView>
    </footer>
  );
}
