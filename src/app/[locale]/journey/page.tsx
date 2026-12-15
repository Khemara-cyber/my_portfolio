import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { JourneyPage } from "@/features/journey/journey-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/journey">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("journeyTitle"), description: t("journeyDescription"), alternates: alternates(locale, "/journey") };
}

export default function Page() {
  return <JourneyPage />;
}
