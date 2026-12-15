import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutPage } from "@/features/about/about-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("aboutTitle"), description: t("aboutDescription"), alternates: alternates(locale, "/about") };
}

export default function Page() {
  return <AboutPage />;
}
