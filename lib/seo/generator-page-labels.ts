import type { PageLocale } from "./localized-pages.ts";

export interface GeneratorPageLabels {
  benefits: readonly [string, string, string];
  benefitsAria: string;
  faqDescription: string;
  faqEyebrow: string;
  faqTitle: (topic: string) => string;
  generatorCrumb: string;
  guidanceEyebrow: string;
  guidesAria: string;
  guidesDescription: string;
  guidesEyebrow: string;
  guidesTitle: (topic: string) => string;
  home: string;
  howToTitle: (topic: string) => string;
  relatedAria: string;
  relatedDescription: string;
  relatedEyebrow: string;
  relatedTitle: string;
  stepsEyebrow: string;
  explainerEyebrow: string;
  useCasesEyebrow: string;
  useCasesTitle: (topic: string) => string;
}

export const generatorPageLabels: Record<PageLocale, GeneratorPageLabels> = {
  en: {
    benefits: ["Static QR code", "No signup", "PNG & SVG"],
    benefitsAria: "Generator benefits",
    explainerEyebrow: "From scan to response",
    faqDescription:
      "Clear answers to the questions people usually ask before creating and sharing this type of QR code.",
    faqEyebrow: "Helpful answers",
    faqTitle: (topic) => `${topic} FAQ`,
    generatorCrumb: "QR Code Generator",
    guidanceEyebrow: "Before you publish",
    guidesAria: "Related QR code guides",
    guidesDescription:
      "Get step-by-step setup help, real-world testing advice, and answers before sharing or printing your QR code.",
    guidesEyebrow: "Learn more",
    guidesTitle: (topic) => `Practical ${topic} guides`,
    home: "Home",
    howToTitle: (topic) => `How to create your ${topic}`,
    relatedAria: "Related QR generators",
    relatedDescription:
      "Choose another focused generator for the information you need to share next.",
    relatedEyebrow: "Keep creating",
    relatedTitle: "Related QR generators",
    stepsEyebrow: "Three simple steps",
    useCasesEyebrow: "Practical ideas",
    useCasesTitle: (topic) => `Useful ways to use your ${topic}`,
  },
  fr: {
    benefits: ["QR code statique", "Sans inscription", "PNG et SVG"],
    benefitsAria: "Avantages du générateur",
    explainerEyebrow: "Du scan au résultat",
    faqDescription:
      "Des réponses claires aux questions que l’on se pose avant de créer et de partager ce type de QR code.",
    faqEyebrow: "Réponses utiles",
    faqTitle: (topic) => `FAQ : ${topic}`,
    generatorCrumb: "Générateur de QR code",
    guidanceEyebrow: "Avant de publier",
    guidesAria: "Guides sur les QR codes",
    guidesDescription: "",
    guidesEyebrow: "En savoir plus",
    guidesTitle: (topic) => `Guides pratiques : ${topic}`,
    home: "Accueil",
    howToTitle: (topic) => `Comment créer votre ${topic}`,
    relatedAria: "Autres générateurs de QR code",
    relatedDescription:
      "Choisissez un autre générateur dédié pour l’information que vous voulez partager ensuite.",
    relatedEyebrow: "Continuer à créer",
    relatedTitle: "Autres générateurs de QR code",
    stepsEyebrow: "Trois étapes simples",
    useCasesEyebrow: "Idées concrètes",
    useCasesTitle: (topic) => `Comment utiliser votre ${topic}`,
  },
};
