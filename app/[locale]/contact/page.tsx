import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { activeSocials, cvLink, cvReady, getSite, publicEmail, site } from "@/data/site";
import { isLocale, type Locale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { filled } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("contactTitle"), description: t("contactDescription"), alternates: alternates(locale, "/contact") };
}

export default async function ContactPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const s = getSite(locale);
  const cv = cvLink(locale);
  // The form sends through lib/contact.ts (Resend); on failure it falls back to the email address.
  const showForm = publicEmail !== null;

  const status = [
    filled(s.availability.openTo),
    filled(s.availability.remote),
    filled(s.availability.startDate),
  ]
    .filter(Boolean)
    .join(" · ");
  const replyTime = filled(s.availability.replyTime);

  return (
    <div className="shell page-top pb-(--section-y)">
      <div className="grid-12 gap-y-16">
        <section aria-labelledby="contact-title" className={showForm ? "col-span-4 md:col-span-8 lg:col-span-5" : "col-span-4 md:col-span-6"}>
          <SectionLabel index="05">{t("contactCta.label")}</SectionLabel>
          <h1 id="contact-title" className="text-section mt-6">
            {t("contact.title")}
          </h1>
          <p className="mt-6 max-w-[40ch] text-body text-muted">
            {showForm ? t("contact.introForm") : t("contact.intro")}
          </p>

          <div>
          <dl className="mt-12 flex flex-col divide-y divide-line border-y border-line">
            {publicEmail && (
              <div className="py-4">
                <dt className="text-label text-muted">{t("contact.email")}</dt>
                <dd className="mt-2">
                  <CopyEmail email={publicEmail} className="text-lead leading-tight" />
                </dd>
              </div>
            )}
            <div className="py-4">
              <dt className="text-label text-muted">{t("contact.phone")}</dt>
              <dd className="mt-2">
                <a href={site.phone.href} lang="en" className="u-link inline-flex min-h-11 items-center text-lead leading-tight">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            {status && (
              <div className="py-4">
                <dt className="text-label text-muted">{t("contact.availableFor")}</dt>
                <dd className="mt-2">{status}</dd>
              </div>
            )}
            {(activeSocials.length > 0 || cvReady) && (
              <div className="py-4">
                <dt className="text-label text-muted">{t("contact.elsewhere")}</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-6">
                  <SocialIcons size="sm" />
                  {cvReady && (
                    <a {...cv} className="u-link inline-flex min-h-11 items-center">
                      {t("common.resume")}<span className="sr-only"> {t("common.resumeHint")}</span>
                    </a>
                  )}
                </dd>
              </div>
            )}
            {replyTime && (
              <div className="py-4">
                <dt className="text-label text-muted">{t("contact.replies")}</dt>
                <dd className="mt-2 text-ui text-muted">{replyTime}</dd>
              </div>
            )}
          </dl>
          </div>
        </section>

        {showForm && (
          <section aria-labelledby="form-title" className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <h2 id="form-title" className="text-subsection">
              {t("contact.formTitle")}
            </h2>
            <div>
              <MotionProvider>
                <ContactForm email={publicEmail!} className="mt-8" />
              </MotionProvider>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
