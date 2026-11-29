# Qraftt SEO — 1,000-Keyword Growth Plan

**Prepared:** 29 November 2026  
**Site:** https://www.qraftt.com  
**Goal:** Build research-backed coverage for **up to 1,000 distinct, relevant search queries**, with real user value and technical indexability. **This is a targeting/research backlog, not a claim that 1,000 keywords already rank or a guarantee of future positions.**

## 1. Evidence / current baseline

- Google Search Console's 3-month view showed **458 visible query rows**, approximately **1.34K impressions** and **49 total clicks** (the visible query rows do not account for all anonymized searches).
- The repository contains **33 generator landing pages** (including its main generator hub) and **16 published blog guides** as of this plan.
- **75 verified, high-priority search phrases**, selected from the visible Search Console queries with real impressions, are already mapped to **21 existing URLs**: [priority-keyword-map-75-2026-11-29.csv](./priority-keyword-map-75-2026-11-29.csv).
- The main generator hub now links to the other 32 generator pages in HTML. An audit also confirmed 56/56 submitted sitemap URLs returned HTTP 200, with self-canonicals and no accidental noindex at the time of checking.
- **Competitor scale is a benchmark, not a requirement to mimic blindly.** Historical public Ahrefs snapshots estimated **29.6K organic ranking keywords** for `qr-code-generator.com` (July 2026) and **8.3K** for `qrcode-monkey.com` (June 2026). These are estimates from different months and regions, not site-owner Search Console exports. See [competitive audit](./competitive-audit-2026-11-29.md).
- The connected Semrush account currently has **no API units** for exact competitor keyword exports, so any unverified competitor keyword/volume/position must remain marked `unverified`.

## 2. Research allocation to 1,000 *opportunities* (not 1,000 pages)

| Opportunity group | Research capacity | Content/URL approach | Priority |
| --- | ---: | --- | --- |
| Generator-type transactional phrases | 330 | Map clusters to existing 33 generators; emphasize a primary query, natural synonyms and functional accuracy | P0 |
| How-to, troubleshooting and QR fundamentals | 250 | Improve existing 16 guides and add genuinely missing guides only when intent/content gap is verified | P1 |
| Industries and real use cases | 200 | Restaurants, hotels, events, retail, education, real estate, cards, print; start as original examples on existing pages, consider new pages only if standalone search intent is validated | P1 |
| Format, compatibility and comparison questions | 120 | QR vs barcode, static vs dynamic, scanning/printing/security/privacy, device behavior; consolidate where canonical intent overlaps | P2 |
| Language/region variants | 100 | Reserve for future **proper server-rendered** localized URLs with translated content, hreflang, and demand confirmation; do not index client-side pseudo-locales | P3 |
| **Research target** | **1,000** | **No arbitrary URL multiplication or keyword stuffing** | |

These are research allocations, **not a fabricated list of 1,000 measured searches**, search volumes, or rankings. Reject candidates that prove irrelevant, duplicate another query's intent, are inconsistent with actual Qraftt capabilities, or show no defensible user value. Reallocate to other verified opportunities instead of forcing a count.

## 3. Implementation order

### Wave A — first-party Search Console evidence (work already started)
- Preserve all 458 visible GSC queries, including irrelevant/brand queries, as an audit trail: [GSC inventory](./qraftt-gsc-visible-keywords-2026-11-29.csv).
- Work the 75 prioritized queries across 21 URLs without stuffing every variant into an H1 or title.
- Check actual **page × query** performance to spot cases where several Qraftt URLs rank for the same intent; fix duplicate intent only when evidence confirms cannibalization.
- Favor clusters with demonstrated impressions: WiFi, MP3/audio, PDF, vCard, Text/SMS, YouTube/Instagram, Google Review, and menu guides.

### Wave B — competitor keyword gap (research required)
- Retrieve keyword exports for competitors from a working Ahrefs/Semrush account: same geography, search engine, date, and device if possible; include `keyword, volume, position, ranking URL, intent, SERP features, KD/authority estimate`.
- Select high-relevance **non-branded** opportunities Qraftt can truly fulfill; exclude competitor navigational/branded searches.
- For each candidate, compare search intent and SERP page type (tool, tutorial, directory, brand homepage); map to **one primary destination URL**.
- Export a prioritized gap using evidence and data provenance; never present competitor keyword totals as raw SEO score.

### Wave C — original page improvements
- Add original, practical walkthroughs and troubleshooting content on existing pages, written for users and tested against QR behavior.
- For audio/PDF, explain honestly that users must provide a public hosted URL; do not promise native file hosting.
- For WiFi, explain SSID, WPA, hidden networks, guest access and scanner limitations. For vCard, explain save/import and privacy. For Google Review, distinguish review request links from Maps listing links.
- Add real screen/device testing results, helpful examples, naturally relevant internal links, and accurate metadata. No bulk boilerplate pages.
- Keep current branding/layout intact unless a change demonstrably helps users.

### Wave D — authority and trust
- Build genuinely earned editorial links from relevant developer resources, reputable software directories, tutorials, compatible open-source examples, and organizations already using the tool.
- Never buy spam links, promise Domain Rating improvements, or automate low-quality link placement.
- Monitor referring domains, brand mentions, actual conversions from search and competitor content freshness.

### Wave E — localization only when ready
- Validate demand first. Only launch translated URLs with crawlable HTML, per-language self-canonical metadata and correct `hreflang` and sitemaps.
- Do not count untranslated client-side language-switch states as indexable pages.

## 4. Keyword ownership and quality control

Each accepted keyword row in the master map must eventually include:

`keyword | source | verified_date | country | device | intent | existing_query_impressions | competitor_ranking_url | estimated_volume | difficulty | primary_qraftt_url | secondary_guide | status | owner | published_date | 28d_clicks | 28d_impressions | avg_position`

- For GSC data, record source `GSC`; for competitive exports, source `Ahrefs` or `Semrush` with snapshot date and database; for brainstorms, mark `hypothesis`.
- One primary URL per intent; no one-keyword-one-page rule.
- `Status`: `researched` → `qualified` → `mapped` → `updated` → `published` → `measured`.
- SEO wins require actual Google impressions/clicks/positions, not the number of repeated terms in copy.

## 5. Milestones / acceptance tests

| Checkpoint | Deliverable | Evidence required |
| --- | --- | --- |
| 75 | First-priority keyword map | Verified existing GSC rows and URL matching (done) |
| 200 | Expanded research/qualification queue | Verified demand or clearly labeled hypothesis; no duplicate-intent URLs |
| 400 | Competitor-informed topic clusters | Source-backed keyword gap and SERP intent classification |
| 650 | Original content/site architecture work | Relevant coverage, links, examples and crawlable pages |
| 1,000 | Qualified master research backlog | Each item sourced or marked hypothesis; no invented volume/ranking |
| Ongoing | Ranking and traffic growth | GSC top 100 / top 20 / top 10 / top 3 counts, clicks, impressions, engagement, and conversions |

A **1,000-keyword targeting map** may take months and cannot guarantee **1,000 keywords actually ranking**. Do not use estimated growth forecasts as achieved results.

## 6. Hard blockers / technical prerequisites

- Google Search Console's 10 discovered-but-not-indexed and 2 crawled-but-not-indexed URLs require their exact identities and URL Inspection evidence. Do not invent causes.
- Google PageSpeed Insights API currently returns 429; get real Lighthouse mobile results when the quota/browser is available.
- Verify Vercel Security Review/firewall access and independently audit dependencies before treating Security as complete.
- Continue release discipline: separate GitHub PR, Vercel Preview READY, compare critical rendered page metadata/content, and only then merge production.
