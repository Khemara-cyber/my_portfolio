import type { Metadata } from "next";
import { InView } from "@/components/motion/InView";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/ui/LocalTime";
import { activeSocials, cvReady, publicEmail, site } from "@/data/site";
import { filled } from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: `Get in touch with ${site.name.short}, a full-stack engineer in ${site.location.city}.`,
};

export default function ContactPage() {
  // The form sends through lib/contact.ts (Resend); on failure it falls back to the email address.
  const showForm = publicEmail !== null;

  const status = [
    filled(site.availability.openTo),
    filled(site.availability.remote),
    filled(site.availability.startDate) && `from ${site.availability.startDate}`,
  ]
    .filter(Boolean)
    .join(" · ");
  const replyTime = filled(site.availability.replyTime);

  return (
    <div className="shell page-top pb-(--section-y)">
      <div className="grid-12 gap-y-14">
        <section aria-labelledby="contact-title" className={showForm ? "col-span-4 md:col-span-8 lg:col-span-5" : "col-span-4 md:col-span-6"}>
          <h1 id="contact-title" className="text-h1">
            Contact
          </h1>
          <p className="mt-5 max-w-[40ch] text-[1.0625rem] leading-[1.6] text-muted">
            {showForm
              ? "Questions about my work, a role or a project. Email is quickest; the form works too."
              : "Questions about my work, a role or a project: reach me through the links below."}
          </p>

          <InView variant="fade">
          <dl className="mt-10 flex flex-col divide-y divide-line border-y border-line">
            {publicEmail && (
              <div className="py-4">
                <dt className="text-label text-muted">Email</dt>
                <dd className="mt-1.5">
                  <CopyEmail email={publicEmail} className="text-[1.25rem] leading-tight" />
                </dd>
              </div>
            )}
            <div className="py-4">
              <dt className="text-label text-muted">Phone</dt>
              <dd className="mt-1.5">
                <a href={site.phone.href} className="u-link inline-flex min-h-11 items-center text-[1.25rem] leading-tight">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            {status && (
              <div className="py-4">
                <dt className="text-label text-muted">Available for</dt>
                <dd className="mt-1.5">{status}</dd>
              </div>
            )}
            {(activeSocials.length > 0 || cvReady) && (
              <div className="py-4">
                <dt className="text-label text-muted">Elsewhere</dt>
                <dd className="mt-0.5 flex flex-wrap gap-x-6">
                  {activeSocials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="u-link inline-flex min-h-11 items-center">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ))}
                  {cvReady && (
                    <a href={site.cv.href} download={site.cv.fileName} className="u-link inline-flex min-h-11 items-center">
                      Résumé<span className="sr-only"> (PDF)</span>
                    </a>
                  )}
                </dd>
              </div>
            )}
            <div className="py-4">
              <dt className="text-label text-muted">Local time, {site.location.city}</dt>
              <dd className="mt-1.5">
                <LocalTime />
                {replyTime && <span className="block text-[0.9375rem] text-muted">{replyTime}</span>}
              </dd>
            </div>
          </dl>
          </InView>
        </section>

        {showForm && (
          <section aria-labelledby="form-title" className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <h2 id="form-title" className="text-h2">
              Send a message
            </h2>
            <InView delay={0.05}>
              <ContactForm email={publicEmail!} className="mt-8" />
            </InView>
          </section>
        )}
      </div>
    </div>
  );
}
