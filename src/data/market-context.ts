/**
 * Market context layer
 * --------------------
 * All values here are sourced from the URLs in the `sourceUrls` field for each entry.
 * Trade volumes, diaspora counts, freight ranges, and FX bands are research benchmarks,
 * not live feeds. The UI must label them as such and link out to the source.
 *
 * Verification cadence:
 *   - tradeFlows: refresh annually (Stats NZ Overseas Merchandise Trade)
 *   - diasporaProfile: every Census release (5 years)
 *   - freightMatrix: refresh quarterly with at least one fresh forwarder quote
 *   - fxBaseline: spot is fetched live via /api/fx; ranges are 12-month research anchors
 *   - festivalCalendar: confirmed annually for the upcoming year
 *   - exporterDirectories: re-verified manually each quarter
 */

export type DataConfidence = "high" | "medium" | "low";

export interface TradeFlowEntry {
  id: string;
  hs2: string;
  category: string;
  exampleProducts: string;
  importValueNzdMillions2025: number;
  yearOnYearDirection: "up" | "flat" | "down" | "unknown";
  notes: string;
  sourceUrls: string[];
}

export interface DiasporaRegion {
  id: string;
  region: string;
  indianPopulation2023: number;
  shareOfRegionPct: number;
  growthSince2018Pct: number | null;
  topCities: string[];
  marketingNote: string;
}

export interface DiasporaProfile {
  asOf: string;
  totalIndianEthnicity: number;
  totalBornInIndia: number;
  growthSince2018Pct: number;
  medianAge: number;
  bilingualSharePct: number;
  topLanguages: { language: string; sharePct: number }[];
  projectedAnnualGrowthPct: number;
  regions: DiasporaRegion[];
  sourceUrls: string[];
  notes: string;
}

export type FreightMode = "sea_fcl" | "sea_lcl" | "air" | "courier";

export interface FreightRateBand {
  id: string;
  mode: FreightMode;
  modeLabel: string;
  unit: string;
  lowNzd: number;
  medianNzd: number;
  highNzd: number;
  minimumChargeNzd?: number;
  transitDaysLow: number;
  transitDaysHigh: number;
  origin: string;
  destination: string;
  surchargeNote: string;
  bestFor: string;
  sourceUrls: string[];
}

export interface FxBaseline {
  asOf: string;
  spotNzdPerInr: number;
  spotInrPerNzd: number;
  twelveMonthLowInrPerNzd: number;
  twelveMonthHighInrPerNzd: number;
  fiveYearLowInrPerNzd: number;
  fiveYearHighInrPerNzd: number;
  recentTrend: string;
  stressBandPct: number;
  freeApi: { name: string; url: string; quota: string; baseEndpoint: string };
  fallbackApi: { name: string; url: string; note: string };
  sourceUrls: string[];
}

export interface FestivalEntry {
  id: string;
  name: string;
  dates2026: string[];
  dates2027: string[];
  dates2028: string[];
  dateConfidence: "confirmed" | "projected_moonsight";
  description: string;
  productCategories: string[];
  recommendedLeadTimeWeeks: number;
  peakSalesWindowDays: number;
  sourceUrls: string[];
}

export interface ExporterDirectoryEntry {
  id: string;
  cluster: string;
  councilName: string;
  url: string;
  searchUrlPattern: string | null;
  dataFields: string[];
  accessModel:
    | "free"
    | "free_browse_gated_contacts"
    | "pdf"
    | "request"
    | "paid"
    | "marketplace";
  protocol: "http" | "https";
  notes: string;
  verifiedAt: string;
}

/**
 * Trade flow benchmarks
 * Source: UN Comtrade values for CY2025 converted at RBNZ 2025 mean USD/NZD 0.5820,
 * cross-anchored to MFAT total NZ$1,880M (year ended June 2025).
 * Values are research benchmarks; for legal use re-derive from the Stats NZ "Imports HS10
 * by country" CSV filtered to country = INDIA.
 */
export const tradeFlows: TradeFlowEntry[] = [
  {
    id: "hs09",
    hs2: "09",
    category: "Coffee, tea, mate and spices",
    exampleProducts: "black tea, masala blends, whole spices, chai mixes",
    importValueNzdMillions2025: 70,
    yearOnYearDirection: "up",
    notes: "Spices Board of India is the dominant counter-party; tea volume has grown post-2024 with rising NZ chai retail.",
    sourceUrls: [
      "https://comtradeplus.un.org/",
      "https://www.stats.govt.nz/large-datasets/csv-files-for-download/overseas-merchandise-trade-datasets/",
    ],
  },
  {
    id: "hs10",
    hs2: "10",
    category: "Cereals (rice and pulses precursor)",
    exampleProducts: "basmati rice, broken rice, paddy",
    importValueNzdMillions2025: 95,
    yearOnYearDirection: "up",
    notes: "India is now NZ's largest basmati supplier. Subject to MPI risk profile for cereal imports.",
    sourceUrls: [
      "https://comtradeplus.un.org/",
      "https://www.mfat.govt.nz/en/trade/free-trade-agreements/free-trade-agreements-concluded-but-not-in-force/india-fta",
    ],
  },
  {
    id: "hs19",
    hs2: "19",
    category: "Preparations of cereals, snacks",
    exampleProducts: "ready-to-eat snacks, papad, bhujia, biscuits",
    importValueNzdMillions2025: 28,
    yearOnYearDirection: "up",
    notes: "Branded ethnic snack imports growing with diaspora retail; FSANZ labelling is the gating issue.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs21",
    hs2: "21",
    category: "Misc edible preparations",
    exampleProducts: "instant masala mixes, pickles, chutneys, sauces",
    importValueNzdMillions2025: 22,
    yearOnYearDirection: "up",
    notes: "High-margin gift-friendly category; allergen and metal-content compliance must be checked per SKU.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs30",
    hs2: "30",
    category: "Pharmaceuticals",
    exampleProducts: "generics, OTC formulations",
    importValueNzdMillions2025: 38,
    yearOnYearDirection: "up",
    notes: "Out of scope for an indie importer (Medsafe gating). Listed for context only.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs33",
    hs2: "33",
    category: "Essential oils, cosmetics, perfumery",
    exampleProducts: "essential oils, attars, toiletries, soaps",
    importValueNzdMillions2025: 21,
    yearOnYearDirection: "flat",
    notes: "EPA cosmetic rule changes (Jan 2026) raised the bar; therapeutic-claim products fall under Medsafe.",
    sourceUrls: [
      "https://comtradeplus.un.org/",
      "https://www.epa.govt.nz/news-and-alerts/latest-news/cosmetic-products-rule-changes-started-from-1-january-2026/",
    ],
  },
  {
    id: "hs41",
    hs2: "41",
    category: "Raw hides and leather",
    exampleProducts: "tanned and finished leather",
    importValueNzdMillions2025: 6,
    yearOnYearDirection: "flat",
    notes: "Niche B2B trade; finished leather goods are tracked under HS 42.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs42",
    hs2: "42",
    category: "Leather articles, bags, wallets",
    exampleProducts: "leather bags, wallets, belts, journal covers",
    importValueNzdMillions2025: 9,
    yearOnYearDirection: "flat",
    notes: "Brand-led small-batch leather goods can carry 2-3x landed cost; CITES/animal-skin checks for exotic skins.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs44",
    hs2: "44",
    category: "Wood and articles of wood",
    exampleProducts: "carved wood, mango-wood homeware, kitchen tools",
    importValueNzdMillions2025: 12,
    yearOnYearDirection: "up",
    notes: "MPI biosecurity is the dominant cost; ISPM 15 packaging plus phytosanitary certificate per shipment.",
    sourceUrls: [
      "https://comtradeplus.un.org/",
      "https://www.mpi.govt.nz/import/forest-products/wood-products",
    ],
  },
  {
    id: "hs46",
    hs2: "46",
    category: "Plaiting materials and basketware",
    exampleProducts: "rattan baskets, palm-leaf mats, woven storage",
    importValueNzdMillions2025: 4,
    yearOnYearDirection: "flat",
    notes: "Low-volume but high-margin gifting; biosecurity treatment evidence is mandatory.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs48",
    hs2: "48",
    category: "Paper and paperboard articles",
    exampleProducts: "handmade paper, journals, gift wrap",
    importValueNzdMillions2025: 7,
    yearOnYearDirection: "up",
    notes: "Sustainable stationery cluster; seed paper and dung paper need MPI clearance.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs50_53",
    hs2: "50-53",
    category: "Silk, wool, cotton, vegetable fibres",
    exampleProducts: "silk yarn, jute fibre, cotton",
    importValueNzdMillions2025: 18,
    yearOnYearDirection: "flat",
    notes: "Mostly raw material; finished goods sit under HS 54-63.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs57",
    hs2: "57",
    category: "Carpets and floor coverings",
    exampleProducts: "coir mats, cotton dhurries, jute rugs",
    importValueNzdMillions2025: 15,
    yearOnYearDirection: "up",
    notes: "Coir doormats and jute rugs travel best by sea LCL; design premium beats commodity competition.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs61_62",
    hs2: "61-62",
    category: "Apparel (knitted and woven)",
    exampleProducts: "ready-to-wear, ethnic wear, sleepwear",
    importValueNzdMillions2025: 145,
    yearOnYearDirection: "up",
    notes: "Largest category by value; small importers should target festival/diaspora-specific niches not commodity apparel.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs63",
    hs2: "63",
    category: "Other made-up textiles",
    exampleProducts: "table linens, cushion covers, throws, towels",
    importValueNzdMillions2025: 38,
    yearOnYearDirection: "up",
    notes: "Cotton/khadi block-printed homeware is the strongest moat lane in this chapter for indie brands.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs64",
    hs2: "64",
    category: "Footwear",
    exampleProducts: "leather sandals, juttis, espadrilles",
    importValueNzdMillions2025: 11,
    yearOnYearDirection: "flat",
    notes: "Sizing/return risk is the dominant cost; bias to one-size-friendly slip-ons or kids/wedding niches.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs69",
    hs2: "69",
    category: "Ceramic products",
    exampleProducts: "pottery, terracotta, ceramic tableware",
    importValueNzdMillions2025: 9,
    yearOnYearDirection: "flat",
    notes: "Food-contact ceramics need lead/cadmium leach test reports.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs71",
    hs2: "71",
    category: "Jewellery and precious metal articles",
    exampleProducts: "silver jewellery, fashion jewellery",
    importValueNzdMillions2025: 17,
    yearOnYearDirection: "up",
    notes: "Hallmarking and metal disclosure required; Indian silver is a known niche.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
  {
    id: "hs73_74",
    hs2: "73-74",
    category: "Articles of iron, steel, copper",
    exampleProducts: "stainless dabbas, brass diyas, copper bottles",
    importValueNzdMillions2025: 19,
    yearOnYearDirection: "up",
    notes: "Best-margin homeware lane; food-contact lacquer/coating evidence is the gating step.",
    sourceUrls: ["https://comtradeplus.un.org/"],
  },
];

export const totalNzImportsFromIndiaNzdMillions2025 = 1510;
export const tradeFlowAnchorYearEndedJune2025NzdMillions = 1880;
export const tradeFlowDataAsOf = "2026-04-29";

/**
 * NZ diaspora context
 * Source: Stats NZ 2023 Census ethnic-group summary plus per-region infographics.
 * 2018 baselines for Waikato/Canterbury/Bay of Plenty traced through Stats NZ TABLECODE8321.
 */
export const diasporaProfile: DiasporaProfile = {
  asOf: "2026-04-29",
  totalIndianEthnicity: 292092,
  totalBornInIndia: 142920,
  growthSince2018Pct: 22.1,
  medianAge: 32.4,
  bilingualSharePct: 51.9,
  topLanguages: [
    { language: "Hindi", sharePct: 16.4 },
    { language: "Panjabi", sharePct: 16.4 },
    { language: "Gujarati", sharePct: 12.4 },
    { language: "Tamil", sharePct: 3.7 },
  ],
  projectedAnnualGrowthPct: 3.4,
  regions: [
    {
      id: "auckland",
      region: "Auckland",
      indianPopulation2023: 175794,
      shareOfRegionPct: 10.6,
      growthSince2018Pct: 13.5,
      topCities: ["Otara-Papatoetoe", "Henderson", "Manukau", "Howick"],
      marketingNote:
        "60% of NZ Indians live here. Indian is now Auckland's 4th-largest ethnic group; Hindi and Panjabi advertising is broadly literate.",
    },
    {
      id: "wellington",
      region: "Wellington",
      indianPopulation2023: 27879,
      shareOfRegionPct: 5.4,
      growthSince2018Pct: 25.4,
      topCities: ["Wellington City", "Lower Hutt", "Porirua"],
      marketingNote:
        "Hindi is the 5th most spoken language in Wellington with ~7,683 speakers. Office-worker corporate gifting is a viable wedge.",
    },
    {
      id: "waikato",
      region: "Waikato",
      indianPopulation2023: 26019,
      shareOfRegionPct: 5.2,
      growthSince2018Pct: 50.4,
      topCities: ["Hamilton", "Cambridge"],
      marketingNote:
        "Hamilton has one of NZ's fastest-growing diaspora populations (~7.3% Indian); local Indian groceries are reliable wholesale partners.",
    },
    {
      id: "canterbury",
      region: "Canterbury",
      indianPopulation2023: 21660,
      shareOfRegionPct: 3.3,
      growthSince2018Pct: 46.7,
      topCities: ["Christchurch"],
      marketingNote:
        "Christchurch has fewer dedicated South-Asian retail anchors, leaving DTC and pop-up shipping under-served.",
    },
    {
      id: "bay-of-plenty",
      region: "Bay of Plenty",
      indianPopulation2023: 13284,
      shareOfRegionPct: 4.0,
      growthSince2018Pct: 28.5,
      topCities: ["Tauranga", "Rotorua"],
      marketingNote:
        "Panjabi has overtaken Hindi locally; rural-adjacent gifting and home-decor demand is real but under-marketed.",
    },
  ],
  sourceUrls: [
    "https://tools.summaries.stats.govt.nz/ethnic-group/indian",
    "https://www.stats.govt.nz/information-releases/2023-census-population-counts-by-ethnic-group-age-and-maori-descent-and-dwelling-counts/",
    "https://www.stats.govt.nz/infographics/detailed-regional-infographics-from-2023-census/our-region-auckland/",
    "https://www.stats.govt.nz/information-releases/national-ethnic-population-projections-2023base-2048/",
  ],
  notes:
    "Counts are Stats NZ random-rounded base-3 and may not sum precisely. People can belong to more than one ethnic group, so totals exceed individuals when summed across groups.",
};

/**
 * India to NZ freight rate matrix
 * Source: Cogoport, Flexport, NZ Shipping, Maersk BAF (Jan 2026), Mainfreight FSC bulletin
 * (Mar 2026), CargoCharges (Apr 2026), Drewry WCI (23 Apr 2026 reading), Xeneta updates.
 * USD-derived rows use USD/NZD 0.59 (~ April 2026 spot).
 */
export const freightMatrix: FreightRateBand[] = [
  {
    id: "sea-fcl-20-nhava-akl",
    mode: "sea_fcl",
    modeLabel: "Sea FCL 20ft",
    unit: "per container",
    lowNzd: 2400,
    medianNzd: 3600,
    highNzd: 5500,
    transitDaysLow: 20,
    transitDaysHigh: 35,
    origin: "Nhava Sheva (JNPT) or Mundra",
    destination: "Auckland (Tauranga via tranship in some routings)",
    surchargeNote:
      "Add Maersk BAF NZ$686/20DRY (eff Jan 2026), occasional PSS NZ$340-400, NZ THC and customs DO. Strait of Hormuz EBS has triggered NZ$120-260/TEU surges in 2026.",
    bestFor: "12+ CBM consolidated orders; commodity furniture, mats, jute rolls, ceramics.",
    sourceUrls: [
      "https://www.maersk.com/news/articles/2025/12/01/bunker-adjustment-factor",
      "https://www.cogoport.com/",
      "https://www.flexport.com/rates/innsa/nzakl",
    ],
  },
  {
    id: "sea-lcl-akl",
    mode: "sea_lcl",
    modeLabel: "Sea LCL",
    unit: "per CBM",
    lowNzd: 220,
    medianNzd: 320,
    highNzd: 475,
    minimumChargeNzd: 280,
    transitDaysLow: 30,
    transitDaysHigh: 45,
    origin: "Mumbai or Chennai consolidator",
    destination: "Auckland CFS",
    surchargeNote:
      "Charged on whichever is greater of 1 CBM or 1,000 kg. Add NZ THC, devanning, MPI biosecurity inspection, and 15% GST on landed value over NZ$1,000.",
    bestFor: "2-12 CBM mid-sized first orders; coir mats, brass, ceramics, jute homeware.",
    sourceUrls: [
      "https://newzealandshipping.co.nz/shipping/price/imports",
      "https://www.flexport.com/rates/innsa/nzakl",
    ],
  },
  {
    id: "air-del-akl",
    mode: "air",
    modeLabel: "Air freight",
    unit: "per chargeable kg",
    lowNzd: 6.8,
    medianNzd: 8.5,
    highNzd: 13.5,
    minimumChargeNzd: 90,
    transitDaysLow: 2,
    transitDaysHigh: 5,
    origin: "Delhi, Mumbai, or Bengaluru",
    destination: "Auckland",
    surchargeNote:
      "Volumetric divisor 6,000. FSC NZ$0.45-1.45/kg via SQ/MH/AI/AirNZ (Mainfreight Mar 2026 schedule). Add security NZ$0.25-0.45/kg, AWB/document fee NZ$85-260/shipment.",
    bestFor: "Sample drops, restocks, and 50-300 kg festival pushes where margin can absorb air rates.",
    sourceUrls: [
      "https://www.mainfreight.com/global/en/global-services/air",
      "https://www.cogoport.com/",
    ],
  },
  {
    id: "courier-aggregator",
    mode: "courier",
    modeLabel: "International courier",
    unit: "per shipment kg",
    lowNzd: 13,
    medianNzd: 22,
    highNzd: 35,
    minimumChargeNzd: 35,
    transitDaysLow: 4,
    transitDaysHigh: 7,
    origin: "Any Indian metro pickup",
    destination: "Door delivery in NZ",
    surchargeNote:
      "DHL/FedEx retail NZD 25-40/kg; Indian aggregators (Shipyaari, CargoCharges) reduce to NZD 13-22/kg. Includes FSC ~30% and remote-area uplift if applicable.",
    bestFor: "First samples (1-10 kg), urgent restocks, and seller-fulfilled customer drops.",
    sourceUrls: [
      "https://cargocharges.com/send-courier-from-india-to-new-zealand-charges.html",
      "https://www.dhl.com/nz-en/home.html",
    ],
  },
];

/**
 * INR/NZD baseline
 * Source: Wise mid-market history (29 Apr 2026), poundsterlinglive 2026 history,
 * Reuters INR record-low coverage (Mar 2026), RBNZ Feb 2026 OCR statement.
 * Live spot is fetched from Frankfurter v2 (api.frankfurter.dev) via /api/fx.
 */
export const fxBaseline: FxBaseline = {
  asOf: "2026-04-29",
  spotNzdPerInr: 0.01798,
  spotInrPerNzd: 55.6,
  twelveMonthLowInrPerNzd: 51.66,
  twelveMonthHighInrPerNzd: 55.76,
  fiveYearLowInrPerNzd: 45,
  fiveYearHighInrPerNzd: 55.76,
  recentTrend:
    "INR weakened ~9% vs USD in FY26 (record lows past 95 INR/USD in Mar 2026). NZD/INR re-rated from a 48-53 multi-year band into 53-56 from late 2024 onward; risk skew is further INR weakness rather than NZD strength.",
  stressBandPct: 10,
  freeApi: {
    name: "Frankfurter",
    url: "https://www.frankfurter.app/docs/",
    quota: "No published daily/monthly quota; commercial use allowed",
    baseEndpoint: "https://api.frankfurter.app",
  },
  fallbackApi: {
    name: "ECB Euro reference rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
    note: "Self-host the daily XML and compute INR/NZD = (1/EURINR) * EURNZD.",
  },
  sourceUrls: [
    "https://wise.com/us/currency-converter/inr-to-nzd-rate/history",
    "https://www.poundsterlinglive.com/history/NZD-INR-2026",
    "https://www.rbnz.govt.nz/news-and-events/news/2026/02/ocr-on-hold-at-2-25-with-inflation-expected-to-fall",
  ],
};

/**
 * Festival calendar
 * Sources: Drik Panchang (Auckland-localised tithi), FIANZ, Auckland Council Diwali events.
 * Eid dates marked projected_moonsight depend on FIANZ moon-sighting confirmation ~24h out.
 */
export const festivalCalendar: FestivalEntry[] = [
  {
    id: "diwali",
    name: "Diwali",
    dates2026: ["2026-11-08"],
    dates2027: ["2027-10-29"],
    dates2028: ["2028-11-17"],
    dateConfidence: "confirmed",
    description: "The biggest South-Asian festival window; lights, sweets, gifting, decor, and ritual hosting peak.",
    productCategories: ["lights", "decor", "brass", "sweets", "gifts", "hampers", "attire", "devotional"],
    recommendedLeadTimeWeeks: 12,
    peakSalesWindowDays: 21,
    sourceUrls: [
      "https://www.drikpanchang.com/diwali/diwali-day-date-time.html?geoname-id=2193733",
      "https://www.aucklandcouncil.govt.nz/arts-culture-heritage/our-events/Pages/diwali-festival.aspx",
    ],
  },
  {
    id: "holi",
    name: "Holi",
    dates2026: ["2026-03-04"],
    dates2027: ["2027-03-23"],
    dates2028: ["2028-03-11"],
    dateConfidence: "confirmed",
    description: "Festival of colours; gulal, sweets, organic colour packs, and party-pack gifting.",
    productCategories: ["sweets", "gifts", "decor", "attire"],
    recommendedLeadTimeWeeks: 8,
    peakSalesWindowDays: 14,
    sourceUrls: ["https://www.drikpanchang.com/festivals/holi/holi-festival.html"],
  },
  {
    id: "raksha-bandhan",
    name: "Raksha Bandhan",
    dates2026: ["2026-08-28"],
    dates2027: ["2027-08-17"],
    dates2028: ["2028-09-04"],
    dateConfidence: "confirmed",
    description: "Sister-to-brother rakhi sending and family gifting window; courier-driven sales spike.",
    productCategories: ["jewellery", "gifts", "sweets", "hampers"],
    recommendedLeadTimeWeeks: 8,
    peakSalesWindowDays: 18,
    sourceUrls: ["https://www.drikpanchang.com/festivals/rakshabandhan/raksha-bandhan-date-time.html"],
  },
  {
    id: "eid-al-fitr",
    name: "Eid al-Fitr",
    dates2026: ["2026-03-20"],
    dates2027: ["2027-03-09"],
    dates2028: ["2028-02-26"],
    dateConfidence: "projected_moonsight",
    description: "End-of-Ramadan celebration. Hampers, attire, sweets, and home decor.",
    productCategories: ["sweets", "gifts", "hampers", "attire", "decor"],
    recommendedLeadTimeWeeks: 10,
    peakSalesWindowDays: 14,
    sourceUrls: ["https://fianz.com/"],
  },
  {
    id: "eid-al-adha",
    name: "Eid al-Adha",
    dates2026: ["2026-05-27"],
    dates2027: ["2027-05-16"],
    dates2028: ["2028-05-05"],
    dateConfidence: "projected_moonsight",
    description: "Festival of sacrifice with strong family-gifting and hosting demand.",
    productCategories: ["sweets", "gifts", "hampers", "attire"],
    recommendedLeadTimeWeeks: 10,
    peakSalesWindowDays: 12,
    sourceUrls: ["https://fianz.com/"],
  },
  {
    id: "pongal",
    name: "Pongal / Makar Sankranti",
    dates2026: ["2026-01-14"],
    dates2027: ["2027-01-14"],
    dates2028: ["2028-01-15"],
    dateConfidence: "confirmed",
    description: "Tamil and pan-Indian harvest festival; brass, copper, sweets, and devotional sales.",
    productCategories: ["brass", "copperware", "sweets", "devotional"],
    recommendedLeadTimeWeeks: 8,
    peakSalesWindowDays: 10,
    sourceUrls: ["https://www.drikpanchang.com/festivals/pongal/pongal-festival.html"],
  },
  {
    id: "navratri-dussehra",
    name: "Navratri and Dussehra",
    dates2026: ["2026-10-11", "2026-10-19"],
    dates2027: ["2027-09-30", "2027-10-09"],
    dates2028: ["2028-10-18", "2028-10-26"],
    dateConfidence: "confirmed",
    description: "Nine nights of dance and devotion; attire, jewellery, and Ayurveda rituals peak.",
    productCategories: ["attire", "jewellery", "devotional", "ayurveda", "decor"],
    recommendedLeadTimeWeeks: 10,
    peakSalesWindowDays: 18,
    sourceUrls: ["https://www.drikpanchang.com/navratri/navratri-festival.html"],
  },
  {
    id: "karva-chauth",
    name: "Karva Chauth",
    dates2026: ["2026-10-28"],
    dates2027: ["2027-10-17"],
    dates2028: ["2028-11-05"],
    dateConfidence: "confirmed",
    description: "Married women's fasting festival; jewellery, attire, gifting, and devotional ritual sets sell.",
    productCategories: ["jewellery", "attire", "devotional", "gifts"],
    recommendedLeadTimeWeeks: 9,
    peakSalesWindowDays: 10,
    sourceUrls: ["https://www.drikpanchang.com/karva-chauth/karva-chauth-vrat.html"],
  },
  {
    id: "onam",
    name: "Onam",
    dates2026: ["2026-08-26"],
    dates2027: ["2027-09-13"],
    dates2028: ["2028-09-01"],
    dateConfidence: "confirmed",
    description: "Kerala harvest festival; banana-leaf hosting, sadhya kits, and floral mats spike.",
    productCategories: ["decor", "gifts", "devotional", "sweets"],
    recommendedLeadTimeWeeks: 8,
    peakSalesWindowDays: 10,
    sourceUrls: ["https://www.drikpanchang.com/festivals/onam/onam-festival-day.html"],
  },
  {
    id: "ganesh-chaturthi",
    name: "Ganesh Chaturthi",
    dates2026: ["2026-09-14"],
    dates2027: ["2027-09-04"],
    dates2028: ["2028-08-23"],
    dateConfidence: "confirmed",
    description: "Maharashtra-led 11-day Ganesha festival; eco-idols, decor, and sweets sell.",
    productCategories: ["devotional", "decor", "sweets", "eco-decor"],
    recommendedLeadTimeWeeks: 9,
    peakSalesWindowDays: 14,
    sourceUrls: ["https://www.drikpanchang.com/festivals/ganesh-chaturthi/ganesh-chaturthi-date-time.html"],
  },
  {
    id: "christmas",
    name: "Christmas (NZ secular gifting)",
    dates2026: ["2026-12-25"],
    dates2027: ["2027-12-25"],
    dates2028: ["2028-12-25"],
    dateConfidence: "confirmed",
    description: "NZ-wide gifting peak; Indian artisan gifts, hampers, decor, and stocking-fillers fit.",
    productCategories: ["gifts", "hampers", "decor", "ayurveda", "sweets"],
    recommendedLeadTimeWeeks: 14,
    peakSalesWindowDays: 28,
    sourceUrls: ["https://www.publicholidays.co.nz/"],
  },
  {
    id: "mothers-day-nz",
    name: "Mother's Day NZ",
    dates2026: ["2026-05-10"],
    dates2027: ["2027-05-09"],
    dates2028: ["2028-05-14"],
    dateConfidence: "confirmed",
    description: "Pampering and gifting peak; Ayurveda, jewellery, and homeware bundle well.",
    productCategories: ["gifts", "ayurveda", "jewellery", "hampers"],
    recommendedLeadTimeWeeks: 8,
    peakSalesWindowDays: 14,
    sourceUrls: ["https://www.publicholidays.co.nz/mothers-day/"],
  },
  {
    id: "wedding-season",
    name: "South-Asian wedding peaks (NZ)",
    dates2026: ["2026-02-01", "2026-02-28", "2026-11-01", "2026-12-15"],
    dates2027: ["2027-02-01", "2027-02-28", "2027-11-01", "2027-12-15"],
    dates2028: ["2028-02-01", "2028-02-28", "2028-11-01", "2028-12-15"],
    dateConfidence: "confirmed",
    description: "Indian-origin weddings cluster around Feb-Mar and Nov-Dec; favours, jewellery, attire, and gifting volumes spike.",
    productCategories: ["gifts", "jewellery", "attire", "hampers", "decor"],
    recommendedLeadTimeWeeks: 16,
    peakSalesWindowDays: 60,
    sourceUrls: ["https://www.aucklandcouncil.govt.nz/"],
  },
];

/**
 * Indian exporter directories per cluster
 * Verified 2026-04-29. Many councils gate contact details behind login or PDF; the
 * `accessModel` field tells the UI how to set buyer expectations.
 */
export const exporterDirectories: ExporterDirectoryEntry[] = [
  {
    id: "spices-board",
    cluster: "spices",
    councilName: "Spices Board India",
    url: "https://www.indianspices.com/marketing/exporter-directory.html",
    searchUrlPattern: "https://www.indianspices.com/marketing/exporter-search.html?spice={query}",
    dataFields: ["company", "address", "spice", "certifications", "contact"],
    accessModel: "free",
    protocol: "http",
    notes: "Live searchable list; HTTP-only so flag for new-tab handling. Authoritative for CRES-registered exporters.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "tea-board",
    cluster: "tea",
    councilName: "Tea Board India",
    url: "https://www.teaboard.gov.in/",
    searchUrlPattern: null,
    dataFields: ["registered exporters", "auction calendar", "bulletins"],
    accessModel: "request",
    protocol: "https",
    notes: "Tea exporter list is published in board bulletins; contact directory available on request.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "coir-board",
    cluster: "coir",
    councilName: "Coir Board of India",
    url: "http://coirboard.gov.in/?page_id=133",
    searchUrlPattern: null,
    dataFields: ["exporter list PDF", "scheme details"],
    accessModel: "pdf",
    protocol: "http",
    notes: "Official exporter list is a downloadable PDF; mirror to your storage and re-check quarterly.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "jpdepc",
    cluster: "jute",
    councilName: "Jute Products Development and Export Promotion Council",
    url: "https://jpdepc.org/MemberSearch.aspx",
    searchUrlPattern: "https://jpdepc.org/MemberSearch.aspx?Product={query}",
    dataFields: ["company", "RCMC", "products", "contact"],
    accessModel: "free",
    protocol: "https",
    notes: "Searchable RCMC member directory; the most reliable starting point for jute homeware sourcing.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "epch",
    cluster: "handicrafts",
    councilName: "Export Promotion Council for Handicrafts (EPCH)",
    url: "https://www.epch.in/index.php?option=com_membersdir",
    searchUrlPattern: null,
    dataFields: ["company", "city", "product", "contact"],
    accessModel: "free_browse_gated_contacts",
    protocol: "https",
    notes: "Browse is open; some contact details require IHGF buyer registration.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "hepc",
    cluster: "handlooms",
    councilName: "Handloom Export Promotion Council",
    url: "https://www.hepcindia.com/our-members.php",
    searchUrlPattern: null,
    dataFields: ["company", "RCMC", "products"],
    accessModel: "request",
    protocol: "https",
    notes: "Membership directory exists but lacks open product search; use cross-cutting marketplaces alongside.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "aepc",
    cluster: "textiles-garments",
    councilName: "Apparel Export Promotion Council",
    url: "https://aepcindia.com/exporters-directory",
    searchUrlPattern: "https://aepcindia.com/exporters-directory?keyword={query}",
    dataFields: ["company", "city", "products", "RCMC"],
    accessModel: "free",
    protocol: "https",
    notes: "Free directory; backend is occasionally flaky on high-load days.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "pharmexcil",
    cluster: "ayurveda-herbs",
    councilName: "Pharmaceuticals Export Promotion Council (Pharmexcil)",
    url: "https://pharmexcil.com/v1/exporters-directory",
    searchUrlPattern: "https://pharmexcil.com/v1/exporters-directory?product={query}",
    dataFields: ["exporter", "category", "address"],
    accessModel: "free_browse_gated_contacts",
    protocol: "https",
    notes: "Use for AYUSH/Ayurveda sourcing; therapeutic claims still gate by NZ Medsafe.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "ayushexcil",
    cluster: "ayurveda-herbs",
    councilName: "AYUSH Export Promotion Council (AYUSHEXCIL)",
    url: "https://ayushexcil.in/",
    searchUrlPattern: null,
    dataFields: ["member login", "AYUSH product categories", "council contact"],
    accessModel: "request",
    protocol: "https",
    notes: "Official council portal; exporter discovery now appears to route through member services, so cross-check therapeutic claims and request current member details.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "cle",
    cluster: "leather",
    councilName: "Council for Leather Exports",
    url: "https://leatherindia.org/leather-industry/exporter-directory/",
    searchUrlPattern: null,
    dataFields: ["company", "leather category", "city", "contact PDF"],
    accessModel: "pdf",
    protocol: "https",
    notes: "Full directory delivered as PDF; mirror to local storage.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "eepc",
    cluster: "brass-metalware",
    councilName: "EEPC India (Engineering Export Promotion)",
    url: "https://www.eepcindia.org/Member-Directory",
    searchUrlPattern: null,
    dataFields: ["company", "engineering category", "city"],
    accessModel: "free_browse_gated_contacts",
    protocol: "https",
    notes: "Use for stainless and brass kitchenware; contact details need EEPC buyer login.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "capexil",
    cluster: "paper",
    councilName: "CAPEXIL Paper and Paper Products Panel",
    url: "https://capexil.org/paper-and-paper-products/",
    searchUrlPattern: null,
    dataFields: ["panel members PDF"],
    accessModel: "pdf",
    protocol: "https",
    notes: "Members published in panel PDFs; pair with cross-cutting marketplaces for quick scoping.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "kvic",
    cluster: "khadi",
    councilName: "Khadi and Village Industries Commission",
    url: "https://www.kvic.gov.in/",
    searchUrlPattern: null,
    dataFields: ["khadi mark holders (request)", "schemes", "policies"],
    accessModel: "request",
    protocol: "https",
    notes: "Khadi Mark holder list is not openly published; request via KVIC officers or use authorised retailers.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "indiamart",
    cluster: "cross-cutting-marketplace",
    councilName: "IndiaMART",
    url: "https://www.indiamart.com/",
    searchUrlPattern: "https://dir.indiamart.com/search.mp?ss={query}",
    dataFields: ["product", "supplier", "city", "MOQ", "rating"],
    accessModel: "marketplace",
    protocol: "https",
    notes: "Largest open Indian B2B marketplace; treat ratings as soft signals and verify IEC/GST separately.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "tradeindia",
    cluster: "cross-cutting-marketplace",
    councilName: "TradeIndia",
    url: "https://www.tradeindia.com/",
    searchUrlPattern: "https://www.tradeindia.com/search.html?keyword={query}",
    dataFields: ["product", "supplier", "MOQ", "city"],
    accessModel: "marketplace",
    protocol: "https",
    notes: "Smaller than IndiaMART but includes verified-supplier badges.",
    verifiedAt: "2026-04-29",
  },
  {
    id: "alibaba-india",
    cluster: "cross-cutting-marketplace",
    councilName: "Alibaba India suppliers",
    url: "https://www.alibaba.com/Country-Search/India.html",
    searchUrlPattern: "https://www.alibaba.com/trade/search?country=IN&SearchText={query}",
    dataFields: ["product", "supplier", "MOQ", "trade assurance", "review"],
    accessModel: "marketplace",
    protocol: "https",
    notes: "Useful for OEM/ODM but biased to Chinese sellers; filter to country=IN.",
    verifiedAt: "2026-04-29",
  },
];

/** Helper used by report generator and components. */
export function getExportersForCluster(cluster: string) {
  return exporterDirectories.filter(
    (entry) => entry.cluster === cluster || entry.cluster === "cross-cutting-marketplace",
  );
}
