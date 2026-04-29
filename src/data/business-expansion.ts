export interface ApiIntegration {
  id: string;
  name: string;
  useCase: string;
  url: string;
  accessModel: "free_csv" | "free_api" | "authenticated_api" | "paid_api" | "manual_link";
  fields: string[];
  reliability: "official_high" | "official_lagged" | "commercial_variable" | "manual_only";
  implementationNote: string;
}

export interface CalculatorModel {
  id: string;
  name: string;
  status: "implemented" | "roadmap";
  decision: string;
  coreFormula: string;
  inputs: string[];
  outputs: string[];
  founderValue: "very_high" | "high" | "medium";
}

export interface LaunchStage {
  id: string;
  stage: string;
  goal: string;
  gate: string[];
  toolFields: string[];
}

export interface SkillRecommendation {
  id: string;
  name: string;
  install: string;
  whyUseful: string;
  url: string;
}

export interface CompetitorDiscoveryTool {
  id: string;
  name: string;
  url: string;
  rank: number;
  accessModel: "free_tier" | "paid_api" | "official_api" | "open_source" | "dataset" | "marketplace";
  bestFor: string;
  outputFields: string[];
  implementationNote: string;
  caveat: string;
}

export const competitorDiscoveryTools: CompetitorDiscoveryTool[] = [
  {
    id: "serper",
    name: "Serper.dev",
    url: "https://serper.dev/",
    rank: 1,
    accessModel: "free_tier",
    bestFor: "Fast MVP competitor discovery from Google organic, Maps, and Shopping style results.",
    outputFields: ["title", "link", "snippet", "position", "domain", "query"],
    implementationNote:
      "Best first integration: use SERPER_API_KEY, query product + NZ intent terms, then dedupe domains in SQLite.",
    caveat: "Search results are discovery evidence, not proof of direct category competition.",
  },
  {
    id: "dataforseo",
    name: "DataForSEO SERP API",
    url: "https://dataforseo.com/apis/serp-api",
    rank: 2,
    accessModel: "paid_api",
    bestFor: "Batch SERP, keyword, and merchant research when nightly niche scans become important.",
    outputFields: ["organic results", "shopping results", "local results", "keyword metrics", "rank"],
    implementationNote:
      "Use queued jobs for product-family scans and store raw response snapshots with collection dates.",
    caveat: "More setup and account management than Serper; pricing is pay-as-you-go.",
  },
  {
    id: "serpapi",
    name: "SerpApi",
    url: "https://serpapi.com/",
    rank: 3,
    accessModel: "free_tier",
    bestFor: "Broad multi-engine research including Google Shopping, Maps, Amazon, eBay, and organic search.",
    outputFields: ["organic", "shopping", "maps", "seller", "price", "link"],
    implementationNote:
      "Good if you want one vendor for many search surfaces, but keep costs visible per scan.",
    caveat: "Can become expensive at volume.",
  },
  {
    id: "google-places",
    name: "Google Places API Text Search",
    url: "https://developers.google.com/maps/documentation/places/web-service/text-search",
    rank: 4,
    accessModel: "official_api",
    bestFor: "Finding local NZ stores with websites, ratings, addresses, and business metadata.",
    outputFields: ["name", "website", "address", "rating", "place_id", "location"],
    implementationNote:
      "Use for local competitors such as Indian groceries, spice shops, gift stores, and Ayurveda stores.",
    caveat: "Local-business biased and field-mask costs need careful control.",
  },
  {
    id: "nzbn",
    name: "NZBN API",
    url: "https://portal.api.business.govt.nz/api/nzbn",
    rank: 5,
    accessModel: "official_api",
    bestFor: "Validating discovered NZ companies and enriching names, trading names, addresses, and websites.",
    outputFields: ["NZBN", "entity name", "trading names", "status", "addresses", "website"],
    implementationNote:
      "Use after SERP discovery; it is not a competitor search engine by itself.",
    caveat: "Website/category coverage is incomplete because businesses self-supply some fields.",
  },
  {
    id: "openserp",
    name: "OpenSERP",
    url: "https://github.com/karust/openserp",
    rank: 6,
    accessModel: "open_source",
    bestFor: "Self-hosted SERP scraping when you want local control and can handle proxies/CAPTCHA risk.",
    outputFields: ["title", "url", "snippet", "rank", "engine"],
    implementationNote:
      "Can run as a sidecar service feeding SQLite, but use hosted APIs first unless cost forces self-hosting.",
    caveat: "Scraping maintenance and terms-of-service risk are on you.",
  },
];

export const apiIntegrations: ApiIntegration[] = [
  {
    id: "nz-customs-cusmod",
    name: "NZ Customs CusMod tariff and concession data",
    useCase: "Daily official tariff, concession, and rate ingestion.",
    url: "https://www.customs.govt.nz/business/tariffs/tariff-classifications-and-rates",
    accessModel: "free_csv",
    fields: ["tariff item", "statistical key", "duty rate", "concessions", "effective dates"],
    reliability: "official_high",
    implementationNote:
      "Download and unpack the daily tar.gz CSV into SQLite; keep parser tests because the feed is not a public JSON API.",
  },
  {
    id: "stats-nz-omt",
    name: "Stats NZ Overseas Merchandise Trade datasets",
    useCase: "NZ official import values and quantities by HS/country/period.",
    url: "https://www.stats.govt.nz/large-datasets/csv-files-for-download/overseas-merchandise-trade-datasets/",
    accessModel: "free_csv",
    fields: ["period", "country", "HS code", "value", "quantity", "trade flow"],
    reliability: "official_high",
    implementationNote:
      "Use as the NZ-side import growth signal for India-to-NZ product families.",
  },
  {
    id: "un-comtrade",
    name: "UN Comtrade API",
    useCase: "Cross-check trade values, weights, and quantities by HS6.",
    url: "https://comtrade.un.org/",
    accessModel: "authenticated_api",
    fields: ["reporter", "partner", "HS code", "period", "value", "quantity", "net weight"],
    reliability: "official_lagged",
    implementationNote:
      "Useful for annual/monthly trade-flow trend scoring; requires API key and cache limits.",
  },
  {
    id: "wits",
    name: "World Bank WITS API",
    useCase: "HS6 trade and tariff history for broader opportunity context.",
    url: "https://wits.worldbank.org/witsapiintro.aspx",
    accessModel: "free_api",
    fields: ["reporter", "partner", "product", "year", "tariff", "trade value"],
    reliability: "official_lagged",
    implementationNote:
      "Good fallback for historical context, but not the legal source for NZ applied tariff lines.",
  },
  {
    id: "trade-me",
    name: "Trade Me API",
    useCase: "NZ marketplace pricing, listing volume, and demand proxy.",
    url: "https://developer.trademe.co.nz/",
    accessModel: "authenticated_api",
    fields: ["keyword", "category", "asking price", "shipping", "seller", "listing count"],
    reliability: "commercial_variable",
    implementationNote:
      "Best local competitor-price API candidate. Use OAuth and store median listing prices by keyword.",
  },
  {
    id: "google-ads-keyword-planner",
    name: "Google Ads Keyword Planning API",
    useCase: "NZ search demand, CPC, and content opportunity scoring.",
    url: "https://developers.google.com/google-ads/api/docs/keyword-planning/overview",
    accessModel: "authenticated_api",
    fields: ["keyword", "avg monthly searches", "competition", "top of page CPC", "geo"],
    reliability: "commercial_variable",
    implementationNote:
      "Practical demand API if an Ads account is available; cache results by keyword and region.",
  },
  {
    id: "google-merchant",
    name: "Google Merchant API",
    useCase: "Price competitiveness once products are listed.",
    url: "https://developers.google.com/merchant/api",
    accessModel: "authenticated_api",
    fields: ["product", "price", "benchmark price", "country", "offer status"],
    reliability: "commercial_variable",
    implementationNote:
      "Useful post-launch; not a general competitor-price feed before listing products.",
  },
  {
    id: "dgft-iec-apisetu",
    name: "DGFT IEC verification via APISetu",
    useCase: "Verify Indian supplier importer-exporter code.",
    url: "https://api.apis.guru/docs/apisetu.gov.in/dgft/3.0.0.html",
    accessModel: "authenticated_api",
    fields: ["IEC", "business name", "status", "verification result"],
    reliability: "official_high",
    implementationNote:
      "Add when credentials are available; meanwhile track manual IEC/DGFT verification date.",
  },
  {
    id: "mpi-compliance",
    name: "MPI PIER/IHS pages",
    useCase: "Biosecurity and food compliance checks.",
    url: "https://piersearch.mpi.govt.nz/importing-commodities-to-new-zealand/",
    accessModel: "manual_link",
    fields: ["commodity", "origin country", "IHS", "documents", "treatment"],
    reliability: "manual_only",
    implementationNote:
      "No stable public API found. Keep curated rules and link users to official source pages for final checks.",
  },
  {
    id: "freight-rate-providers",
    name: "Freightos / Xeneta / SeaRates style freight APIs",
    useCase: "Freight estimates and sensitivity modelling.",
    url: "https://developers.freightos.com/docs/freightos---freight-estimator/1/overview",
    accessModel: "paid_api",
    fields: ["origin", "destination", "mode", "weight", "CBM", "rate", "transit time"],
    reliability: "commercial_variable",
    implementationNote:
      "Build as a pluggable adapter with manual quote fallback; freight estimates vary materially by quote date and incoterms.",
  },
];

export const calculatorModels: CalculatorModel[] = [
  {
    id: "contribution-margin",
    name: "Contribution margin after import and ecommerce costs",
    status: "implemented",
    decision: "Can this SKU survive fees, returns, fulfilment, and paid acquisition?",
    coreFormula:
      "CM/order = selling price - landed unit cost - payment fees - marketplace fees - packaging - fulfilment - outbound shipping - return reserve",
    inputs: ["sell price", "landed unit cost", "channel fee", "payment fee", "packaging", "fulfilment", "shipping", "return rate"],
    outputs: ["contribution margin", "contribution margin %", "max CAC", "break-even ROAS"],
    founderValue: "very_high",
  },
  {
    id: "moq-break-even",
    name: "Fixed-cost break-even",
    status: "implemented",
    decision: "How many units must sell before launch and setup costs are recovered?",
    coreFormula: "break-even units = fixed launch/order costs / contribution margin per unit",
    inputs: ["MOQ", "contribution margin", "sample/testing costs", "creative", "setup", "first ads"],
    outputs: ["break-even units", "break-even sell-through %"],
    founderValue: "very_high",
  },
  {
    id: "launch-budget",
    name: "Launch cash required",
    status: "implemented",
    decision: "How much cash is required before launch with a buffer?",
    coreFormula:
      "launch cash = inventory + freight/import costs + samples + testing + setup + creative + first ads + tools + contingency",
    inputs: ["initial units", "landed unit cost", "samples", "testing", "setup", "creative", "ads", "tools", "buffer %"],
    outputs: ["minimum launch cash", "buffered launch cash", "cash at risk"],
    founderValue: "very_high",
  },
  {
    id: "cash-conversion",
    name: "Cash conversion cycle",
    status: "implemented",
    decision: "Will a profitable SKU still starve the founder of cash?",
    coreFormula: "CCC = inventory days + receivable days - supplier payable days",
    inputs: ["supplier lead time", "freight lead time", "sell-through speed", "payout delay", "supplier payment terms"],
    outputs: ["cash conversion days", "starved-cash flag", "guidance message"],
    founderValue: "very_high",
  },
  {
    id: "reorder-point",
    name: "Reorder point",
    status: "implemented",
    decision: "When should you reorder to avoid stockouts?",
    coreFormula: "ROP = avgDailyUnits * leadTimeDays + z * sqrt(LT*sigmaD^2 + D^2*sigmaLT^2)",
    inputs: ["daily sales", "lead time", "demand variability", "lead-time variability", "service level", "current stock"],
    outputs: ["reorder point units", "safety stock units", "days until reorder", "days until stockout"],
    founderValue: "high",
  },
  {
    id: "fx-sensitivity",
    name: "FX sensitivity",
    status: "implemented",
    decision: "How exposed is the landed cost to INR/NZD moves?",
    coreFormula: "costNzd = costInr / inrPerNzd; modeled at base, best, worst",
    inputs: ["base cost INR", "spot INR/NZD", "best-case INR/NZD", "worst-case INR/NZD"],
    outputs: ["base NZD", "best/worst NZD", "delta NZD and %"],
    founderValue: "very_high",
  },
  {
    id: "payback-period",
    name: "Launch cash payback",
    status: "implemented",
    decision: "How many months until launch cash is recovered at planned volume?",
    coreFormula: "paybackMonths = launchCash / max(0, monthlyContribution - monthlyOps)",
    inputs: ["launch cash", "contribution per unit", "units per month", "monthly operating costs"],
    outputs: ["monthly contribution", "net monthly cash", "payback months"],
    founderValue: "very_high",
  },
  {
    id: "freight-allocation",
    name: "Volumetric freight allocation",
    status: "implemented",
    decision: "What is freight per unit using chargeable weight rules?",
    coreFormula:
      "chargeable kg = max(weight, volume m3 * dimFactor); freight per unit = total / units; air dim 167, sea LCL dim 1000, courier dim 200.",
    inputs: ["total shipment cost", "units", "unit weight kg", "unit volume m3", "mode"],
    outputs: ["chargeable weight per unit", "freight per unit"],
    founderValue: "high",
  },
  {
    id: "gst-threshold",
    name: "NZ GST threshold check",
    status: "implemented",
    decision: "Do I need to register for NZ GST and can I recover import GST?",
    coreFormula: "Register if trailing 12-month sales > NZ$60,000 or forecast 12-month > NZ$60,000.",
    inputs: ["trailing 12-month sales", "forecast next 12-month sales", "already registered?"],
    outputs: ["registration required", "voluntary recommended", "cushion to threshold"],
    founderValue: "high",
  },
  {
    id: "sensitivity",
    name: "Scenario sensitivity",
    status: "roadmap",
    decision: "What breaks if freight, CAC, FX, returns, or demand all move against you together?",
    coreFormula: "recalculate contribution margin and launch cash under combined base/best/worst assumptions",
    inputs: ["price", "FX", "freight", "CAC", "return rate", "sell-through", "lead time"],
    outputs: ["base/best/worst margin", "cash risk", "go/no-go signal"],
    founderValue: "very_high",
  },
];

export const launchStages: LaunchStage[] = [
  {
    id: "opportunity-definition",
    stage: "1. Opportunity definition",
    goal: "Choose a narrow product wedge and target buyer.",
    gate: ["clear buyer persona", "NZ competitor price range", "category risk score", "initial moat angle"],
    toolFields: ["persona", "competitor URLs", "price band", "risk level", "brand play"],
  },
  {
    id: "demand-validation",
    stage: "2. Demand validation",
    goal: "Test demand before ordering bulk inventory.",
    gate: ["landing page live", "email capture", "survey/preorder intent", "ad test or organic demand signal"],
    toolFields: ["landing page URL", "traffic", "signup rate", "preorder intent", "CPC", "CAC estimate"],
  },
  {
    id: "supplier-discovery",
    stage: "3. Supplier discovery",
    goal: "Shortlist credible Indian exporters.",
    gate: ["IEC/GST/RCMC checked", "MOQ known", "lead time known", "certificate evidence received"],
    toolFields: ["supplier profile", "documents", "MOQ", "incoterm", "payment terms", "risk flags"],
  },
  {
    id: "compliance-prescreen",
    stage: "4. Compliance pre-screen",
    goal: "Identify NZ regulator and blockers before samples.",
    gate: ["HS candidate", "MPI/Customs/Product Safety/EPA/Medsafe owner mapped", "label/test needs listed"],
    toolFields: ["HS code", "regulator", "required documents", "testing needs", "blocked/restricted status"],
  },
  {
    id: "sample-testing",
    stage: "5. Samples and testing",
    goal: "Validate quality, packaging, and compliance evidence.",
    gate: ["sample inspected", "photos and notes stored", "label gaps found", "supplier responsiveness scored"],
    toolFields: ["sample order", "landed sample cost", "inspection notes", "test results", "pass/fail"],
  },
  {
    id: "broker-logistics",
    stage: "6. Broker and logistics setup",
    goal: "Make the first real import operationally predictable.",
    gate: ["broker quote", "client code path", "freight quote", "documents checklist", "demurrage risk understood"],
    toolFields: ["broker contact", "freight quote", "ETA", "documents", "clearance status"],
  },
  {
    id: "pricing-budget",
    stage: "7. Pricing and launch budget",
    goal: "Know margin, launch cash, and break-even before purchase order.",
    gate: ["contribution margin positive", "break-even units acceptable", "launch cash available", "worst case survivable"],
    toolFields: ["unit economics", "fixed-cost break-even", "launch budget", "scenario sensitivity"],
  },
  {
    id: "preorder-launch",
    stage: "8. Preorder and launch gate",
    goal: "Launch with constrained risk and a clear promise.",
    gate: ["refund policy", "delivery date", "checkout tested", "email flows live", "support process ready"],
    toolFields: ["preorder units", "refund rate", "launch checklist", "support macros", "go/no-go"],
  },
  {
    id: "post-launch",
    stage: "9. Post-launch review",
    goal: "Reorder winners, kill weak SKUs, and compound content.",
    gate: ["sell-through measured", "actual margin known", "feedback reviewed", "reorder decision made"],
    toolFields: ["sell-through", "actual margin", "repeat purchase", "complaints", "reorder point"],
  },
];

export const skillRecommendations: SkillRecommendation[] = [
  {
    id: "customer-research",
    name: "customer-research",
    install: "npx skills add coreyhaines31/marketingskills@customer-research",
    whyUseful: "Interview scripts, survey design, and voice-of-customer synthesis for validating product niches.",
    url: "https://skills.sh/coreyhaines31/marketingskills/customer-research",
  },
  {
    id: "market-research",
    name: "emblem-market-research",
    install: "npx skills add emblemcompany/agent-skills@emblem-market-research",
    whyUseful: "Structured competitor and category research before selecting a niche.",
    url: "https://skills.sh/emblemcompany/agent-skills/emblem-market-research",
  },
  {
    id: "ecommerce-analytics",
    name: "e-commerce-domain-knowledge",
    install: "npx skills add danhvb/my-ba-skills@e-commerce-domain-knowledge",
    whyUseful: "Ecommerce metrics, funnel concepts, and operational analytics once orders start.",
    url: "https://skills.sh/danhvb/my-ba-skills/e-commerce-domain-knowledge",
  },
  {
    id: "product-analytics",
    name: "product-analytics",
    install: "npx skills add finsilabs/awesome-ecommerce-skills@product-analytics",
    whyUseful: "SKU-level analytics and product performance dashboards.",
    url: "https://skills.sh/finsilabs/awesome-ecommerce-skills/product-analytics",
  },
  {
    id: "seo-content-strategy",
    name: "seo-content-strategist",
    install: "npx skills add ncklrs/startup-os-skills@seo-content-strategist",
    whyUseful: "Content briefs and SEO roadmap for gift guides, craft pages, and comparison content.",
    url: "https://skills.sh/ncklrs/startup-os-skills/seo-content-strategist",
  },
  {
    id: "pricing-strategy",
    name: "pricing-strategy",
    install: "npx skills add coreyhaines31/marketingskills@pricing-strategy",
    whyUseful: "Good-better-best bundle design and willingness-to-pay research.",
    url: "https://skills.sh/coreyhaines31/marketingskills/pricing-strategy",
  },
];
