# Qraftt: SEO, Mobile Performance and Security — Verified Status

**Audit date:** November 29, 2026
**Production:** https://www.qraftt.com
**Scope:** Public production URLs, GitHub application code and SQL migrations, Vercel deployments and production error summary, and the user's visible Google Search Console overview.

## 1. Confirmed SEO results

- Google's Search Console overview showed 45 indexed URLs and 29 not indexed, split into 13 intentionally-or-possibly excluded by noindex, 4 redirect URLs, 10 discovered/not indexed and 2 crawled/not indexed. Only the overview was readable; the 12 specific URL identities were not available.
- 56 unique URLs in the deployed sitemap, all checked returning HTTP 200, with matching canonical links and no `noindex` in their rendered HTML.
- Sitemap excludes Pricing, which still has intentional `noindex,nofollow` metadata; account and auth utility pages also appropriately have noindex.
- 32 out of 32 dedicated generator pages now have actual HTML links from the main /qr-code-generator hub.
- 458 query rows were captured from Search Console into `docs/seo/qraftt-gsc-visible-keywords-2026-11-29.csv`. This is a partial visible query inventory, not full Google query data.
- Previous phases improved focus-page metadata, created a substantive MP3 how-to article, and added relevant tool-to-guide internal links.
- Sampled JSON-LD on the homepage, WiFi landing page, MP3 article, and blog index parses as valid JSON, with expected types (Organization, WebSite, WebPage, HowTo, FAQPage, Article, CollectionPage, BreadcrumbList). This is a structural JSON check **not** an official Google rich-result validation.

## 2. Confirmed Mobile Performance work

- The below-the-fold branded showcase image was originally loaded as a single full-sized WebP of **188,824 bytes**, regardless of screen size.
- Removed the Next.js `unoptimized` flag. The deployed page now emits responsive `srcSet` and retains explicit 1448×1086 aspect-ratio dimensions and native lazy loading, reducing layout-shift risk.
- A checked responsive 640px image returned **HTTP 200** and **28,968 bytes**. This was a direct server response check, not an estimate. Encoding returned as JPEG for the inspected client request.
- **No Lighthouse or mobile Core Web Vitals score was verified**: PageSpeed Insights API returned HTTP 429 (quota exceeded); Vercel observability query schema endpoint was not available. Do not claim a green performance score or a measured LCP/CLS/INP improvement without a full browser run.

## 3. Security and privacy review (partial, not a penetration test)

Checks grounded in the current source:
- `app/api/qr/render/route.ts` enforces a same-origin header check on POST, validates allowed formats and resolutions, limits request length (1.1 million characters) and QR payload length (8,000 characters), validates correction levels and design, and responds with `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
- `app/api/account/qr/route.ts` checks same origin for POST, validates ID shape and request size, returns private no-store responses. `lib/account/saved-qr.ts` calls `currentUser()` before calling a service-role RPC. The code does not take an arbitrary user ID from the browser.
- The most recent SQL function in `supabase/migrations/202610280001_free_account_quota.sql` scopes list/get/edit/delete queries by `user_id=p_user`; the function's execute permission is revoked from `anon` and `authenticated` and granted only to `service_role`. The migration's actual production application was **not** independently verified.
- Vercel's runtime error summary found **no runtime errors in the selected preceding seven-day window**. This is not a full security-health assertion.
- Corrected **21** generator-page descriptions/FAQ statements inaccurately claiming the entire QR rendering process happens locally. QR payload and design go to Qraftt's rendering API; the static code after download scans directly without a Qraftt redirect.

### Open security hardening

1. The public `/api/qr/render` handler runs computationally expensive conversions; a **distributed rate limit or equivalent WAF abuse controls was not visible in that handler**. Check current WAF policy before adding infrastructure or code-level limits. Same-origin headers do not substitute for bot/abuse rate limiting.
2. Vercel Security Review and firewall configuration tools returned 404 or insufficient-access errors. **No vulnerability-free claim can be made** without these checks or an independent dependency scanner.
3. Dependency vulnerability scan (`npm audit` or comparable) and authenticated end-to-end authorization tests were **not** completed in this review. Follow up before treating Security as complete.
4. AdSense verification and consent handling exist in the site layout; verify consent behavior independently in a real browser and in target jurisdictions before making privacy compliance claims.

## 4. What cannot responsibly be declared complete

- The exact **12** URLs Google labels discovered/crawled-not-indexed have not been identified via URL Inspection. Their causes and Google-selected canonicals are not known. Do not indiscriminately set pages to index or claim to have fixed these specific URLs.
- Full competitor keyword inventories remain inaccessible due to zero Semrush API credits. The historic public Ahrefs estimates are partial snapshots, not comprehensive rankings.
- Mobile real-user Core Web Vitals and Lighthouse scores are unverified due external API quota and browser availability.
- Production WAF settings and automated security findings are inaccessible through the current Vercel connection.

## 5. Next concrete actions

1. Obtain the 12 URL Inspection records from Search Console and classify intentional exclusions vs fixable problems.
2. Run a mobile Lighthouse/CrUX check with a working browser/PSI quota, prioritizing LCP, CLS, INP and third-party scripts.
3. Review WAF rate limiting for the public render API; implement suitable distributed limits without harming legitimate free users.
4. Run dependencies audit and account authorization E2E tests, including saved QR ownership and unauthorized reads/writes.
5. Monitor Qraftt query groups for impressions, positions, click-through and actual non-branded clicks after indexer recrawls.

**Note:** This report documents verified checks and clearly separates unfinished or inaccessible areas. It does not claim the whole SEO/security program is finished.
