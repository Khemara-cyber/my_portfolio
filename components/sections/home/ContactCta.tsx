import { Download } from "lucide-react";
import { ZoomOutScene } from "@/components/motion/ZoomOutScene";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { cvLinkProps, cvReady, publicEmail } from "@/data/site";

/**
 * 05 — Contact. Zoom-out scene: "Let's build something" shrinks from 3× to
 * its place while the section is pinned; email, résumé and icons fade up
 * in the last 30% of the scroll.
 */
export function ContactCta() {
  return (
    <ZoomOutScene labelledBy="contact-cta-title" className="relative overflow-hidden border-t border-line">
      <div className="shell section-y flex flex-col items-center text-center md:min-h-svh md:justify-center">
        <div data-zo-rest>
          <SectionLabel index="05">Contact</SectionLabel>
        </div>
        <h2 id="contact-cta-title" data-zo-title className="text-hero mt-6 max-w-[12ch] will-change-transform">
          Let&rsquo;s build <em className="text-accent-ink">something</em>
        </h2>
        {publicEmail && (
          <div data-zo-rest className="mt-12">
            <CopyEmail email={publicEmail} className="text-lead" />
          </div>
        )}
        <div data-zo-rest className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {cvReady && (
            <ButtonLink href={cvLinkProps.href} download={cvLinkProps.download} newTab variant="outline" icon={<Download />} srHint="(PDF)">
              Résumé
            </ButtonLink>
          )}
          <SocialIcons />
        </div>
      </div>
    </ZoomOutScene>
  );
}
