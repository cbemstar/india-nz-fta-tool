# Competitor Discovery Tools

The best practical stack for discovering competitors in almost any niche is:

1. **Serper.dev** for the first live search integration. It returns Google SERP results with titles, links, snippets, and rankings, has a useful free tier, and is simple to call from a Next.js API route.
2. **DataForSEO** when the tool needs batch scans across many products, locations, keywords, and shopping/merchant results.
3. **SerpApi** when breadth matters more than cost, especially Google Shopping, Maps, Amazon, eBay, and organic search from one provider.
4. **Google Places API** for local NZ store competitors with websites, ratings, addresses, and place IDs.
5. **NZBN API** to validate discovered NZ businesses and enrich entity names, trading names, addresses, and sometimes websites.
6. **OpenSERP** if you want an open-source self-hosted SERP service, accepting proxy, CAPTCHA, maintenance, and terms-of-service risk.
7. **Common Crawl** for bulk domain discovery, useful for research but not fresh enough for current competitor monitoring.

## Current Implementation

The app includes `/api/competitors?query=...`.

- If `SERPER_API_KEY` is set, it calls Serper live and returns deduped competitor domains.
- If `SERPER_API_KEY` is missing, it returns `not_configured` and no dummy competitors.

## Recommended Query Patterns

- `indian grocery online nz`
- `buy basmati rice nz`
- `brass diya nz`
- `coir doormat nz`
- `ayurvedic products auckland`
- `diwali gifts nz`
- `sustainable corporate gifts nz`

Store results with query, domain, URL, title, snippet, rank, source, and checked date. A competitor should only be treated as validated after manual review or entity enrichment through NZBN/Places.
