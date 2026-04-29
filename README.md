# India-NZ Import Opportunity Tool

A research-backed Next.js tool for comparing Indian goods that could be imported into New Zealand. It keeps current NZ Customs assumptions separate from future NZ-India FTA assumptions, then scores products by landed cost, compliance risk, biosecurity risk, sustainability moat, and marketing fit.

## Quick Start

```bash
npm run seed
npm run dev
```

Open `http://localhost:3000`.

## What Is Included

- 40+ seeded product candidates across coir/jute, homeware, textiles, food/pantry, cultural gifting, pet accessories, and high-risk warning categories.
- Official-source references from MFAT, NZ Customs, MPI, India PIB, DGFT, Indian Trade Portal, and India TradeStat.
- SQLite database at `data/import-opportunities.sqlite`.
- Dashboard filters for category, risk, decision, search, and FTA readiness.
- Product detail pages with HS candidates, compliance notes, source evidence, and scenario comparison.
- Landed-cost calculator with duty, GST, goods levies, freight, insurance, broker, local delivery, and other costs.
- Business viability calculator for contribution margin, max CAC, break-even ROAS, launch cash, and fixed-cost break-even.
- India vs China competitiveness lens merged per SKU (`chinaStructuralPressure`, `resilienceVsChina`, viability vs China-heavy shelves).
- Live competitor search endpoint at `/api/competitors` using `SERPER_API_KEY` when configured; supports `template=nz_competitors|bare|nz_buy`; it returns `not_configured` instead of dummy competitors when no key is present.
- Deep research overlays for official regulator gates, Indian sourcing clusters, NZ price bands, and proof-backed sustainability claims.
- API/data roadmap covering NZ Customs CusMod, Stats NZ trade datasets, UN Comtrade, WITS, Trade Me, Google Ads, Google Merchant, DGFT IEC, MPI, and freight providers.
- Business establishment roadmap in `docs/business-establishment-roadmap.md`.
- Markdown report export via `npm run report`.

## Important Caveat

The NZ-India FTA was signed on 27 April 2026, but the tool treats it as signed/not in force until MFAT and NZ Customs confirm entry into force and implementation. Current applied duty and future FTA duty assumptions are deliberately separate.

This tool is for business ideation and sample planning. It is not legal, customs, food, biosecurity, or tax advice.

Seeded HS codes, prices, margins, scores, and market benchmarks are manual screening assumptions unless a row is backed by a dated tariff lookup, supplier quote, freight quote, competitor snapshot, or live API result. Running `npm run report` only regenerates a report from local data; it does not refresh official sources.

## Live Competitor Search

Add a Serper API key locally (never commit `.env.local`):

```bash
cp .env.example .env.local
# edit SERPER_API_KEY=myspecialkey...
npm run dev
```

The dashboard calls `/api/competitors?query=...&template=...`:

- `nz_competitors` (default) appends phrasing optimised for reseller discovery inside NZ SERPs.
- `nz_buy` appends `"buy New Zealand"` to focus price comparison intent.
- `bare` sends the query exactly as typed (use after the “prefill calculator SKU” helper).

Recommended next enrichment sources remain NZBN for entity validation and Google Places for offline stores.

Rotate any API keys that appear in plaintext chat/email before pasting replacements into `.env.local`.

## Refresh Workflow

Review active products monthly and update the seed/database when assumptions change:

1. Check MFAT for FTA entry-into-force status.
2. Verify HS codes and duty rates in NZ Customs Working Tariff/BorderWise.
3. Check MPI PIER and import health standards for plant, food, wood, animal-origin, and natural-material goods.
4. Refresh supplier quotes, MOQ, certificates, freight, insurance, broker, and local delivery costs.
5. Re-check NZ market pricing, competitor listings, and SEO/paid-search demand.
6. Review green claims against the proof fields before using sustainability copy.
7. Export a fresh report with `npm run report`.

High-risk products should use 30-day refresh cycles. Medium-risk products should use 60 days. Low-risk products can use 90 days unless a source changes.

## Research Depth Added

The tool now tracks:

- MPI, EPA, Medsafe, WorkSafe, Commerce Commission, and NZ Customs gates by product category.
- India sourcing ecosystems including Coir Board, JPDEPC, EPCH, HEPC, Spices Board, CAPEXIL, and supplier verification signals.
- NZ price ladders for coir mats, spice/chai kits, festival gifting, steel homeware, pet textiles, and sustainable stationery.
- Brand plays based on Jobs-to-be-Done, ethical scarcity, proof-backed sustainability, social proof, and lower-friction gifting.
- Calculator models for contribution margin, launch budget, fixed-cost break-even, cash conversion, reorder point, and sensitivity analysis.
- Stage gates from idea definition through supplier checks, compliance pre-screen, samples, broker setup, preorder launch, and first reorder.
- Optional agent skills found for customer research, market research, ecommerce analytics, SEO content strategy, product analytics, and pricing strategy.

## Development

```bash
npm run seed
npm run lint
npm run verify:calculators
npm run build
npm run report
```

Live site (GitHub Pages): https://cbemstar.github.io/india-nz-fta-tool/

