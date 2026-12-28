import assert from "node:assert/strict";
import test from "node:test";
import { blogArticleList, getRelatedBlogArticles } from "../lib/content/articles.ts";
import { languagePaths } from "../lib/seo/localized-pages.ts";
import { generatorRelatedGuides } from "../lib/seo/related-guides.ts";

test("language links point to the same page, or to the language homepage", () => {
  const pdf = {
    ar: "/ar/pdf-qr-code-generator",
    en: "/pdf-qr-code-generator",
    fr: "/fr/generateur-qr-code-pdf",
  };
  for (const path of Object.values(pdf)) assert.deepEqual(languagePaths(path), pdf);
  const home = { ar: "/ar", en: "/", fr: "/fr" };
  for (const path of ["/", "/fr", "/ar", "/blog", "/sms-qr-code-generator"]) {
    assert.deepEqual(languagePaths(path), home);
  }
});

test("every article is linked from a generator page or at least two related guides", () => {
  const fromTools = new Set(Object.values(generatorRelatedGuides).flat().map((guide) => guide?.href));
  const slugs = new Set<string>(blogArticleList.map((article) => article.slug));
  for (const href of fromTools) assert.ok(slugs.has(String(href).slice("/blog/".length)), String(href));
  for (const article of blogArticleList) {
    const incoming = blogArticleList.filter((other) =>
      getRelatedBlogArticles(other.slug).some((related) => related.slug === article.slug),
    ).length;
    assert.ok(fromTools.has(`/blog/${article.slug}`) || incoming >= 2, article.slug);
  }
});
