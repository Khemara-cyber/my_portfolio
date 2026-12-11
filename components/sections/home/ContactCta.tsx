import { Download } from "lucide-react";
import { ZoomOutScene } from "@/components/motion/ZoomOutScene";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { useLocale, useTranslations } from "next-intl";
import { cvLink, cvReady, publicEmail } from "@/data/site";
import type { Locale } from "@/i18n/routing";

/**
 * 06 — Contact, on --bg with a very faint glow behind the headline. Zoom-out scene: "Let's talk." shrinks from 3× to
 * its place while the section is pinned; email, résumé and icons fade up
 * in the last 30% of the scroll.
 */
export function ContactCta() {
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);
  return (
    <ZoomOutScene id="contact" labelledBy="contact-cta-title" className="relative overflow-hidden">
      <div aria-hidden className="glow absolute top-1/2 left-1/2 aspect-square w-[min(760px,120vw)] -translate-1/2 opacity-60" />
      <div className="shell section-y relative flex flex-col items-center text-center md:min-h-svh md:justify-center">
        <div data-zo-rest>
          <SectionLabel index="06">{t("contactCta.label")}</SectionLabel>
        </div>
        <h2 id="contact-cta-title" data-zo-title className="text-hero mt-6 max-w-[12ch] will-change-transform">
          {t("contactCta.headline")}
        </h2>
        <div data-zo-rest className="mt-10 max-w-[44ch]">
          <p className="text-subsection">{t("contactCta.title")}</p>
          <p className="text-body mt-4 text-muted">{t("contactCta.text")}</p>
        </div>
        {publicEmail && (
          <div data-zo-rest className="mt-12">
            <CopyEmail email={publicEmail} className="flex-wrap justify-center gap-x-4 gap-y-1 text-[1.0625rem] sm:text-lead" />
          </div>
        )}
        <div data-zo-rest className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {cvReady && (
            <ButtonLink href={cv.href} download={cv.download} newTab icon={<Download />} srHint={t("common.resumeHint")}>
              {t("common.resume")}
            </ButtonLink>
          )}
          <SocialIcons round />
        </div>
      </div>
    </ZoomOutScene>
  );
}
