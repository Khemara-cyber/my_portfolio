import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { SkipLink } from "@/components/layout/SkipLink";
import { Cursor } from "@/components/motion/Cursor";
import { PageTransition } from "@/components/motion/PageTransition";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { InlineScript } from "@/components/ui/InlineScript";
import { THEME_COLORS, themeScript } from "@/lib/theme";
import { site } from "@/data/site";
import { introScript } from "@/lib/intro";
import { Preloader } from "@/components/motion/Preloader";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Preloaded on purpose: loading it late made every label swap fonts after
// first paint, a measurable layout shift (tested in Phase 7).
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name.full} — ${site.role}`,
    template: `%s — ${site.name.short}`,
  },
  description: site.description,
  applicationName: `${site.name.short} — Portfolio`,
  authors: [{ name: site.name.full, url: site.url }],
  creator: site.name.full,
  openGraph: {
    type: "website",
    siteName: `${site.name.short} — Portfolio`,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

// theme-color is a plain <meta> (below) so the theme script can keep it in
// sync with the user's chosen theme instead of the OS setting.
export const viewport: Viewport = { colorScheme: "dark light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <meta name="theme-color" content={THEME_COLORS.dark} suppressHydrationWarning />
        <InlineScript html={themeScript + ";" + introScript} />
        {/* Without JS, scroll reveals would stay at their hidden first frame */}
        <noscript>
          <style>{`[data-inview]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <MotionProvider>
        <SmoothScroll>
          <PageTransition>
            <Preloader />
            <SkipLink />
            <Nav />
            <main id="content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <Cursor />
          </PageTransition>
        </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
