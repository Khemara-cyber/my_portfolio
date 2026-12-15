import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ResumePage } from "@/features/resume/resume-page";
import { isLocale } from "@/i18n/routing";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/resume">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("resumeTitle"), description: t("resumeDescription"), alternates: alternates(locale, "/resume") };
}

export default function Page() {
  return <ResumePage />;
}
