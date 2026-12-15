import { defineRouting } from "next-intl/routing";

/**
 * /en/... and /km/... (English is the default). A first visit picks the
 * language from Accept-Language; the NEXT_LOCALE cookie (set when someone
 * switches language) wins over the browser after that.
 */
export const routing = defineRouting({
  locales: ["en", "km"],
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true,
  localeCookie: { name: "NEXT_LOCALE", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" },
  // hreflang links are written in each page's metadata instead
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
export const isLocale = (v: string | undefined): v is Locale => routing.locales.includes(v as Locale);
