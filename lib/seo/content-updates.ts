import type { GeneratorPageSlug } from "./generator-pages.ts";

export const pageContentUpdatedAt = {
  about: "2026-12-28",
  contact: "2026-12-28",
  homepage: "2026-12-17",
  scanner: "2026-12-28",
} as const;

/**
 * Latest source content, SEO, or GEO change for each generator page.
 * These dates are intentionally explicit and must not use deployment fallbacks.
 */
export const generatorPageContentUpdatedAt = {
  "amazon-qr-code-generator": "2026-11-29",
  "app-store-qr-code-generator": "2026-11-29",
  "audio-qr-code-generator": "2026-12-17",
  "calendar-qr-code-generator": "2026-11-29",
  "discord-qr-code-generator": "2026-11-29",
  "email-qr-code-generator": "2026-11-29",
  "event-qr-code-generator": "2026-11-29",
  "facebook-qr-code-generator": "2026-11-29",
  "google-review-qr-code-generator": "2026-12-25",
  "google-drive-qr-code-generator": "2026-12-28",
  "google-docs-qr-code-generator": "2026-11-29",
  "google-forms-qr-code-generator": "2026-12-17",
  "image-qr-code-generator": "2026-12-28",
  "instagram-qr-code-generator": "2026-12-17",
  "linkedin-qr-code-generator": "2026-11-29",
  "location-qr-code-generator": "2026-12-17",
  "menu-qr-code-generator": "2026-12-25",
  "paypal-qr-code-generator": "2026-12-17",
  "pdf-qr-code-generator": "2026-12-28",
  "phone-qr-code-generator": "2026-11-29",
  "qr-code-generator": "2026-12-17",
  "rsvp-qr-code-generator": "2026-11-29",
  "sms-qr-code-generator": "2026-12-17",
  "snapchat-qr-code-generator": "2026-11-29",
  "spotify-qr-code-generator": "2026-11-29",
  "spreadsheet-qr-code-generator": "2026-11-29",
  "telegram-qr-code-generator": "2026-12-17",
  "text-qr-code-generator": "2026-11-29",
  "tiktok-qr-code-generator": "2026-12-17",
  "url-qr-code-generator": "2026-12-17",
  "vcard-qr-code-generator": "2026-11-29",
  "whatsapp-qr-code-generator": "2026-11-29",
  "wifi-qr-code-generator": "2026-12-17",
  "youtube-qr-code-generator": "2026-12-17",
} as const satisfies Record<GeneratorPageSlug, string>;

export function getGeneratorPageContentUpdatedAt(slug: GeneratorPageSlug) {
  return generatorPageContentUpdatedAt[slug];
}
