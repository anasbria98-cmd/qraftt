import type { GeneratorPageSlug } from "./generator-pages";

export interface RelatedGuide {
  href: `/blog/${string}`;
  title: string;
}

/**
 * Editorially chosen guides that answer the next question after using a tool.
 * Avoid linking every tool to every guide: relevant internal links are clearer
 * for visitors and give crawlers useful routes through the topic clusters.
 */
export const generatorRelatedGuides: Partial<
  Record<GeneratorPageSlug, readonly RelatedGuide[]>
> = {
  "qr-code-generator": [
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
    { href: "/blog/qr-code-for-an-image-or-photo", title: "How to turn an image or photo into a QR code" },
    { href: "/blog/qr-code-vs-barcode", title: "QR Code vs Barcode: Which One Should You Use?" },
    { href: "/blog/printable-qr-code-png-vs-svg", title: "Printable QR Codes: PNG vs SVG for Flyers, Labels and Signs" },
    { href: "/blog/how-to-create-a-qr-code", title: "How to create a QR code" },
    { href: "/blog/how-to-add-a-logo-to-a-qr-code", title: "How to add a logo to a QR code" },
    { href: "/blog/qr-code-size-guide", title: "Choose the best QR code size for printing" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code before printing" },
    { href: "/blog/do-qr-codes-expire", title: "Do QR codes expire?" },
    { href: "/blog/how-to-create-an-mp3-qr-code", title: "Make a QR code for an MP3 or audio link" },
    { href: "/blog/how-to-create-a-qr-code-menu-for-a-restaurant", title: "Create a restaurant menu QR code" },
    { href: "/blog/how-to-create-a-vcard-qr-code-for-a-digital-business-card", title: "Build a vCard QR code for contact sharing" },
    { href: "/blog/how-to-create-a-qr-code-for-a-pdf", title: "Make a QR code for a public PDF document" },
  ],
  "url-qr-code-generator": [
    { href: "/blog/turn-a-link-into-a-qr-code", title: "How to Turn a Website Link into a QR Code for Free" },
    { href: "/blog/qr-codes-for-product-packaging-and-manuals", title: "Use QR codes for product support and packaging" },
    { href: "/blog/how-to-create-a-qr-code", title: "How to create a QR code" },
    { href: "/blog/do-qr-codes-expire", title: "Do static QR codes expire?" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code" },
  ],
  "wifi-qr-code-generator": [
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
    { href: "/blog/how-to-create-a-wifi-qr-code", title: "How to create a WiFi QR code" },
    { href: "/blog/qr-code-size-guide", title: "Choose a QR code size for a guest WiFi sign" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code" },
  ],
  "vcard-qr-code-generator": [
    {
      href: "/blog/how-to-create-a-vcard-qr-code-for-a-digital-business-card",
      title: "How to create a vCard QR code for a business card",
    },
    { href: "/blog/qr-code-size-guide", title: "Choose a QR code size for your business card" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test contact details after scanning" },
  ],
  "spreadsheet-qr-code-generator": [
    { href: "/blog/how-to-test-a-qr-code", title: "Test the shared spreadsheet before printing" },
  ],
  "discord-qr-code-generator": [
    { href: "/blog/do-qr-codes-expire", title: "Learn why an invitation link stops working" },
  ],
  "audio-qr-code-generator": [
    { href: "/blog/how-to-create-an-mp3-qr-code", title: "How to create a free MP3 QR code" },
    { href: "/blog/do-qr-codes-expire", title: "Why a QR code destination may stop working" },
  ],
  "pdf-qr-code-generator": [
    { href: "/blog/qr-codes-for-product-packaging-and-manuals", title: "Product packaging QR codes and manuals" },
    { href: "/blog/how-to-create-a-qr-code-for-a-pdf", title: "How to make a QR code for a PDF" },
    { href: "/blog/do-qr-codes-expire", title: "Do QR codes expire?" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code before printing" },
  ],
  "menu-qr-code-generator": [
    { href: "/blog/how-to-create-a-qr-code-menu-for-a-restaurant", title: "How to make a restaurant menu QR code" },
    { href: "/blog/qr-code-size-guide", title: "Choose a QR code size for table cards" },
    { href: "/blog/do-qr-codes-expire", title: "Do QR codes expire?" },
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
  ],
  "google-review-qr-code-generator": [
    { href: "/blog/how-to-create-a-google-review-qr-code", title: "How to make a Google Review QR code" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test a review QR code before printing" },
  ],
  "whatsapp-qr-code-generator": [
    { href: "/blog/how-to-create-a-whatsapp-qr-code-for-free", title: "How to make a WhatsApp QR code" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test your WhatsApp QR code" },
  ],
  "google-forms-qr-code-generator": [
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Collect event registrations with a QR code" },
    { href: "/blog/how-to-create-a-qr-code-for-a-google-form", title: "How to make a Google Form QR code" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test form access after scanning" },
  ],
  "event-qr-code-generator": [
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Event QR codes for invitations and RSVP" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test calendar QR codes before printing" },
  ],
  "calendar-qr-code-generator": [
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Create a calendar QR for an event invitation" },
  ],
  "rsvp-qr-code-generator": [
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Set up invitation RSVPs with QR codes" },
    { href: "/blog/how-to-create-a-qr-code-for-a-google-form", title: "How to link a published response form" },
  ],
  "text-qr-code-generator": [
    { href: "/blog/how-to-create-a-qr-code", title: "How QR codes store text" },
    { href: "/blog/qr-code-size-guide", title: "Keep dense QR codes readable" },
  ],
  "youtube-qr-code-generator": [
    { href: "/blog/how-to-create-a-qr-code", title: "How to create a QR code" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test your video QR code" },
  ],
  "image-qr-code-generator": [
    { href: "/blog/qr-code-for-an-image-or-photo", title: "How to turn an image or photo into a QR code" },
    { href: "/blog/do-qr-codes-expire", title: "Do QR codes expire?" },
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
  ],
  "location-qr-code-generator": [
    { href: "/blog/how-to-make-a-location-qr-code", title: "How to Make a Location QR Code for Google Maps or an Address" },
  ],
};
