/** Remembered across a language switch so the new language opens at the same place. */
export const LANG_SCROLL_KEY = "lang-scroll";

/**
 * Before switching language: save the choice in the NEXT_LOCALE cookie
 * (wins over Accept-Language on later visits) and the scroll position.
 */
export function rememberLocale(locale: string) {
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax`;
  sessionStorage.setItem(LANG_SCROLL_KEY, String(window.scrollY));
}
