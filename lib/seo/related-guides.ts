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
    { href: "/blog/qr-code-for-real-estate-signs-and-listings", title: "QR Codes for Real Estate Signs, Flyers and Listings" },
    { href: "/blog/turn-a-link-into-a-qr-code", title: "How to Turn a Website Link into a QR Code for Free" },
    { href: "/blog/qr-codes-for-product-packaging-and-manuals", title: "Use QR codes for product support and packaging" },
    { href: "/blog/how-to-create-a-qr-code", title: "How to create a QR code" },
    { href: "/blog/do-qr-codes-expire", title: "Do static QR codes expire?" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code" },
  ],
  "wifi-qr-code-generator": [
    { href: "/blog/wifi-qr-code-for-airbnb-and-guest-rooms", title: "WiFi QR Code for Airbnb and Guest Rooms: Setup, Placement and Safety" },
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
    { href: "/blog/how-to-create-a-wifi-qr-code", title: "How to create a WiFi QR code" },
    { href: "/blog/qr-code-size-guide", title: "Choose a QR code size for a guest WiFi sign" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code" },
  ],
  "vcard-qr-code-generator": [
    { href: "/blog/qr-code-for-business-cards", title: "QR Code for Business Cards: What to Link and How to Print It" },
    {
      href: "/blog/how-to-create-a-vcard-qr-code-for-a-digital-business-card",
      title: "How to create a vCard QR code for a business card",
    },
    { href: "/blog/qr-code-size-guide", title: "Choose a QR code size for your business card" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test contact details after scanning" },
  ],
  "spreadsheet-qr-code-generator": [
    { href: "/blog/google-sheets-qr-code-for-public-schedules", title: "How to Make a Google Sheets QR Code for Public Schedules" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test the shared spreadsheet before printing" },
  ],
  "discord-qr-code-generator": [
    { href: "/blog/discord-qr-code-for-community-events", title: "How to Make a Discord QR Code for Community Events" },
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
    { href: "/blog/calendar-qr-code-for-adding-events", title: "Calendar QR Code: Let Guests Save Your Event in One Scan" },
    { href: "/blog/wedding-qr-code-for-rsvp-and-guest-photos", title: "Wedding QR Code: RSVP, Info Page and Guest Photo Album" },
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Event QR codes for invitations and RSVP" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test calendar QR codes before printing" },
  ],
  "calendar-qr-code-generator": [
    { href: "/blog/calendar-qr-code-for-adding-events", title: "Calendar QR Code: Let Guests Save Your Event in One Scan" },
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Create a calendar QR for an event invitation" },
  ],
  "rsvp-qr-code-generator": [
    { href: "/blog/wedding-qr-code-for-rsvp-and-guest-photos", title: "Wedding QR Code: RSVP, Info Page and Guest Photo Album" },
    { href: "/blog/how-to-create-an-event-qr-code-for-invitations-and-rsvp", title: "Set up invitation RSVPs with QR codes" },
    { href: "/blog/how-to-create-a-qr-code-for-a-google-form", title: "How to link a published response form" },
  ],
  "text-qr-code-generator": [
    { href: "/blog/text-qr-code-for-short-notes-and-labels", title: "Text QR Code: Store a Short Message Without Internet" },
    { href: "/blog/how-to-create-a-qr-code", title: "How QR codes store text" },
    { href: "/blog/qr-code-size-guide", title: "Keep dense QR codes readable" },
  ],
  "youtube-qr-code-generator": [
    { href: "/blog/youtube-qr-code-for-channels-and-videos", title: "YouTube QR Code: Link Print to a Video, Playlist or Channel" },
    { href: "/blog/how-to-create-a-qr-code", title: "How to create a QR code" },
    { href: "/blog/how-to-test-a-qr-code", title: "Test your video QR code" },
  ],
  "image-qr-code-generator": [
    { href: "/blog/qr-code-for-an-image-or-photo", title: "How to turn an image or photo into a QR code" },
    { href: "/blog/do-qr-codes-expire", title: "Do QR codes expire?" },
    { href: "/blog/how-to-scan-a-qr-code-on-your-phone", title: "How to scan a QR code on your own phone" },
  ],
  "google-drive-qr-code-generator": [
    { href: "/blog/how-to-create-a-qr-code-for-a-pdf", title: "How to make a QR code for a PDF" },
    { href: "/blog/google-sheets-qr-code-for-public-schedules", title: "How to Make a Google Sheets QR Code for Public Schedules" },
    { href: "/blog/google-docs-qr-code-for-training-handouts", title: "How to Share a Google Docs Training Handout with a QR Code" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to test a QR code before printing" },
  ],
  "location-qr-code-generator": [
    { href: "/blog/qr-code-for-real-estate-signs-and-listings", title: "QR Codes for Real Estate Signs, Flyers and Listings" },
    { href: "/blog/how-to-make-a-location-qr-code", title: "How to Make a Location QR Code for Google Maps or an Address" },
  ],
  "telegram-qr-code-generator": [
    { href: "/blog/telegram-qr-code-for-channels-and-groups", title: "Telegram QR Code for Channels, Groups and Bots" },
    { href: "/blog/are-qr-codes-safe", title: "Are QR Codes Safe? How to Spot Fake QR Codes and Scan Securely" },
  ],
  "phone-qr-code-generator": [
    { href: "/blog/phone-number-qr-code-for-click-to-call", title: "Phone Number QR Code: Add a One-Tap Call to Print" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to Test a QR Code Before Printing" },
  ],
  "paypal-qr-code-generator": [
    { href: "/blog/paypal-qr-code-for-payment-requests", title: "PayPal QR Code: Safe Ways to Share a Payment Link" },
    { href: "/blog/are-qr-codes-safe", title: "Are QR Codes Safe? How to Spot Fake QR Codes and Scan Securely" },
  ],
  "facebook-qr-code-generator": [
    { href: "/blog/facebook-qr-code-for-business-pages", title: "Facebook QR Code for Business Pages, Groups and Events" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to Test a QR Code Before Printing" },
  ],
  "amazon-qr-code-generator": [
    { href: "/blog/amazon-qr-code-for-product-and-wishlist-links", title: "Amazon QR Code for Product Pages, Books and Wish Lists" },
    { href: "/blog/qr-codes-for-product-packaging-and-manuals", title: "QR Codes for Product Packaging: Manuals, Support and Print Tests" },
  ],
  "spotify-qr-code-generator": [
    { href: "/blog/spotify-qr-code-for-playlists-and-events", title: "How to Share a Spotify Playlist with a Printable QR Code" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to Test a QR Code Before Printing" },
  ],
  "google-docs-qr-code-generator": [
    { href: "/blog/google-docs-qr-code-for-training-handouts", title: "How to Share a Google Docs Training Handout with a QR Code" },
    { href: "/blog/how-to-test-a-qr-code", title: "How to Test a QR Code Before Printing" },
  ],
  "snapchat-qr-code-generator": [
    { href: "/blog/snapchat-qr-code-for-public-content", title: "How to Share Public Snapchat Content with a Standard QR Code" },
  ],
  "app-store-qr-code-generator": [
    { href: "/blog/app-store-qr-code-for-app-launch-posters", title: "How to Make App Store and Google Play QR Codes for Launch Posters" },
    { href: "/blog/printable-qr-code-png-vs-svg", title: "Printable QR Codes: PNG vs SVG for Flyers, Labels and Signs" },
  ],
  "email-qr-code-generator": [
    { href: "/blog/email-qr-code-for-feedback-and-enquiries", title: "How to Create an Email QR Code for Feedback and Enquiries" },
  ],
  "sms-qr-code-generator": [
    { href: "/blog/sms-qr-code-for-customer-support", title: "How to Make an SMS QR Code for Customer Support" },
  ],
  "linkedin-qr-code-generator": [
    { href: "/blog/linkedin-qr-code-for-networking-cards", title: "How to Put a LinkedIn QR Code on a Networking Card" },
    { href: "/blog/qr-code-for-business-cards", title: "QR Code for Business Cards: What to Link and How to Print It" },
  ],
  "tiktok-qr-code-generator": [
    { href: "/blog/tiktok-qr-code-for-creator-media-kits", title: "How to Make a TikTok QR Code for Creator Media Kits" },
  ],
  "instagram-qr-code-generator": [
    { href: "/blog/instagram-qr-code-for-business-profiles", title: "Facebook QR Code for Business Pages, Groups and Events" },
  ],
};
