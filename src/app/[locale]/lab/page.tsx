import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LabPage } from "@/features/lab/lab-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/lab">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("labTitle"), description: t("labDescription"), alternates: alternates(locale, "/lab") };
}

export default function Page() {
  return <LabPage />;
}
