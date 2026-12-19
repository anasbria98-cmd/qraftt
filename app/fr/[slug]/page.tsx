import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeneratorLandingPage } from "@/components/seo/generator-landing-page";
import { frenchGeneratorPages } from "@/lib/seo/fr/generator-pages-fr";
import {
  englishSlugFromFrench,
  frenchGeneratorSlugs,
  generatorAlternates,
  generatorPath,
} from "@/lib/seo/localized-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";

interface FrenchGeneratorPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(frenchGeneratorSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FrenchGeneratorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const englishSlug = englishSlugFromFrench(slug);
  if (!englishSlug) notFound();
  const page = frenchGeneratorPages[englishSlug];

  return {
    ...createPageMetadata({
      description: page.metaDescription,
      path: generatorPath(englishSlug, "fr"),
      title: page.seoTitle,
    }),
    alternates: {
      canonical: generatorPath(englishSlug, "fr"),
      languages: generatorAlternates(englishSlug, siteConfig.url),
    },
  };
}

export default async function FrenchGeneratorPage({ params }: FrenchGeneratorPageProps) {
  const { slug } = await params;
  const englishSlug = englishSlugFromFrench(slug);
  if (!englishSlug) notFound();

  return <GeneratorLandingPage locale="fr" page={frenchGeneratorPages[englishSlug]} />;
}
