# Qraftt — Technical SEO / Indexation audit
Date: 2026-11-29
Property: https://www.qraftt.com

## Observations verified against the live production site

- `/sitemap.xml` returns HTTP 200 and exposes **56 distinct canonical URLs**.
- Content breakdown: **33 generator landing URLs** (including the main generator hub), **16 blog guides**, **1 blog index**, **5 company/legal pages**, and **1 homepage**.
- All **56/56 sitemap URLs** returned HTTP **200** when fetched on 2026-11-29.
- All 56 pages rendered self-referencing HTML `rel="canonical"` URLs matching their sitemap URLs (treating the root URL with/without a slash as equivalent).
- None of the 56 sitemap pages had `noindex` metadata.
- `/robots.txt` returns HTTP 200, allows general crawling, and specifies the correct sitemap URL.
- `/pricing` returns HTTP 200 with `noindex,nofollow`, and is **not in the sitemap**.
- Public `/login`, `/signup`, `/forgot-password` and authenticated/redirected account pages return `noindex,nofollow`; this is appropriate for utility/account pages.
- The bare apex `https://qraftt.com/` responds with a permanent HTTP 308 redirect to the canonical www host.
- Tracking parameters (tested with UTM) do not change the homepage or generator page canonical URL.
- Existing page titles on the 56 checked URLs were populated; a dedicated duplicate-title comparison is a separate check.

## Google Search Console indexation snapshot (last visible in signed-in browser)

Page indexing overview showed **45 indexed** and **29 not indexed**:
- 13: Excluded by `noindex` tag (some are expected utility/account pages; do not indiscriminately remove noindex)
- 4: Page with redirect (redirects often expected canonicalization, not necessarily errors)
- 10: Discovered, currently not indexed
- 2: Crawled, currently not indexed

The list of the actual **12 discovered/crawled-not-indexed URL names**, their selected canonicals and URL-inspection crawl details was **not present in the readable overview**. The GSC Wizard connector is inaccessible because its subscription has expired. Do not falsely claim these 12 specific URLs were repaired or that indexing was requested.

## Confirmed internal linking issue, and targeted fix

Before the fix, the main `/qr-code-generator` hub had ordinary HTML anchor links to just **9 of 33 generator URLs** (the main hub plus eight linked generator subpages). 24 generator URLs were not directly linked from this hub. The live homepage linked to 9 generator URLs as well; users and crawlers had to follow deeper paths to find the remaining types.

This branch updates `components/seo/generator-landing-page.tsx` so that the existing **Related QR generators** block on the main hub becomes an **Explore all QR code generators** block with links to the **32 focused generator pages**, while focused pages continue to show only their curated related links. Existing classes and design-system components are reused. This is an internal discovery improvement, *not* a guarantee Google will index the 12 URLs.

## Follow-up checks required for URL-level diagnosis

For each of the 10 discovered and 2 crawled-not-indexed URLs from Search Console, capture:
1. Exact URL, page type, date first discovered, sitemap membership, crawl status
2. Live inspection HTTP status, canonical declared by user and canonical selected by Google
3. Rendered text, main content distinctiveness, internal inbound links, robots/noindex
4. Whether URL is intentional alias, legacy redirect, duplicate, utility, or index-worthy content
5. Fix only confirmed cause; then use **URL Inspection > Request indexing** for important index-worthy pages, or validate the relevant Page Indexing issue in Search Console.

Google documentation: sitemap submission and technical discoverability are **hints**, not promises of indexing:
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl

## Verification

Before release: confirm a Vercel Preview build reaches READY.

After release: re-open the main generator hub, confirm its actual HTML contains internal `<a href>` anchors to each of the other **32** generator pages, validate no `noindex` on the hub, and confirm its self-referencing canonical persists.
