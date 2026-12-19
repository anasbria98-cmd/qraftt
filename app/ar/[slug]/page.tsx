import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeneratorLandingPage } from "@/components/seo/generator-landing-page";
import { arabicGeneratorPages } from "@/lib/seo/ar/generator-pages-ar";
import {
  englishSlugFromLocalized,
  localizedGeneratorSlugs,
  generatorAlternates,
  generatorPath,
} from "@/lib/seo/localized-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";

interface ArabicGeneratorPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(localizedGeneratorSlugs.ar).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArabicGeneratorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const englishSlug = englishSlugFromLocalized("ar", slug);
  if (!englishSlug) notFound();
  const page = arabicGeneratorPages[englishSlug];

  return {
    ...createPageMetadata({
      description: page.metaDescription,
      path: generatorPath(englishSlug, "ar"),
      title: page.seoTitle,
    }),
    alternates: {
      canonical: generatorPath(englishSlug, "ar"),
      languages: generatorAlternates(englishSlug, siteConfig.url),
    },
  };
}

export default async function ArabicGeneratorPage({ params }: ArabicGeneratorPageProps) {
  const { slug } = await params;
  const englishSlug = englishSlugFromLocalized("ar", slug);
  if (!englishSlug) notFound();

  return <GeneratorLandingPage locale="ar" page={arabicGeneratorPages[englishSlug]} />;
}
