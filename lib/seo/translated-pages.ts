import type { GeneratorPageContent } from "./generator-pages.ts";
import { arabicGeneratorPages } from "./ar/generator-pages-ar.ts";
import { frenchGeneratorPages } from "./fr/generator-pages-fr.ts";
import type { TranslatedGeneratorSlug, TranslatedLocale } from "./localized-pages.ts";

export const translatedGeneratorPages: Record<
  TranslatedLocale,
  Record<TranslatedGeneratorSlug, GeneratorPageContent>
> = {
  ar: arabicGeneratorPages,
  fr: frenchGeneratorPages,
};
