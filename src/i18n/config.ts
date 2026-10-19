import en from "./en";
import ja from "./ja";

export const locales = ["en", "ja"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries = { en, ja };

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function getDict(locale: Locale) {
  return dictionaries[locale];
}

/** Prefix an internal path with the locale. */
export function href(locale: Locale, path = "/") {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Canonical plus hreflang links for a page. A page's own `alternates` replaces the layout's, so each page sets both. */
export function alternates(locale: Locale, path = "/") {
  return {
    canonical: href(locale, path),
    languages: Object.fromEntries([...locales.map((l) => [l, href(l, path)]), ["x-default", href(defaultLocale, path)]]),
  };
}
