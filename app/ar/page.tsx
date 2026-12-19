import type { Metadata } from "next";
import Link from "next/link";
import { QrGenerator } from "@/components/generator/qr-generator";
import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { arabicGeneratorPages } from "@/lib/seo/ar/generator-pages-ar";
import {
  localizedGeneratorSlugs,
  generatorPath,
  homeAlternates,
  type TranslatedGeneratorSlug,
} from "@/lib/seo/localized-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import { schemaReferences } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";

const title = "مولّد رمز QR مجاني على الإنترنت — Qraftt";
const description =
  "أنشئ رمز QR مجانًا: أكثر من 30 نوعًا (واي فاي، PDF، بطاقة اتصال vCard، تقييم Google، قائمة طعام…). أضف شعارك وخصّص التصميم ونزّله بصيغة PNG أو SVG أو PDF أو EPS. بدون تسجيل.";

export const metadata: Metadata = {
  ...createPageMetadata({ description, path: "/ar", title }),
  alternates: {
    canonical: `${siteConfig.url}/ar`,
    languages: homeAlternates(siteConfig.url),
  },
  title: { absolute: title },
};

const faq = [
  {
    question: "هل مولّد رمز QR من Qraftt مجاني فعلًا؟",
    answer:
      "نعم. جميع أنواع رموز QR والقوالب وإضافة الشعار والتصدير بصيغ PNG وJPG وSVG وPDF وEPS مجانية. لا تحتاج إلى حساب لإنشاء الرمز وتنزيله.",
  },
  {
    question: "هل تنتهي صلاحية رموز QR من Qraftt؟",
    answer:
      "لا. الرموز ثابتة: الوجهة مشفّرة داخل النمط نفسه دون أي إعادة توجيه عبر Qraftt. يبقى الرمز صالحًا ما دامت الوجهة نفسها موجودة.",
  },
  {
    question: "ما الفرق بين رمز QR الثابت والديناميكي؟",
    answer:
      "يحمل الرمز الثابت محتواه مباشرة ولا يمكن تغييره بعد الطباعة. أما الرمز الديناميكي فيمرّ عبر خدمة إعادة توجيه تسمح بتغيير الوجهة، لكنه يعتمد على تلك الخدمة. Qraftt يُنشئ رموزًا ثابتة.",
  },
  {
    question: "ما الصيغ التي أنزّلها للطباعة؟",
    answer:
      "استخدم SVG للمطبوعات التي تُكبَّر (بطاقات الأعمال والملصقات واللافتات) وPNG للمستندات والرسائل. جرّب نسخة مطبوعة دائمًا قبل طلب كميات كبيرة.",
  },
  {
    question: "هل أحتاج إلى تثبيت تطبيق لمسح رمز QR؟",
    answer:
      "لا. كاميرا معظم هواتف آيفون وأندرويد الحديثة تقرأ رموز QR مباشرة.",
  },
];

const arabicGeneratorLinks = Object.keys(localizedGeneratorSlugs.ar) as TranslatedGeneratorSlug[];

const arabicHomeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@id": `${siteConfig.url}/ar#webpage`,
      "@type": "WebPage",
      description,
      inLanguage: "ar",
      isPartOf: schemaReferences.website,
      name: title,
      publisher: schemaReferences.organization,
      url: `${siteConfig.url}/ar`,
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

export default function ArabicHome() {
  return (
    <main id="main-content">
      <JsonLd data={arabicHomeSchema} />
      <section className="home-hero" aria-labelledby="home-hero-title">
        <Container className="home-hero-inner">
          <h1 id="home-hero-title">
            مولّد رمز QR <span>مجاني</span>
          </h1>
          <p className="hero-lede">
            أنشئ رموز QR ثابتة وخصّصها ونزّلها في ثوانٍ: أكثر من 30 نوعًا، وشعار، وقوالب،
            وتصدير بصيغ PNG وSVG وPDF وEPS. بدون تسجيل، وبدون انتهاء صلاحية، وبدون إعادة
            توجيه عبر Qraftt.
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
            eyebrow="مولّدات مخصصة"
            title="اختر رمز QR المناسب لك"
            description="كل مولّد مصمَّم لاستخدام محدد، مع نصائح للطباعة والاختبار."
          />
          <nav aria-label="مولّدات رموز QR" className="seo-related-grid">
            {arabicGeneratorLinks.map((slug) => (
              <Link href={generatorPath(slug, "ar")} key={slug}>
                <span>{arabicGeneratorPages[slug].label}</span>
                <span aria-hidden="true">←</span>
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <section className="section section-muted">
        <Container className="seo-faq-layout">
          <SectionHeading
            eyebrow="إجابات مفيدة"
            title="الأسئلة الشائعة حول رموز QR"
            description="ما تحتاج إلى معرفته قبل إنشاء رمز QR وطباعته ومشاركته."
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
