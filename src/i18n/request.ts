import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import { isLocale, routing } from "@/i18n/routing";

/**
 * Messages for the current request. The locale comes from the [locale]
 * root segment (next/root-params), so pages stay statically rendered.
 */
export default getRequestConfig(async ({ locale }) => {
  const requested = locale ?? (await rootLocale());
  const current = isLocale(requested) ? requested : routing.defaultLocale;
  return {
    locale: current,
    messages: (await import(`../../messages/${current}.json`)).default,
    timeZone: "Asia/Phnom_Penh",
  };
});
