import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Kantumruy_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { SkipLink } from "@/components/layout/SkipLink";
import { RouteScroll } from "@/components/motion/RouteScroll";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CommandMenuLoader } from "@/components/ui/CommandMenuLoader";
import { InlineScript } from "@/components/ui/InlineScript";
import { site } from "@/data/site";
import { isLocale, routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { THEME_COLORS, themeScript } from "@/lib/theme";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Preloaded on purpose: loading it late made every label swap fonts after
// first paint, a measurable layout shift.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});
// Khmer script only (unicode-range), so English pages never download it.
const kantumruy = Kantumruy_Pro({ variable: "--font-kantumruy", subsets: ["khmer"], preload: false });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  // Always set, so share-image URLs are absolute even for an unknown locale
  if (!isLocale(locale)) return { metadataBase: new URL(site.url) };
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(site.url),
    title: { default: t("siteTitle"), template: `%s — ${site.name.short}` },
    description: t("description"),
    applicationName: t("siteName"),
    authors: [{ name: site.name.full, url: site.url }],
    creator: site.name.full,
    alternates: alternates(locale, ""),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: locale === "km" ? "km_KH" : "en_US",
      alternateLocale: locale === "km" ? ["en_US"] : ["km_KH"],
    },
    twitter: { card: "summary_large_image" },
  };
}

// theme-color is a plain <meta> (below) so the theme script can keep it in
// sync with the user's chosen theme instead of the OS setting.
export const viewport: Viewport = { colorScheme: "dark light" };

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${kantumruy.variable}`}
    >
      <head>
        <meta name="theme-color" content={THEME_COLORS.dark} suppressHydrationWarning />
        <InlineScript html={themeScript} />
      </head>
      <body>
        <NextIntlClientProvider>
          <SmoothScroll>
            <RouteScroll />
            <SkipLink />
            <Nav />
            <main id="content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <CommandMenuLoader />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
