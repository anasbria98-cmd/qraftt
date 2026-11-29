# Qraftt SEO competitive audit and execution plan — 2026-11-29

## Data provenance and important limits

- Qraftt first-party Google Search Console, observed in the signed-in property browser, using the **three-month performance view (2026-08-27 to 2026-11-26)**. Its displayed Search Console query table had **458 rows**, with **49 total site clicks**, **~1.34K impressions**, **3.7% CTR**, and **53.5 average position** in the summary. The query table is *not* exhaustive of anonymized queries. Its 458 visible rows had 9 attributed clicks, not all 49 site clicks.
- Google Search Console indexing overview showed **45 indexed** and **29 not-indexed** URLs (13 excluded by noindex, 10 discovered not indexed, 2 crawled not indexed, 4 redirects). These categories are not all technical errors: exclude-by-noindex and redirects can be intentional. Always inspect individual URLs before adjusting.
- Semrush connector **cannot retrieve the full competitor ranking keyword inventories, search volumes and difficulty** because the associated account has **zero API units** as of this audit. Partial historical **Ahrefs public snapshots** are available for certain competitors and are included below.
- GSC Wizard connector refused access (trial expired). The observations above came from the user's **readable signed-in Search Console tab**.
- A keyword's presence on a competitor website is evidence it is **targeted**, not proof of its actual Google rank. No verified global “#1 for everything” competitor or complete count of competitor organic keywords is available.
- Geographic ranking varies by language, country, device, date, and query. Never equate page counts with ranking keyword counts.

## Visible Search Console search-demand clusters

These clusters were computed from the visible **458 GSC query rows**, matched by literal subject terms. They are not estimated global search volumes, and cluster matches **can overlap**.

| Cluster | Visible query rows | Impressions | Clicks | Example observed query |
| --- | ---: | ---: | ---: | --- |
| Audio, MP3, music, sound | 50 | 121 | 0 | mp3 qr generator free (9 impressions; average position 44.3) |
| PDF, documents, Google Docs | 67 | 108 | 0 | pdf qr code generator (6; position 79.3) |
| WiFi / wireless | 27 | 98 | 0 | create wifi qr code (26; position 81.4) |
| Text, SMS, messaging | 42 | 73 | 0 | text qr code generator (6; position 74.0) |
| vCard / business card | 27 | 56 | 0 | vcard qr code (12; position 44.9) |
| Restaurant menu | 7 | 26 | 0 | how to make a qr code for menu (9; position 86.0) |
| Google review / rating | 14 | 22 | 0 | google review qr code generator (3; position 48.0) |

Do **not** add these figures to claim total Google impressions; query clustering can double-count and GSC anonymizes queries.

## Public competitor keyword, traffic and backlink snapshots

These estimates are **Ahrefs public snapshots**, *not exact live Search Console data*, and are from different months. Do not compare them as a synchronized rank tracking report. The "Keywords" counter describes the tool's estimate of organic ranking keywords, **not** the number of site pages or keywords manually written into content.

| Competitor | Snapshot month | Ahrefs keyword estimate | Estimated monthly organic visits | Top US keyword example |
| --- | --- | ---: | ---: | --- |
| qr-code-generator.com | July 2026 | **29,600** | **2,600,000** | "qr code generator" — #1 |
| qrcode-monkey.com | June 2026 | **8,300** | **1,800,000** | "free qr code generator" — #2 |
| me-qr.com | October 2026 | **16,200** | **1,000,000** | "free qr code generator" — #8 |
| qrcode-tiger.com | Unavailable from accessible Ahrefs public page | **Not verified** | Not comparable here | Semrush June 2026 US: branded term "qr tiger" — #1, broad "qr code generator" — #41 |
| qrcodechimp.com | Unavailable from accessible Ahrefs public page | **Not verified** | Not comparable here | No exact ranking count verified |

Supporting snapshots:
- Ahrefs: https://ahrefstop.com/websites/qr-code-generator.com — July 2026, 29.6K keywords, ~2.6M organic monthly visits, 11.4K linking websites, Domain Rating 83, top US keyword "qr code generator" at #1.
- Ahrefs: https://ahrefstop.com/websites/qrcode-monkey.com — June 2026, 8.3K keywords, ~1.8M organic monthly visits, 7.9K linking websites, Domain Rating 79, top US "free qr code generator" at #2.
- Ahrefs: https://ahrefstop.com/websites/me-qr.com — October 2026, 16.2K keywords, ~1M estimated organic visits, "free qr code generator" at #8 in the US.
- Semrush public snapshot: https://www.semrush.com/website/qrcode-tiger.com/overview/ — June 2026, 7.49K referring domains, 160.09K backlinks, Authority Score 44. The Semrush domain page does **not** expose the total keyword count publicly without account access.

**Strategic takeaway:** QRCode Monkey's smaller estimated keyword set still brings substantial search traffic; a high-traffic, high-ranking generic QR page plus authority and branded demand can matter much more than manufacturing many thin keyword pages. The observed competitors also have thousands of linking websites. Qraftt therefore needs real product differentiation, trustworthy content, useful links from relevant sites, and technical indexability rather than mechanically adding keyword repetitions.

## What the competitor sites demonstrably do

### QR TIGER — qrcode-tiger.com
- Offers static and dynamic QR code workflows, solution types, a broad help/FAQ section, type-specific articles and guides.
- Multiple search-intent entry points: home QR generator, types, free QR generator, static-vs-dynamic, FAQ, and platform-specific content.
- Has a content-to-tool conversion route: a tutorial answers the how-to question then points at a relevant generator.
- Relevant sources:
  - https://www.qrcode-tiger.com/qr-code-types
  - https://www.qrcode-tiger.com/free-qr-code-generator
  - https://www.qrcode-tiger.com/faq

### QRCodeChimp — qrcodechimp.com
- Uses industry/problem-specific content aimed at businesses and repeat business workflows, including restaurant QR codes and Google Review QR cards.
- Crosslinks educational content to specific QR solutions, with practical placement, customization, and mobile-use explanations.
- Has a strong product emphasis on dynamic QR, digital business cards, and tracking; Qraftt should not claim these features when offering static, direct codes.
- Relevant sources:
  - https://www.qrcodechimp.com/google-review-qr-code-for-restaurants/
  - https://www.qrcodechimp.com/google-review-cards/
  - https://www.qrcodechimp.com/qr-code-generator-restaurants/

### QRCode Monkey — qrcode-monkey.com
- Focuses on a simple free static generator with logo, shapes/colors and vector file exports, plus supporting FAQ and API use cases.
- Its competitive message is focused on ease of customization, non-expiring static patterns and outputs; avoid unsubstantiated claims about indefinite destination availability.
- Relevant sources:
  - https://www.qrcode-monkey.com/en/
  - https://www.qrcode-monkey.com/qr-code-api-with-logo/

### QR Code Generator — qr-code-generator.com
- Uses solution landing pages and practical guides for menu QR, business cards, PDF etc., plus paid dynamic-product messaging.
- Combines a broad set of solutions with application-specific content to capture how-to and commercial intent separately.
- Relevant sources:
  - https://www.qr-code-generator.com/solutions/
  - https://www.qr-code-generator.com/solutions/qr-code-for-restaurant-menu/
  - https://www.qr-code-generator.com/guides/create-pdf-qr-code-for-menu/

## Qraftt inventory / gaps

- Source inspection found **33 dedicated generator slug entries** (one is the broad /qr-code-generator hub) and **16 existing blog guides** as of this report.
- The site already has extensive FAQ, how-to, metadata, structured data, technical citations and related-tool blocks. It does **not** need a mass rewrite or hundreds of near-identical location pages.
- Most obvious internal linking gap: make existing topically relevant **blog guides discoverable from their corresponding generator pages**, in addition to the existing generator-to-generator links. Implemented via `lib/seo/related-guides.ts` and `components/seo/generator-landing-page.tsx`.
- Align titles, descriptions and H1 with observed intent, while protecting true user-facing feature claims and keeping each URL unique.
- Do not claim support for uploading/hosting MP3 or PDF when the generator accepts **public URLs** only.
- The generator render API processes payload and optional logo server-side for preview/export. Do not make unqualified statements that all QR contents remain local.
- Home / and /qr-code-generator address related generic generator intent. Determine actual cannibalization only from URL-by-query GSC reports before changing canons or removing a page.
- 29 non-indexed URLs include expected exclusions and redirects. Diagnose the 10 discovered-not-indexed and 2 crawled-not-indexed individually before submitting reindex requests.

## Executed optimization batches

1. Phase 1: search-intent improvements for Audio, WiFi, vCard, PDF and Menu; server-rendering wording corrections; removed noindex /pricing from sitemap; deployed.
2. Phase 2: detailed MP3 creation guide, Audio generator crosslink, accurate privacy/process wording; deployed.
3. Phase 3 (this branch): focused internal links from 11 relevant generator topic pages to matching articles and refined Google Review, Text, YouTube and Google Forms meta titles/descriptions. Current guide count remains 16.

## Recommended next priority queue

1. **Search Console by page and query**: determine if target URLs are shown for the intended terms, or competing with each other. Track non-branded impressions, average positions, clicks and CTR per cluster.
2. **Existing page wins**: improve WiFi, vCard, Google Review, PDF and Text pages where impressions already exist; focus on clear use-case differentiation, tests and how-to instructions.
3. **Editorial content**: commission new guides only for an uncovered user question supported by GSC data or real customer needs; use original workflows, not templated AI articles.
4. **Indexation hygiene**: inspect discovered/crawled-not-indexed pages; remove intentional noindex/redirect URLs from submitted sitemaps, without blindly indexing auth/private pages.
5. **Localized SEO**: Qraftt has client-side locale UI options. Research demand and plan genuinely localized server-rendered URLs/hreflang before launching translations.
6. **Performance**: test mobile Core Web Vitals, real page rendering and structured-data validity against production.
7. **Security last** as requested, except any independently confirmed critical issue that warrants urgent attention.

## Measurement and acceptance

- SEO progress is measured in Google Search Console over several weeks; changes do not guarantee rankings or immediate indexation.
- Capture a stable pre-change and post-change period for priority pages, recording clicks, impressions, CTR and average position, with country and device dimensions.
- Do not infer exact competitor keyword totals from sitemap page counts or public site-search result estimates.
- When Semrush API units become available, retrieve resource_organic and resource_organic_unique for the four competitors, matching the same country database and date, then compute a keyword-gap file with verified position/volume/difficulty.
- Keep code changes small, review GitHub PR diffs, require Vercel Preview READY, and only then merge/deploy production.
