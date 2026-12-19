import type { Metadata } from "next";
import Link from "next/link";
import { QrGenerator } from "@/components/generator/qr-generator";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { frenchGeneratorPages } from "@/lib/seo/fr/generator-pages-fr";
import {
  frenchGeneratorSlugs,
  generatorPath,
  type FrenchGeneratorSlug,
} from "@/lib/seo/localized-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaReferences } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";

const title = "Générateur de QR code gratuit en ligne — Qraftt";
const description =
  "Créez un QR code gratuit en ligne : 30 types (WiFi, PDF, vCard, avis Google, menu…). Ajoutez un logo, personnalisez le design et téléchargez en PNG, SVG, PDF ou EPS. Sans inscription.";

export const metadata: Metadata = {
  ...createPageMetadata({ description, path: "/fr", title }),
  alternates: {
    canonical: `${siteConfig.url}/fr`,
    languages: {
      en: `${siteConfig.url}/`,
      fr: `${siteConfig.url}/fr`,
      "x-default": `${siteConfig.url}/`,
    },
  },
  title: { absolute: title },
};

const faq = [
  {
    question: "Le générateur de QR code Qraftt est-il vraiment gratuit ?",
    answer:
      "Oui. Tous les types de QR codes, les modèles, l’ajout de logo et les exports PNG, JPG, SVG, PDF et EPS sont gratuits. Aucun compte n’est nécessaire pour créer et télécharger un code.",
  },
  {
    question: "Les QR codes Qraftt expirent-ils ?",
    answer:
      "Non. Les codes sont statiques : la destination est encodée directement dans le motif, sans redirection par Qraftt. Un code reste utilisable tant que la destination elle-même existe.",
  },
  {
    question: "Quelle est la différence entre un QR code statique et dynamique ?",
    answer:
      "Un QR code statique contient directement son contenu et ne peut pas être modifié après l’impression. Un code dynamique passe par un service de redirection, qui permet de changer la destination mais dépend de ce service. Qraftt génère des codes statiques.",
  },
  {
    question: "Quels formats puis-je télécharger pour l’impression ?",
    answer:
      "Utilisez le SVG pour les supports imprimés à l’échelle (cartes de visite, affiches, panneaux) et le PNG pour les documents et les messages. Testez toujours une épreuve imprimée avant de commander de grandes quantités.",
  },
  {
    question: "Dois-je installer une application pour scanner un QR code ?",
    answer:
      "Non. L’appareil photo de la plupart des iPhone et des téléphones Android récents lit les QR codes directement.",
  },
];

const frenchGeneratorLinks = Object.keys(frenchGeneratorSlugs) as FrenchGeneratorSlug[];

const frenchHomeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${siteConfig.url}/fr#webpage`,
      "@type": "WebPage",
      description,
      inLanguage: "fr",
      isPartOf: schemaReferences.website,
      name: title,
      publisher: schemaReferences.organization,
      url: `${siteConfig.url}/fr`,
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        acceptedAnswer: { "@type": "Answer", text: item.answer },
        name: item.question,
      })),
    },
  ],
};

export default function FrenchHome() {
  return (
    <main id="main-content">
      <JsonLd data={frenchHomeSchema} />
      <section className="home-hero" aria-labelledby="home-hero-title">
        <Container className="home-hero-inner">
          <h1 id="home-hero-title">
            Générateur de QR code <span>gratuit</span>
          </h1>
          <p className="hero-lede">
            Créez, personnalisez et téléchargez des QR codes statiques en quelques secondes :
            30 types, logo, modèles et exports PNG, SVG, PDF ou EPS. Sans inscription, sans
            expiration et sans redirection par Qraftt.
          </p>
        </Container>
      </section>

      <section className="generator-entry-section" id="qr-generator">
        <Container className="generator-entry-container">
          <QrGenerator catalogFirst />
        </Container>
      </section>

      <section className="section seo-related-section">
        <Container>
          <SectionHeading
            eyebrow="Générateurs dédiés"
            title="Choisissez le QR code qu’il vous faut"
            description="Chaque générateur est conçu pour un usage précis, avec des conseils d’impression et de test."
          />
          <nav aria-label="Générateurs de QR code" className="seo-related-grid">
            {frenchGeneratorLinks.map((slug) => (
              <Link href={generatorPath(slug, "fr")} key={slug}>
                <span>{frenchGeneratorPages[slug].label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <section className="section section-muted">
        <Container className="seo-faq-layout">
          <SectionHeading
            eyebrow="Réponses utiles"
            title="Questions fréquentes sur les QR codes"
            description="Ce qu’il faut savoir avant de créer, d’imprimer et de partager un QR code."
          />
          <div className="seo-faq-list">
            {faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
