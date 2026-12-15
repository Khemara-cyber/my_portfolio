import type { Metadata, Viewport } from "next";
import { Inter, Kantumruy_Pro, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { RouteScroll } from "@/components/layout/route-scroll";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CommandMenuLoader } from "@/components/layout/command-menu-loader";
import { InlineScript } from "@/components/ui/inline-script";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { Toaster } from "@/components/ui/toaster";
import { displayName, site } from "@/content/site";
import { isLocale, routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import { THEME_COLORS, themeScript } from "@/lib/theme";
import { heroIntroScript } from "@/features/home/hero-intro";
import "../globals.css";

// Display, headings and labels
const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"] });
// Body, nav and buttons
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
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
    title: { default: t("siteTitle"), template: `%s — ${displayName(locale).short}` },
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
      className={`${space.variable} ${inter.variable} ${kantumruy.variable}`}
    >
      <head>
        <meta name="theme-color" content={THEME_COLORS.dark} suppressHydrationWarning />
        <InlineScript html={themeScript} />
        <InlineScript html={heroIntroScript} />
      </head>
      <body>
        <NextIntlClientProvider>
          <SmoothScroll>
            <RouteScroll />
            <RevealObserver />
            <SkipLink />
            <Header />
            <main id="content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <CommandMenuLoader />
            <Toaster />
          </SmoothScroll>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
