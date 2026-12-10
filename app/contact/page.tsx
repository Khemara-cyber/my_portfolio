import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/ui/LocalTime";
import { activeSocials, site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: `Get in touch with ${site.name.short}, a full-stack engineer in ${site.location.city}.`,
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-title" className="shell pt-[calc(var(--nav-h)+clamp(64px,12vh,144px))] pb-24 md:pb-32">
      <p className="text-label text-muted">(03) — Contact</p>
      <h1 id="contact-title" className="text-display-xl mt-8">
        Let&rsquo;s <em className="text-accent-ink">talk</em>.
      </h1>

      <div className="grid-12 mt-16 gap-y-16 md:mt-24">
        {/* Direct channels */}
        <InView variant="fade" className="col-span-4 md:col-span-8 lg:col-span-4">
          <div className="flex flex-col gap-10">
            <div>
              <p className="text-label text-muted">Email</p>
              <CopyEmail email={site.email} className="mt-2 text-[clamp(1.25rem,2vw,1.5rem)] leading-tight" />
            </div>
            <div>
              <p className="text-label text-muted">Status</p>
              <p className="mt-2">{site.availability.openTo}</p>
              <p className="mt-1 text-muted">
                {site.availability.remote} · From {site.availability.startDate}
              </p>
            </div>
            <div>
              <p className="text-label text-muted">Local time</p>
              <p className="mt-2">
                <LocalTime /> <span className="text-muted">in {site.location.city}</span>
              </p>
              <p className="text-label mt-1 text-muted">{site.availability.replyTime}</p>
            </div>
            <div>
              <p className="text-label text-muted">Elsewhere</p>
              <ul className="mt-1">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2"
                    >
                      <span className="link-draw">{s.label}</span>
                      <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={site.cv.href} download={site.cv.fileName} className="inline-flex min-h-11 items-center gap-2">
                    <span className="link-draw">Résumé</span>
                    <ArrowDown aria-hidden strokeWidth={1.25} className="size-3.5 text-accent-ink" />
                    <span className="sr-only">(PDF download)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </InView>

        {/* Form */}
        <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <h2 className="text-h2 mb-10">Send a message</h2>
          {/* [TODO: backend] set CONTACT_DELIVERY=on once lib/contact.ts delivers */}
          <ContactForm email={site.email} deliveryReady={process.env.CONTACT_DELIVERY === "on"} />
        </div>
      </div>
    </section>
  );
}
