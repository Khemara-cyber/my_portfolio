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
 * 05 — Contact. Zoom-out scene: "Let's talk." shrinks from 3× to
 * its place while the section is pinned; email, résumé and icons fade up
 * in the last 30% of the scroll.
 */
export function ContactCta() {
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);
  return (
    <ZoomOutScene id="contact" labelledBy="contact-cta-title" className="relative overflow-hidden border-t border-line">
      <div className="shell section-y flex flex-col items-center text-center md:min-h-svh md:justify-center">
        <div data-zo-rest>
          <SectionLabel index="05">{t("contactCta.label")}</SectionLabel>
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
            <CopyEmail email={publicEmail} className="text-lead" />
          </div>
        )}
        <div data-zo-rest className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {cvReady && (
            <ButtonLink href={cv.href} download={cv.download} newTab variant="outline" icon={<Download />} srHint={t("common.resumeHint")}>
              {t("common.resume")}
            </ButtonLink>
          )}
          <SocialIcons />
        </div>
      </div>
    </ZoomOutScene>
  );
}
