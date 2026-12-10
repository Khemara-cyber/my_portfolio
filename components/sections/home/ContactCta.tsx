import { ArrowUpRight } from "lucide-react";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { activeSocials, cvReady, publicEmail, site } from "@/data/site";

/**
 * One question and the best way to answer it. The email leads once it's
 * set; until then the first real social profile takes its place, so the
 * section never shows a placeholder address. Nothing hidden or animated.
 */
export function ContactCta() {
  const [primarySocial, ...otherSocials] = activeSocials;
  const secondary = publicEmail ? activeSocials : otherSocials;

  return (
    <section aria-labelledby="contact-cta-title" className="border-t border-line">
      <div className="shell section-y grid-12 items-end gap-y-8">
        <div className="col-span-4 md:col-span-8 lg:col-span-7">
          <h2 id="contact-cta-title" className="text-h1 max-w-[16ch]">
            Hiring, or have a project?
          </h2>
          {publicEmail ? (
            <div className="mt-8">
              <p className="text-[0.9375rem] text-muted">Write to me at</p>
              <CopyEmail email={publicEmail} className="mt-1 text-[clamp(1.25rem,2vw,1.625rem)] leading-tight" />
            </div>
          ) : (
            primarySocial && (
              <div className="mt-8">
                <p className="text-[0.9375rem] text-muted">Find me on {primarySocial.label}</p>
                <a
                  href={primarySocial.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1 inline-flex min-h-11 items-center gap-2 text-[clamp(1.25rem,2vw,1.625rem)] leading-tight"
                >
                  <span className="u-link">{primarySocial.handle}</span>
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-5 text-muted transition-colors duration-150 group-hover:text-accent-ink" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            )
          )}
        </div>

        {(cvReady || secondary.length > 0) && (
          <ul className="col-span-4 flex flex-wrap gap-x-8 gap-y-1 md:col-span-8 lg:col-span-4 lg:col-start-9 lg:justify-end">
            {cvReady && (
              <li>
                <a href={site.cv.href} download={site.cv.fileName} className="u-link inline-flex min-h-11 items-center">
                  Résumé<span className="sr-only"> (PDF)</span>
                </a>
              </li>
            )}
            {secondary.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-link inline-flex min-h-11 items-center">
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
