import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { QrImageScanner } from "@/components/scanner/qr-image-scanner";
import { Breadcrumbs, createBreadcrumbSchema } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { scannerAlternates, scannerPaths, type PageLocale } from "@/lib/seo/localized-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { scannerPages } from "@/lib/seo/scanner-pages";
import { createPageMainEntityReferences, createWebPageSchemaConnections, schemaReferences } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import styles from "./scanner-landing-page.module.css";

const sampleImage = "/images/scanner/sample-qr-screenshot.png";
/** What the QR code inside the sample image contains. */
const sampleContent = "https://www.qraftt.com/blog";

export function createScannerMetadata(locale: PageLocale): Metadata {
  const page = scannerPages[locale];
  return {
    ...createPageMetadata({ description: page.metaDescription, path: scannerPaths[locale], title: page.seoTitle }),
    alternates: { canonical: scannerPaths[locale], languages: scannerAlternates(siteConfig.url) },
  };
}

function CardGrid({ items }: { items: ReadonlyArray<{ description: string; title: string }> }) {
  return (
    <div className="format-grid seo-use-cases">
      {items.map((item, index) => (
        <article className="format-card" key={item.title}>
          <span className="format-number">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ScannerLandingPage({ locale }: { locale: PageLocale }) {
  const page = scannerPages[locale];
  const url = `${siteConfig.url}${scannerPaths[locale]}`;
  const breadcrumbs = [
    { href: locale === "en" ? "/" : `/${locale}`, label: page.home },
    { href: scannerPaths[locale], label: page.breadcrumb },
  ];
  const breadcrumb = createBreadcrumbSchema(breadcrumbs);
  const mainEntities = createPageMainEntityReferences(url);

  return (
    <main id="main-content">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@id": `${url}#webpage`,
              "@type": "WebPage",
              ...createWebPageSchemaConnections(),
              breadcrumb: { "@id": breadcrumb["@id"] },
              description: page.metaDescription,
              inLanguage: locale,
              mainEntity: [{ "@id": `${url}#webapp` }, mainEntities.faqPage],
              name: page.seoTitle,
              url,
            },
            {
              "@id": `${url}#webapp`,
              "@type": "WebApplication",
              applicationCategory: "UtilitiesApplication",
              browserRequirements: "Requires JavaScript and a modern web browser.",
              description: page.metaDescription,
              inLanguage: locale,
              isAccessibleForFree: true,
              name: page.h1,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              operatingSystem: "Any",
              publisher: schemaReferences.organization,
              url,
            },
            breadcrumb,
            {
              "@id": mainEntities.faqPage["@id"],
              "@type": "FAQPage",
              mainEntity: page.faq.map((item) => ({
                "@type": "Question",
                acceptedAnswer: { "@type": "Answer", text: item.answer },
                name: item.question,
              })),
            },
          ],
        }}
      />

      <section className="hero-section generator-landing-hero">
        <Container className="hero-grid">
          <div className="hero-copy">
            <Breadcrumbs items={breadcrumbs} />
            <Badge>{page.badge}</Badge>
            <h1>{page.h1}</h1>
            <p className="hero-lede">{page.introduction}</p>
          </div>
          <QrImageScanner labels={page.labels} />
        </Container>
      </section>

      <section className="section section-muted">
        <Container>
          <SectionHeading align="center" eyebrow={page.eyebrows.steps} title={page.stepsTitle} />
          <ol className="steps-grid seo-steps">
            {page.steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading eyebrow={page.eyebrows.proof} title={page.proof.title} description={page.proof.description} />
          <div className={styles.proof}>
            <figure className={styles.sample}>
              <Image alt={page.proof.alt} height={336} src={sampleImage} unoptimized width={180} />
              <figcaption>
                {page.proof.expected} <span dir="ltr">{sampleContent}</span>
                <a className="button button-secondary" download href={sampleImage}>{page.proof.download}</a>
              </figcaption>
            </figure>
            <CardGrid items={page.proof.checks} />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading eyebrow={page.eyebrows.phones} title={page.phonesTitle} description={page.phonesDescription} />
          <CardGrid items={page.phones} />
        </Container>
      </section>

      <section className="section section-muted">
        <Container>
          <SectionHeading eyebrow={page.eyebrows.tips} title={page.tipsTitle} />
          <CardGrid items={page.tips} />
        </Container>
      </section>

      <section className="section">
        <Container className="seo-faq-layout">
          <SectionHeading eyebrow={page.eyebrows.faq} title={page.faqTitle} />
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

      <section className="section seo-related-section">
        <Container>
          <SectionHeading eyebrow={page.eyebrows.links} title={page.linksTitle} />
          <nav aria-label={page.linksTitle} className="seo-related-grid">
            {page.links.map((link) => (
              <Link href={link.href} key={link.href}>
                <span>{link.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </Container>
      </section>
    </main>
  );
}
