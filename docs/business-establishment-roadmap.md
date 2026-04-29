# Business Establishment Roadmap

This tool is now structured around one practical question: can a shortlisted SKU become a real New Zealand business without tying up too much cash or taking unmanaged compliance risk?

Important: seeded products, scores, market price anchors, and launch scenarios are screening assumptions. Treat a SKU as decision-grade only after attaching dated evidence: tariff lookup, supplier quote, freight quote, broker advice, compliance check, live competitor snapshot, and demand validation result.

## Add These Data Integrations First

1. **NZ Customs CusMod tariff CSV**: daily official tariff and concession data.
2. **Stats NZ Overseas Merchandise Trade datasets**: NZ-side import volume and value trends by HS/country.
3. **UN Comtrade or WITS**: cross-check annual trade flows and tariff history.
4. **Trade Me API**: local listing volume and median competitor price.
5. **Google Ads Keyword Planning API**: NZ search demand, CPC, and content opportunity.
6. **DGFT IEC/APISetu or manual IEC checks**: Indian supplier verification.
7. **Freight quote adapter**: Freightos/Xeneta/SeaRates style paid APIs, with manual quote fallback.
8. **Serper.dev or DataForSEO**: live competitor discovery by product niche and NZ search intent.

MPI, IHS, PIER, Product Safety, EPA, and Medsafe checks should stay curated and source-linked unless an official stable API becomes available.

## Calculator Stack

Use the calculators in this order:

1. **Landed cost**: product cost, freight, insurance, duty, GST, levies, broker, local delivery, and other import costs.
2. **Contribution margin**: landed cost plus payment fees, marketplace/channel fees, packaging, fulfilment, outbound shipping, and return reserve.
3. **Fixed-cost break-even**: launch/setup costs divided by contribution margin per unit.
4. **Launch budget**: first inventory order plus samples, testing, setup, creative, initial ads, tools, and contingency.
5. **Cash conversion and reorder point**: add once actual sales velocity exists.
6. **Scenario sensitivity**: model worst-case FX, freight, CAC, return rate, and sell-through.

## Stage Gates

Do not place a bulk purchase order until these are true:

- The product has a clear buyer, price band, and reason to exist in NZ.
- Competitor prices leave room after landed cost and ecommerce variable costs.
- Compliance owner is known: Customs, MPI, Product Safety, EPA, Medsafe, or another regulator.
- Samples have been inspected and label/test gaps are understood.
- Supplier documents, MOQ, lead time, payment terms, and incoterms are known.
- Broker/freight quote exists for the first shipment.
- Contribution margin is positive after realistic fees, returns, fulfilment, and shipping.
- Fixed-cost break-even sell-through is acceptable.
- Launch cash requirement fits your risk tolerance.
- Landing page, preorder, or ad test has shown real demand before bulk ordering.

## Demand Validation

For each promising SKU, create a one-page validation page before buying inventory:

- Product promise and buyer persona.
- Price anchor and bundle options.
- Email capture or charge-later preorder.
- “Notify me for launch” and “which variant would you buy?” survey.
- Paid ad test budget and target max CAC.
- Threshold to proceed, such as 100 signups, 10 paid preorders, or 5% landing-page conversion.

## Content And Brand Moat

The strongest moat is proof-backed sustainability plus useful NZ-specific content:

- Supplier proof library: origin, materials, certifications, workshop photos, wage/fair-trade evidence, batch/lot records.
- Seasonal pages: Diwali gifts NZ, sustainable corporate gifts NZ, Indian housewarming gifts NZ, wedding gifts, teacher gifts.
- Linkable assets: Indian festival calendar for NZ, artisan craft map, sustainable gifting checklist, material care guides.
- Comparison content: handmade vs mass-produced, brass vs ceramic, ethical hampers vs generic baskets.
- GEO-ready product pages: visible FAQs, complete product data, source-backed claims, schema, fresh update dates.

## Optional Skills Found

Useful skills to install later:

- `npx skills add coreyhaines31/marketingskills@customer-research`
- `npx skills add emblemcompany/agent-skills@emblem-market-research`
- `npx skills add danhvb/my-ba-skills@e-commerce-domain-knowledge`
- `npx skills add finsilabs/awesome-ecommerce-skills@product-analytics`
- `npx skills add ncklrs/startup-os-skills@seo-content-strategist`
- `npx skills add coreyhaines31/marketingskills@pricing-strategy`
