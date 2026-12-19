import Link from "next/link";
import { Suspense } from "react";
import { TinyAdz } from "@/components/ads/tinyadz";
import { AdSlot } from "@/components/ads/ad-slot";
import { QrGenerator } from "@/components/generator/qr-generator";
import {
  Breadcrumbs,
  createBreadcrumbSchema,
  type BreadcrumbItem,
} from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  generatorPages,
  generatorPageList,
  type GeneratorPageContent,
} from "@/lib/seo/generator-pages";
import {
  createPageMainEntityReferences,
  createWebPageSchemaConnections,
} from "@/lib/seo/schema";
import { getGeneratorTechnicalCitations } from "@/lib/seo/technical-citations";
import { generatorRelatedGuides } from "@/lib/seo/related-guides";
import { generatorPageLabels } from "@/lib/seo/generator-page-labels";
import { frenchGeneratorPages } from "@/lib/seo/fr/generator-pages-fr";
import {
  frenchGeneratorSlugs,
  generatorPath,
  type PageLocale,
} from "@/lib/seo/localized-pages";
import { siteConfig } from "@/lib/site";

interface GeneratorLandingPageProps {
  locale?: PageLocale;
  page: GeneratorPageContent;
}

function createPageSchema(
  page: GeneratorPageContent,
  breadcrumbs: ReadonlyArray<BreadcrumbItem>,
  locale: PageLocale,
) {
  const url = `${siteConfig.url}${generatorPath(page.slug, locale)}`;
  const breadcrumb = createBreadcrumbSchema(breadcrumbs);
  const mainEntities = createPageMainEntityReferences(url);
  const topic = page.topic ?? page.label;
  const citations = getGeneratorTechnicalCitations(page.slug);
  const citationReferences = citations.map(({ url: citationUrl }) => ({
    "@id": citationUrl,
  }));
  const citationProperty = citationReferences.length
    ? { citation: citationReferences }
    : {};

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": `${url}#webpage`,
        "@type": "WebPage",
        ...createWebPageSchemaConnections(),
        breadcrumb: { "@id": breadcrumb["@id"] },
        ...citationProperty,
        description: page.metaDescription,
        inLanguage: locale,
        mainEntity: [mainEntities.howTo, mainEntities.faqPage],
        name: page.seoTitle,
        url,
      },
      breadcrumb,
      {
        "@id": mainEntities.howTo["@id"],
        "@type": "HowTo",
        ...citationProperty,
        description: page.introduction,
        name: page.howToTitle ?? `How to create your ${topic}`,
        step: page.howTo.map((step, index) => ({
          "@type": "HowToStep",
          name: step.title,
          position: index + 1,
          text: step.description,
        })),
      },
      {
        "@id": mainEntities.faqPage["@id"],
        "@type": "FAQPage",
        ...citationProperty,
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
          name: item.question,
        })),
      },
      ...citations.map((citation) => ({
        "@id": citation.url,
        "@type": "CreativeWork",
        name: citation.name,
        url: citation.url,
      })),
    ],
  };
}

export function GeneratorLandingPage({ locale = "en", page }: GeneratorLandingPageProps) {
  const copy = generatorPageLabels[locale];
  const isFrench = locale === "fr";
  const topic = page.topic ?? page.label;
  // The related guides are English blog posts, so French pages only link to French pages.
  const relatedGuides = isFrench ? [] : generatorRelatedGuides[page.slug] ?? [];
  const visibleGeneratorLinks = isFrench
    ? (Object.keys(frenchGeneratorSlugs) as Array<keyof typeof frenchGeneratorSlugs>).filter(
        (slug) => slug !== page.slug,
      )
    : page.slug === "qr-code-generator"
      ? generatorPageList.filter((generator) => generator.slug !== page.slug).map((generator) => generator.slug)
      : page.related;
  const pagesBySlug = isFrench ? frenchGeneratorPages : generatorPages;
  const breadcrumbs: BreadcrumbItem[] = isFrench
    ? [
        { href: "/fr", label: copy.home },
        { href: generatorPath(page.slug, locale), label: page.label },
      ]
    : [
        { href: "/", label: copy.home },
        ...(page.slug === "qr-code-generator"
          ? []
          : [{ href: "/qr-code-generator", label: copy.generatorCrumb }]),
        { href: `/${page.slug}`, label: page.label },
      ];

  return (
    <main id="main-content">
      <JsonLd data={createPageSchema(page, breadcrumbs, locale)} />

      <section className="hero-section generator-landing-hero">
        <Container className="hero-grid">
          <div className="hero-copy">
            <Breadcrumbs items={breadcrumbs} />
            <Badge>{page.badge}</Badge>
            <h1>{page.h1}</h1>
            <p className="hero-lede">{page.introduction}</p>
            <ul className="hero-notes" aria-label={copy.benefitsAria}>
              {copy.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
          <QrGenerator initialType={page.type} key={page.slug} />
        </Container>
        {page.slug === "qr-code-generator" ? (
          <Container>
            <Suspense fallback={null}><TinyAdz /></Suspense>
          </Container>
        ) : null}
      </section>

      <section className="section section-muted">
        <Container>
          <SectionHeading
            align="center"
            eyebrow={copy.stepsEyebrow}
            title={
              page.howToTitle ??
              (page.slug === "qr-code-generator"
                ? "How to create a QR code"
                : copy.howToTitle(topic))
            }
          />
          <ol className="steps-grid seo-steps">
            {page.howTo.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {page.explainer ? (
        <section className="section">
          <Container>
            <SectionHeading
              eyebrow={copy.explainerEyebrow}
              title={page.explainer.title}
              description={page.explainer.description}
            />
            <div className="format-grid seo-use-cases">
              {page.explainer.items.map((item, index) => (
                <article className="format-card" key={item.title}>
                  <span className="format-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {page.guidance ? (
        <section className={`section${page.explainer ? " section-muted" : ""}`}>
          <Container>
            <SectionHeading
              eyebrow={copy.guidanceEyebrow}
              title={page.guidance.title}
              description={page.guidance.description}
            />
            <div className="format-grid seo-use-cases">
              {page.guidance.items.map((item, index) => (
                <article className="format-card" key={item.title}>
                  <span className="format-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>
                      {item.descriptionParts
                        ? item.descriptionParts.map((part, partIndex) =>
                            part.href ? (
                              <Link
                                className="seo-inline-link"
                                href={part.href}
                                key={partIndex}
                              >
                                {part.text}
                              </Link>
                            ) : (
                              part.text
                            ),
                          )
                        : item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <AdSlot placement="content" />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow={copy.useCasesEyebrow}
            title={copy.useCasesTitle(topic)}
          />
          <div className="format-grid seo-use-cases">
            {page.useCases.map((useCase, index) => (
              <article className="format-card" key={useCase.title}>
                <span className="format-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{useCase.title}</h3>
                  <p>{useCase.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-muted">
        <Container className="seo-faq-layout">
          <SectionHeading
            eyebrow={copy.faqEyebrow}
            title={page.faqTitle ?? copy.faqTitle(topic)}
            description={copy.faqDescription}
          />
          <div className="seo-faq-list">
            {page.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {relatedGuides.length > 0 ? (
        <section className="section seo-related-section">
          <Container>
            <SectionHeading
              eyebrow={copy.guidesEyebrow}
              title={copy.guidesTitle(topic)}
              description={copy.guidesDescription}
            />
            <nav aria-label={copy.guidesAria} className="seo-related-grid">
              {relatedGuides.map((guide) => (
                <Link href={guide.href} key={guide.href}>
                  <span>{guide.title}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
          </Container>
        </section>
      ) : null}

      <section className="section seo-related-section">
        <Container>
          <SectionHeading
            eyebrow={copy.relatedEyebrow}
            title={!isFrench && page.slug === "qr-code-generator" ? "Explore all QR code generators" : copy.relatedTitle}
            description={
              !isFrench && page.slug === "qr-code-generator"
                ? "Browse every supported QR format, from WiFi and contact cards to PDFs, audio, menus, and social profiles."
                : copy.relatedDescription
            }
          />
          <nav aria-label={!isFrench && page.slug === "qr-code-generator" ? "All QR code generators" : copy.relatedAria} className="seo-related-grid">
            {visibleGeneratorLinks.map((slug) => {
              const related = pagesBySlug[slug as keyof typeof pagesBySlug];
              if (!related) return null;
              return (
                <Link href={generatorPath(related.slug, locale)} key={related.slug}>
                  <span>{related.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              );
            })}
          </nav>
        </Container>
      </section>
    </main>
  );
}
