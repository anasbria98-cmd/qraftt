import type { Metadata } from "next";

export const defaultOgImage = "/opengraph-image";

interface PageMetadataInput {
  description: string;
  image?: `/${string}`;
  imageAlt?: string;
  path: `/${string}`;
  title: string;
  type?: "article" | "website";
}

export function createPageMetadata({
  description,
  image,
  imageAlt,
  path,
  title,
  type = "website",
}: PageMetadataInput): Metadata {
  const ogImage = image ?? defaultOgImage;
  return {
    alternates: { canonical: path },
    description,
    openGraph: {
      description,
      images: [{ alt: imageAlt ?? title, url: ogImage }],
      title,
      type,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      description,
      images: [ogImage],
      title,
    },
    title,
  };
}
