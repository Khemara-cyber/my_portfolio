import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { site } from "@/content/site";
import "../globals.css";

/** Absolute URLs for the share image this route inherits */
export const metadata: Metadata = { metadataBase: new URL(site.url) };

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

/**
 * Own root layout for /cv (the print source of the CV PDF): no nav, footer
 * or language prefix, light paper only.
 */
export default function CvLayout({ children }: LayoutProps<"/cv">) {
  return (
    <html lang="en" data-theme="light" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
