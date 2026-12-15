import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { StackPage } from "@/features/stack/stack-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/stack">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("stackTitle"), description: t("stackDescription"), alternates: alternates(locale, "/stack") };
}

export default function Page() {
  return <StackPage />;
}
