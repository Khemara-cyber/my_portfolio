import type { CSSProperties } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { DepthScene } from "@/components/motion/DepthScene";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { cvLink, cvReady, publicEmail } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const z = (depth: number) => ({ "--z": depth }) as CSSProperties;

/**
 * 06 — Contact: one large glass panel. Over its corners, a thin gold orbit
 * (one ring turning slowly, with a bead), a fine sand ring and a small dot
 * float at different depths and drift with the pointer (DepthScene).
 * Headline, a line of text, the email (click to copy), the contact page,
 * the résumé and socials.
 */
export function ContactCta() {
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);

  return (
    <section id="contact" aria-labelledby="contact-cta-title" className="section-y relative scroll-mt-(--nav-h) overflow-hidden">
      <DepthScene className="shell relative">
        <div className="glass relative overflow-hidden rounded-[32px] px-6 py-16 text-center md:px-12 md:py-24 lg:py-28">
          <div className="flex flex-col items-center">
            <SectionLabel index="06">{t("contactCta.label")}</SectionLabel>
            <h2 id="contact-cta-title" className="text-hero mt-6 max-w-[11ch]">
              {t("contactCta.headline")}
            </h2>
            <p className="text-lead mt-7 max-w-[44ch] text-fg/85">{t("contactCta.text")}</p>

            {publicEmail && (
              <div className="mt-10">
                <CopyEmail email={publicEmail} className="glass flex-wrap justify-center gap-x-4 gap-y-1 rounded-full px-6 py-3 text-[1.0625rem] sm:text-lead" />
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" icon={<ArrowUpRight />}>
                {t("contactCta.write")}
              </ButtonLink>
              {cvReady && (
                <ButtonLink href={cv.href} download={cv.download} newTab variant="ghost" icon={<Download />} srHint={t("common.resumeHint")}>
                  {t("common.resume")}
                </ButtonLink>
              )}
              <SocialIcons round />
            </div>
          </div>
        </div>
        {/* Floating shapes */}
        <div aria-hidden className="pointer-events-none absolute inset-x-(--page-x) inset-y-0 z-10">
          {/* A thin gold orbit: two fine rings, the dashed one turning slowly, with a small bead */}
          <div className="depth absolute -top-16 -right-6 size-[min(240px,40vw)] md:-top-20 md:right-[3%]" style={z(0.6)}>
            <div className="absolute inset-0 rounded-full border border-accent/45" />
            <div className="absolute inset-[14%] rounded-full border border-dashed border-accent/35 motion-safe:animate-[spin-slow_50s_linear_infinite]">
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_18px_var(--accent)]" />
            </div>
            <div className="absolute inset-[34%] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
          </div>
          <div className="depth absolute -bottom-12 -left-4 size-[min(120px,26vw)] md:left-[5%]" style={z(1.1)}>
            <div className="float size-full rounded-full border border-sand/40" style={{ "--f": "5s" } as CSSProperties} />
          </div>
          <div className="depth absolute top-[14%] left-[16%] hidden size-2.5 md:block" style={z(1.6)}>
            <div className="float size-full rounded-full bg-sand/80" style={{ "--f": "3.6s" } as CSSProperties} />
          </div>
        </div>

      </DepthScene>
    </section>
  );
}
