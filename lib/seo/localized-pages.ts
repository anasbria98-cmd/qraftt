import type { GeneratorPageSlug } from "./generator-pages.ts";

export type PageLocale = "en" | "fr";

/** French URL slugs for the generator pages that have a French translation. */
export const frenchGeneratorSlugs = {
  "wifi-qr-code-generator": "generateur-qr-code-wifi",
  "google-review-qr-code-generator": "generateur-qr-code-avis-google",
  "pdf-qr-code-generator": "generateur-qr-code-pdf",
  "menu-qr-code-generator": "generateur-qr-code-menu-restaurant",
  "vcard-qr-code-generator": "generateur-qr-code-vcard",
} as const satisfies Partial<Record<GeneratorPageSlug, string>>;

export type FrenchGeneratorSlug = keyof typeof frenchGeneratorSlugs;

export function hasFrenchPage(slug: GeneratorPageSlug): slug is FrenchGeneratorSlug {
  return Object.hasOwn(frenchGeneratorSlugs, slug);
}

export function englishSlugFromFrench(frenchSlug: string): FrenchGeneratorSlug | undefined {
  return (Object.keys(frenchGeneratorSlugs) as FrenchGeneratorSlug[]).find(
    (slug) => frenchGeneratorSlugs[slug] === frenchSlug,
  );
}

export function generatorPath(slug: GeneratorPageSlug, locale: PageLocale = "en"): `/${string}` {
  return locale === "fr" && hasFrenchPage(slug)
    ? `/fr/${frenchGeneratorSlugs[slug]}`
    : `/${slug}`;
}

/** hreflang alternates for a page that exists in English and French. */
export function generatorAlternates(slug: GeneratorPageSlug, siteUrl: string) {
  if (!hasFrenchPage(slug)) return undefined;
  const en = `${siteUrl}/${slug}`;
  return { en, fr: `${siteUrl}${generatorPath(slug, "fr")}`, "x-default": en };
}
