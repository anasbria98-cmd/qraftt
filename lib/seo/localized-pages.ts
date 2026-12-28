import type { GeneratorPageSlug } from "./generator-pages.ts";

export type PageLocale = "en" | "fr" | "ar";
export type TranslatedLocale = Exclude<PageLocale, "en">;

/** URL slugs (after /fr or /ar) for the generator pages that have a translation. */
export const localizedGeneratorSlugs = {
  fr: {
    "wifi-qr-code-generator": "generateur-qr-code-wifi",
    "google-review-qr-code-generator": "generateur-qr-code-avis-google",
    "pdf-qr-code-generator": "generateur-qr-code-pdf",
    "menu-qr-code-generator": "generateur-qr-code-menu-restaurant",
    "vcard-qr-code-generator": "generateur-qr-code-vcard",
    "image-qr-code-generator": "generateur-qr-code-image",
    "google-drive-qr-code-generator": "generateur-qr-code-google-drive",
  },
  // Arabic URLs keep readable Latin slugs, so links stay short and shareable.
  ar: {
    "wifi-qr-code-generator": "wifi-qr-code-generator",
    "google-review-qr-code-generator": "google-review-qr-code-generator",
    "pdf-qr-code-generator": "pdf-qr-code-generator",
    "menu-qr-code-generator": "menu-qr-code-generator",
    "vcard-qr-code-generator": "vcard-qr-code-generator",
    "image-qr-code-generator": "image-qr-code-generator",
    "google-drive-qr-code-generator": "google-drive-qr-code-generator",
  },
} as const satisfies Record<TranslatedLocale, Partial<Record<GeneratorPageSlug, string>>>;

export const translatedLocales = ["fr", "ar"] as const satisfies readonly TranslatedLocale[];

export const frenchGeneratorSlugs = localizedGeneratorSlugs.fr;
export type TranslatedGeneratorSlug = keyof typeof localizedGeneratorSlugs.fr;
export type FrenchGeneratorSlug = TranslatedGeneratorSlug;

export const translatedGeneratorSlugList = Object.keys(
  localizedGeneratorSlugs.fr,
) as TranslatedGeneratorSlug[];

export function hasTranslatedPage(slug: GeneratorPageSlug): slug is TranslatedGeneratorSlug {
  return Object.hasOwn(localizedGeneratorSlugs.fr, slug);
}

export function englishSlugFromLocalized(
  locale: TranslatedLocale,
  localizedSlug: string,
): TranslatedGeneratorSlug | undefined {
  return translatedGeneratorSlugList.find(
    (slug) => localizedGeneratorSlugs[locale][slug] === localizedSlug,
  );
}

export function englishSlugFromFrench(frenchSlug: string) {
  return englishSlugFromLocalized("fr", frenchSlug);
}

export function generatorPath(slug: GeneratorPageSlug, locale: PageLocale = "en"): `/${string}` {
  return locale !== "en" && hasTranslatedPage(slug)
    ? `/${locale}/${localizedGeneratorSlugs[locale][slug]}`
    : `/${slug}`;
}

/** hreflang alternates for a page that exists in English, French and Arabic. */
export function generatorAlternates(slug: GeneratorPageSlug, siteUrl: string) {
  if (!hasTranslatedPage(slug)) return undefined;
  const en = `${siteUrl}/${slug}`;
  return {
    ar: `${siteUrl}${generatorPath(slug, "ar")}`,
    en,
    fr: `${siteUrl}${generatorPath(slug, "fr")}`,
    "x-default": en,
  };
}

export function homeAlternates(siteUrl: string) {
  return {
    ar: `${siteUrl}/ar`,
    en: `${siteUrl}/`,
    fr: `${siteUrl}/fr`,
    "x-default": `${siteUrl}/`,
  };
}

/** The QR image scanner exists in every indexable language. */
export const scannerPaths = {
  ar: "/ar/qr-code-scanner",
  en: "/qr-code-scanner",
  fr: "/fr/scanner-qr-code",
} as const satisfies Record<PageLocale, `/${string}`>;

export function scannerAlternates(siteUrl: string) {
  const en = `${siteUrl}${scannerPaths.en}`;
  return {
    ar: `${siteUrl}${scannerPaths.ar}`,
    en,
    fr: `${siteUrl}${scannerPaths.fr}`,
    "x-default": en,
  };
}

/** The same page in every indexable language, or that language's homepage when there is no translation. */
export function languagePaths(pathname: string): Record<PageLocale, `/${string}`> {
  if (Object.values<string>(scannerPaths).includes(pathname)) return scannerPaths;
  const [first = "", second = ""] = pathname.split("/").filter(Boolean);
  const locale = translatedLocales.find((item) => item === first);
  const slug = locale
    ? englishSlugFromLocalized(locale, second)
    : translatedGeneratorSlugList.find((item) => item === first);
  return slug
    ? { ar: generatorPath(slug, "ar"), en: generatorPath(slug), fr: generatorPath(slug, "fr") }
    : { ar: "/ar", en: "/", fr: "/fr" };
}
