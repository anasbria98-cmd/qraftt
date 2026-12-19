import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  blogArticleList,
  getRelatedBlogArticles,
} from "../lib/content/articles.ts";
import { legalPages } from "../lib/content/legal-pages.ts";
import {
  generatorPageContentUpdatedAt,
  getGeneratorPageContentUpdatedAt,
  pageContentUpdatedAt,
} from "../lib/seo/content-updates.ts";
import {
  generatorPageList,
  generatorPages,
} from "../lib/seo/generator-pages.ts";

const expectedArticleSlugs = [
  "how-to-create-a-qr-code",
  "how-to-create-a-wifi-qr-code",
  "do-qr-codes-expire",
  "static-vs-dynamic-qr-codes",
  "qr-code-size-guide",
  "how-to-add-a-logo-to-a-qr-code",
  "qr-code-error-correction-guide",
  "how-to-test-a-qr-code",
  "qr-code-color-contrast-guide",
  "how-to-create-a-google-review-qr-code",
  "how-to-create-a-whatsapp-qr-code-for-free",
  "how-to-create-a-vcard-qr-code-for-a-digital-business-card",
  "how-to-create-a-qr-code-menu-for-a-restaurant",
  "how-to-create-a-qr-code-for-a-google-form",
  "how-to-create-a-qr-code-for-a-pdf",
  "how-to-create-an-mp3-qr-code",
  "how-to-create-an-event-qr-code-for-invitations-and-rsvp",
  "qr-codes-for-product-packaging-and-manuals",
  "printable-qr-code-png-vs-svg",
  "turn-a-link-into-a-qr-code",
  "how-to-scan-a-qr-code-on-your-phone",
  "qr-code-for-an-image-or-photo",
  "how-to-make-a-location-qr-code",
  "qr-code-vs-barcode",
  "are-qr-codes-safe",
  "wifi-qr-code-for-airbnb-and-guest-rooms",
  "instagram-qr-code-for-business-profiles",
  "discord-qr-code-for-community-events",
  "spotify-qr-code-for-playlists-and-events",
  "google-sheets-qr-code-for-public-schedules",
  "linkedin-qr-code-for-networking-cards",
  "sms-qr-code-for-customer-support",
  "email-qr-code-for-feedback-and-enquiries",
  "app-store-qr-code-for-app-launch-posters",
  "google-docs-qr-code-for-training-handouts",
  "snapchat-qr-code-for-public-content",
  "tiktok-qr-code-for-creator-media-kits",
  "facebook-qr-code-for-business-pages",
  "youtube-qr-code-for-channels-and-videos",
  "telegram-qr-code-for-channels-and-groups",
  "paypal-qr-code-for-payment-requests",
  "phone-number-qr-code-for-click-to-call",
  "calendar-qr-code-for-adding-events",
  "text-qr-code-for-short-notes-and-labels",
  "amazon-qr-code-for-product-and-wishlist-links",
  "wedding-qr-code-for-rsvp-and-guest-photos",
  "qr-code-for-real-estate-signs-and-listings",
  "qr-code-for-business-cards",
].sort();

const previouslyLowIncomingArticleSlugs = [
  "how-to-create-a-google-review-qr-code",
  "how-to-create-a-whatsapp-qr-code-for-free",
  "how-to-create-a-vcard-qr-code-for-a-digital-business-card",
  "how-to-create-a-qr-code-menu-for-a-restaurant",
  "how-to-create-a-qr-code-for-a-google-form",
  "how-to-create-a-qr-code-for-a-pdf",
] as const;

test("defines substantial and uniquely targeted articles", async () => {
  assert.deepEqual(
    blogArticleList.map((article) => article.slug).sort(),
    expectedArticleSlugs,
  );
  assert.equal(
    new Set(blogArticleList.map((article) => article.title)).size,
    expectedArticleSlugs.length,
  );
  assert.equal(
    new Set(blogArticleList.map((article) => article.description)).size,
    expectedArticleSlugs.length,
  );

  for (const article of blogArticleList) {
    const proseLength = article.sections
      .flatMap((section) => section.paragraphs)
      .join(" ").length;

    assert.ok(article.sections.length >= 5);
    assert.ok(proseLength >= 2_500);
    assert.ok(article.generators.length >= 3);
    assert.ok(article.sources.length >= 2);
    assert.ok(article.sources.every((source) => source.href.startsWith("https://")));
    assert.ok(article.image.alt.length >= 30);
    assert.match(article.image.src, /^\/images\/blog\/[a-z0-9-]+\.svg$/);
    assert.equal(article.image.width, 1200);
    assert.equal(article.image.height, 630);
    await readFile(new URL(`../public${article.image.src}`, import.meta.url), "utf8");

    const relatedArticles = getRelatedBlogArticles(article.slug);
    assert.ok(relatedArticles.length >= 3);
    assert.equal(
      new Set(relatedArticles.map((related) => related.slug)).size,
      relatedArticles.length,
    );
    assert.ok(relatedArticles.every((related) => related.slug !== article.slug));
    assert.ok(
      article.generators.every((link) => {
        const slug = link.href.slice(1);
        return Boolean(generatorPages[slug as keyof typeof generatorPages]);
      }),
    );
  }

  // Earlier growth articles reuse existing relevant covers. New guides have unique artwork.
  const newGuideSlugs = ["printable-qr-code-png-vs-svg","turn-a-link-into-a-qr-code","how-to-scan-a-qr-code-on-your-phone","qr-code-for-an-image-or-photo","how-to-make-a-location-qr-code","qr-code-vs-barcode","are-qr-codes-safe"];
  for (const slug of newGuideSlugs) {
    const image = blogArticleList.find((article) => article.slug === slug)?.image.src;
    assert.ok(image);
    assert.equal(blogArticleList.filter((article) => article.image.src === image).length, 1);
  }

  const relatedIncomingLinks = new Map(
    blogArticleList.map((article) => [article.slug, 0]),
  );
  for (const article of blogArticleList) {
    for (const related of getRelatedBlogArticles(article.slug)) {
      relatedIncomingLinks.set(
        related.slug,
        (relatedIncomingLinks.get(related.slug) ?? 0) + 1,
      );
    }
  }
  for (const slug of previouslyLowIncomingArticleSlugs) {
    assert.ok((relatedIncomingLinks.get(slug) ?? 0) >= 1);
  }
});

test("automatically includes every article in the sitemap", async () => {
  const sitemapSource = await readFile(
    new URL("../app/sitemap.ts", import.meta.url),
    "utf8",
  );

  assert.match(sitemapSource, /\.\.\.blogArticleList\.map/);
  assert.match(sitemapSource, /`\$\{siteConfig\.url\}\/blog\/\$\{article\.slug\}`/);
  assert.match(sitemapSource, /images: \[`\$\{siteConfig\.url\}\$\{article\.image\.src\}`\]/);
  assert.match(sitemapSource, /lastModified: contentDate\(article\.updatedAt\)/);
});

test("WhatsApp article keeps visible FAQs and FAQ schema data synchronized", async () => {
  const article = blogArticleList.find(
    ({ slug }) => slug === "how-to-create-a-whatsapp-qr-code-for-free",
  );
  const faqSection = article?.sections.find((section) => section.id === "faq");

  assert.ok(article);
  assert.equal(faqSection?.faqs?.length, 5);
  assert.ok(
    article.sections.some((section) =>
      section.contextualLinks?.some(
        (link) => link.href === "/whatsapp-qr-code-generator",
      ),
    ),
  );
  assert.ok(
    article.sections.some((section) =>
      section.contextualLinks?.some(
        (link) => link.href === "/qr-code-generator",
      ),
    ),
  );

  const articlePageSource = await readFile(
    new URL("../components/blog/article-page.tsx", import.meta.url),
    "utf8",
  );
  assert.match(articlePageSource, /"@type": "FAQPage"/);
  assert.match(articlePageSource, /mainEntity: faqSection\.faqs\?\.map/);
});

test("vCard business-card article has synchronized FAQs and contextual CTAs", () => {
  const article = blogArticleList.find(
    ({ slug }) =>
      slug === "how-to-create-a-vcard-qr-code-for-a-digital-business-card",
  );
  const faqSection = article?.sections.find((section) => section.id === "faq");

  assert.ok(article);
  assert.equal(faqSection?.faqs?.length, 5);
  assert.ok(
    article.sections.some((section) =>
      section.contextualLinks?.some(
        (link) => link.href === "/vcard-qr-code-generator",
      ),
    ),
  );
  assert.ok(
    article.sections.some((section) =>
      section.contextualLinks?.some(
        (link) => link.href === "/qr-code-generator",
      ),
    ),
  );
});

test("restaurant menu article has synchronized FAQs and required contextual links", () => {
  const article = blogArticleList.find(
    ({ slug }) => slug === "how-to-create-a-qr-code-menu-for-a-restaurant",
  );
  const faqSection = article?.sections.find((section) => section.id === "faq");
  const contextualHrefs = article?.sections.flatMap(
    (section) => section.contextualLinks?.map((link) => link.href) ?? [],
  );

  assert.ok(article);
  assert.equal(faqSection?.faqs?.length, 6);
  assert.ok(contextualHrefs?.includes("/menu-qr-code-generator"));
  assert.ok(contextualHrefs?.includes("/pdf-qr-code-generator"));
  assert.ok(contextualHrefs?.includes("/qr-code-generator"));
});

test("Google Form article has synchronized FAQs and required contextual links", () => {
  const article = blogArticleList.find(
    ({ slug }) => slug === "how-to-create-a-qr-code-for-a-google-form",
  );
  const faqSection = article?.sections.find((section) => section.id === "faq");
  const contextualHrefs = article?.sections.flatMap(
    (section) => section.contextualLinks?.map((link) => link.href) ?? [],
  );

  assert.ok(article);
  assert.equal(faqSection?.faqs?.length, 6);
  assert.ok(contextualHrefs?.includes("/google-forms-qr-code-generator"));
  assert.ok(contextualHrefs?.includes("/qr-code-generator"));
});

test("PDF article has synchronized FAQs and required contextual links", () => {
  const article = blogArticleList.find(
    ({ slug }) => slug === "how-to-create-a-qr-code-for-a-pdf",
  );
  const faqSection = article?.sections.find((section) => section.id === "faq");
  const contextualHrefs = article?.sections.flatMap(
    (section) => section.contextualLinks?.map((link) => link.href) ?? [],
  );

  assert.ok(article);
  assert.equal(faqSection?.faqs?.length, 6);
  assert.ok(contextualHrefs?.includes("/pdf-qr-code-generator"));
  assert.ok(contextualHrefs?.includes("/qr-code-generator"));
});

test("legal content describes the current product without invented entities", () => {
  assert.deepEqual(Object.keys(legalPages).sort(), [
    "cookie-policy",
    "privacy-policy",
    "terms",
  ]);

  for (const page of Object.values(legalPages)) {
    assert.ok(page.sections.length >= 5);
    assert.ok(page.introduction.length >= 120);
    assert.ok(page.sections.every((section) => section.paragraphs.length >= 1));
  }
});

test("about page clearly identifies Qraftt and its factual product scope", async () => {
  const source = await readFile(
    new URL("../app/(content)/about/page.tsx", import.meta.url),
    "utf8",
  );

  assert.match(source, /const title = "About Qraftt"/);
  assert.match(source, /free browser-based static QR code generator/);
  assert.match(source, /30 QR types/);
  assert.match(source, /PNG and SVG exports/);
  assert.match(source, /title=\{title\}/);
  assert.doesNotMatch(source, /Useful QR tools, built with restraint/);
  assert.equal(pageContentUpdatedAt.about, "2026-08-24");
});

test("uses stable content dates for sitemap entries", () => {
  const dates = [
    ...Object.values(pageContentUpdatedAt),
    ...generatorPageList.map((page) =>
      getGeneratorPageContentUpdatedAt(page.slug),
    ),
    ...blogArticleList.map((article) => article.updatedAt),
    ...Object.values(legalPages).map((page) => page.updatedAt),
  ];

  for (const date of dates) {
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(!Number.isNaN(Date.parse(`${date}T00:00:00.000Z`)));
  }
});

test("covers every generator page with its explicit source-change date", () => {
  const generatorSlugs = generatorPageList.map((page) => page.slug).sort();

  assert.deepEqual(
    Object.keys(generatorPageContentUpdatedAt).sort(),
    generatorSlugs,
  );
  assert.equal(Object.keys(generatorPageContentUpdatedAt).length, 33);

  for (const slug of generatorSlugs) {
    assert.equal(
      getGeneratorPageContentUpdatedAt(slug),
      generatorPageContentUpdatedAt[slug],
    );
    assert.equal(generatorPageContentUpdatedAt[slug], ["url-qr-code-generator","sms-qr-code-generator","instagram-qr-code-generator","youtube-qr-code-generator","tiktok-qr-code-generator","telegram-qr-code-generator","google-review-qr-code-generator","paypal-qr-code-generator","pdf-qr-code-generator","google-forms-qr-code-generator","image-qr-code-generator","audio-qr-code-generator","qr-code-generator","wifi-qr-code-generator","location-qr-code-generator"].includes(slug) ? "2026-12-17" : "2026-11-29");
  }
});


test("all seven crawl-priority tools have contextual incoming links", () => {
  const targets = ["amazon", "discord", "snapchat", "spotify", "spreadsheet", "tiktok", "vcard"].map((type) => `${type}-qr-code-generator`);
  for (const target of targets) {
    const incoming = generatorPageList.filter((page) => page.related.some((slug) => slug === target));
    assert.ok(incoming.length >= 2, `Insufficient relevant links to ${target}`);
  }
});
