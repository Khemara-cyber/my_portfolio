import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BackToTop } from "@/components/ui/BackToTop";
import { KhmerDivider } from "@/components/ui/KhmerOrnament";
import { LocalTime } from "@/components/ui/LocalTime";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { activeSocials, cvReady, publicEmail, site } from "@/data/site";
import { filled } from "@/lib/content";
import { pad } from "@/lib/utils";

const linkCls = "group/f inline-flex min-h-11 items-center gap-1.5 text-fg";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="shell pt-24 pb-8 md:pt-32">
        <div className="grid-12 gap-y-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="font-display text-[2rem] leading-none tracking-[-0.02em]">{site.name.full}</p>
            <p className="mt-4 max-w-[40ch] text-muted">
              {site.role} in {site.location.city}.
            </p>
            {filled(site.availability.openTo) && (
              <p className="text-label mt-6 flex items-center gap-3">
                <span aria-hidden className="size-1.5 rotate-45 bg-accent" />
                {site.availability.openTo}
              </p>
            )}
            {publicEmail ? (
              <a href={`mailto:${publicEmail}`} className="link-draw mt-4 inline-flex min-h-11 items-center break-all">
                {publicEmail}
              </a>
            ) : (
              <TransitionLink href="/contact" className="link-draw mt-4 inline-flex min-h-11 items-center">
                Send a message
              </TransitionLink>
            )}
          </div>

          <nav aria-label="Footer" className="col-span-2 md:col-span-2 lg:col-span-2 lg:col-start-8">
            <p className="text-label text-muted">Index</p>
            <ul className="mt-6">
              {[{ label: "Home", href: "/" }, ...site.nav].map((item, i) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className={linkCls}>
                    <span aria-hidden className="text-label text-[0.625rem] text-muted">{pad(i)}</span>
                    <span className="link-draw">{item.label}</span>
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-2 lg:col-span-2">
            <p className="text-label text-muted">Elsewhere</p>
            <ul className="mt-6">
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <span className="link-draw">{s.label}</span>
                    <ArrowUpRight strokeWidth={1.25} className="size-3.5 text-muted transition-colors duration-150 group-hover/f:text-accent-ink" aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
              {cvReady && (
              <li>
                <a href={site.cv.href} download={site.cv.fileName} className={linkCls}>
                  <span className="link-draw">Résumé</span>
                  <ArrowDown strokeWidth={1.25} className="size-3.5 text-muted transition-colors duration-150 group-hover/f:text-accent-ink" aria-hidden />
                  <span className="sr-only">(PDF download)</span>
                </a>
              </li>
              )}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-2">
            <p className="text-label text-muted">Local time</p>
            <p className="mt-6 flex min-h-11 items-center">
              <LocalTime />
            </p>
            <p className="text-label mt-2 text-muted">{site.location.coordinates}</p>
          </div>
        </div>

        <KhmerDivider className="mt-24 md:mt-32" />

        <div className="mt-8 flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between">
          <p className="text-label text-muted">
            Designed &amp; built by {site.name.short} &copy; {site.copyrightYear}
          </p>
          {/* Colophon — an editorial habit, and true */}
          <p className="text-label hidden text-muted lg:block">{site.colophon}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
