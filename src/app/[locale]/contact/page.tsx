import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ContactPage } from "@/features/contact/contact-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("contactTitle"), description: t("contactDescription"), alternates: alternates(locale, "/contact") };
}

export default function Page() {
  return <ContactPage />;
}
