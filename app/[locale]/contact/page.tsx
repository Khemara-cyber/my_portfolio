import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { activeSocials, getSite, publicEmail, site } from "@/data/site";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { filled } from "@/lib/content";
import { alternates } from "@/lib/seo";
import { CopyEmail } from "@/ui/primitives/CopyEmail";
import { PageHead } from "@/ui/sections/PageHead";
import { ContactForm } from "@/ui/sections/contact/ContactForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("contactTitle"), description: t("contactDescription"), alternates: alternates(locale, "/contact") };
}

/**
 * Contact: the ways to reach me on the left, the form on the right (it
 * sends through Resend; if that fails it offers the email address).
 */
export default async function ContactPage() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const s = getSite(locale);
  const showForm = publicEmail !== null;
  const status = [filled(s.availability.openTo), filled(s.availability.remote), filled(s.availability.startDate)].filter(Boolean).join(" · ");
  const replyTime = filled(s.availability.replyTime);

  const rows: { term: string; body: React.ReactNode }[] = [
    ...(publicEmail ? [{ term: t("contact.email"), body: <CopyEmail email={publicEmail} className="font-display text-[clamp(1.0625rem,4.6vw,1.75rem)] font-semibold tracking-[-0.01em]" /> }] : []),
    {
      term: t("contact.phone"),
      body: (
        <a href={site.phone.href} lang="en" className="inline-flex min-h-11 items-center font-display text-[clamp(1.0625rem,4.6vw,1.75rem)] font-semibold tracking-[-0.01em] whitespace-nowrap">
          <span className="link-draw">{site.phone.display}</span>
        </a>
      ),
    },
    ...(status ? [{ term: t("contact.availableFor"), body: <p lang={locale}>{status}</p> }] : []),
    ...(replyTime ? [{ term: t("contact.replies"), body: <p lang={locale}>{replyTime}</p> }] : []),
    {
      term: t("contact.elsewhere"),
      body: (
        <ul className="flex flex-wrap gap-x-6">
          {activeSocials.map((so) => (
            <li key={so.label}>
              <a href={so.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold">
                <span lang="en" className="link-draw">
                  {so.label}
                </span>
                <ArrowUpRight aria-hidden strokeWidth={2} className="size-4 text-accent-text" />
                <span className="sr-only">{t("common.newTab")}</span>
              </a>
            </li>
          ))}
          <li>
            <Link href="/resume" className="inline-flex min-h-11 items-center font-semibold">
              <span className="link-draw">{t("common.resume")}</span>
            </Link>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div data-page="contact">
      <PageHead label={t("contactCta.label")} title={t("contact.title")} intro={showForm ? t("contact.introForm") : t("contact.intro")} />
      <div className="shell grid gap-20 pt-16 pb-(--section-y) md:pt-24 lg:grid-cols-12 lg:gap-10">
        <dl className="flex flex-col gap-10 lg:col-span-5">
          {rows.map((r) => (
            <div key={r.term}>
              <dt className="text-label text-muted">{r.term}</dt>
              <dd className="mt-3">{r.body}</dd>
            </div>
          ))}
        </dl>
        {showForm && (
          <section aria-labelledby="form-title" className="lg:col-span-6 lg:col-start-7">
            <h2 id="form-title" className="text-h2">
              {t("contact.formTitle")}
            </h2>
            <ContactForm email={publicEmail!} className="mt-8" />
          </section>
        )}
      </div>
    </div>
  );
}
