import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { BackToTop } from "@/components/ui/BackToTop";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { KhmerMotif } from "@/components/ui/KhmerOrnament";
import { LocalTime } from "@/components/ui/LocalTime";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { activeSocials, cvReady, publicEmail, site } from "@/data/site";

/** Column label: Geist Mono, 12px, uppercase, muted */
const labelCls = "text-label text-muted";
/** Footer link: 15px, full text colour, accent on hover/focus (150ms), 44px tall */
const linkCls =
  "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] text-fg transition-colors duration-150 hover:text-accent-ink focus-visible:text-accent-ink";

const PAGES = [{ label: "Home", href: "/" }, ...site.nav];

/**
 * Site footer, the closing of every page, on its own --surface band:
 *   1. a closing line + "Get in touch"
 *   2. who I am · pages · contact · follow (12-col grid; 2×2 on phones)
 *   3. copyright, Khmer ornament, Phnom Penh time + back to top
 * Empty items (unset socials, missing CV) are left out.
 */
export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <InView variant="fade" className="shell pt-24 pb-8">
        {/* Row 1: closing line */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[18ch] font-display text-[2rem] leading-[1.05] tracking-[-0.02em] md:text-[2.75rem] lg:text-[3.25rem]">
            Let&rsquo;s build something <em className="text-accent-ink">together</em>.
          </p>
          <TransitionLink
            href="/contact"
            className="group/cta inline-flex min-h-12 shrink-0 items-center gap-3 self-start rounded-xs bg-accent px-6 text-label text-on-accent transition-colors duration-150 hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg lg:self-auto"
          >
            Get in touch
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.25}
              className="size-4 transition-transform duration-150 ease-out group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </TransitionLink>
        </div>

        {/* Row 2: four columns */}
        <div className="grid-12 mt-12 gap-y-10 border-t border-line pt-12 md:mt-16 md:pt-16">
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
                  <TransitionLink href={item.href} className={linkCls}>
                    {item.label}
                  </TransitionLink>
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

        {/* Row 3: bottom bar */}
        <div className="mt-16 grid items-center gap-4 border-t border-line pt-6 text-[0.8125rem] text-muted md:mt-20 md:grid-cols-[1fr_auto_1fr]">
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
