import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ZoomOutScene } from "@/components/motion/ZoomOutScene";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Magnetic } from "@/components/ui/Magnetic";
import { activeSocials, site } from "@/data/site";

/**
 * (08) Contact — the zoom-out scene. "build" starts filling the screen and
 * settles into the headline; then the ways to reach me appear. One main
 * action (Get in touch); email copy and CV are secondary.
 */
export function ContactCta() {
  return (
    <ZoomOutScene labelledBy="contact-cta-title" className="relative border-t border-line">
      <div data-zo-stage className="relative flex min-h-svh flex-col justify-center overflow-hidden">
        <div className="shell py-[clamp(64px,10vh,128px)]">
          <p data-zo-rest className="text-label text-muted">
            (08) — Contact
          </p>

          <h2 id="contact-cta-title" className="text-display-xl mt-8 text-[clamp(3.5rem,12vw,11rem)]">
            <span className="block">
              <span data-zo-rest className="inline-block">
                Let&rsquo;s
              </span>{" "}
              {/* inline-block so it can scale around its own centre */}
              <span data-zo-word className="inline-block origin-center pr-[0.08em] text-accent-ink italic will-change-transform">
                build
              </span>
            </span>
            <span data-zo-rest className="block pl-[8%] lg:pl-[16.666%]">
              something.
            </span>
          </h2>

          <div className="grid-12 mt-12 items-end gap-y-12 md:mt-16">
            <div data-zo-rest className="col-span-4 md:col-span-5 lg:col-span-6">
              <p className="text-label text-muted">Status</p>
              <p className="mt-3 max-w-[40ch]">
                {site.availability.openTo}. {site.availability.remote}.
              </p>
              <p className="text-label mt-10 text-muted">Email</p>
              <CopyEmail email={site.email} className="mt-2 text-[clamp(1.25rem,2.4vw,2rem)] leading-tight" />
            </div>

            <div data-zo-rest className="col-span-4 flex flex-col gap-8 md:col-span-3 lg:col-span-5 lg:col-start-8 lg:items-end">
              <Magnetic strength={0.4}>
                <ButtonLink href="/contact" icon={<ArrowUpRight strokeWidth={1.25} />} className="min-h-16 px-10">
                  Get in touch
                </ButtonLink>
              </Magnetic>
              <div className="flex flex-wrap gap-x-6 gap-y-1 lg:justify-end">
                <a
                  href={site.cv.href}
                  download={site.cv.fileName}
                  className="text-label inline-flex min-h-11 items-center gap-1.5"
                >
                  <span className="link-draw">Résumé</span>
                  <ArrowDown aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                  <span className="sr-only">(PDF download)</span>
                </a>
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-label inline-flex min-h-11 items-center gap-1.5"
                  >
                    <span className="link-draw">{s.label}</span>
                    <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ZoomOutScene>
  );
}
