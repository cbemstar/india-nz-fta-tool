/**
 * Analysis depth layer — methodology, data limitations, and per-product overlays
 * merged at read time (see db.mapProduct). Keeps seed lean while making the UI
 * explicit about what is assumed vs what must be verified.
 */

import type { ProductAnalysisOverlay, ProductCandidate } from "@/lib/types";

const defaultOverlay: ProductAnalysisOverlay = {
  freightSensitivity: "medium",
  rulesOfOriginComplexity: "medium",
  typicalLeadTimeDays: { low: 28, high: 55 },
  dataGaps: [
    "Tariff rates are indicative until matched to a customs ruling or broker classification for your SKU.",
    "NZ shelf prices are benchmark bands, not live retailer scrapes.",
    "India ex-works costs are modelled ranges — replace with supplier quotes.",
  ],
  verificationPriorities: [
    "Confirm HS chapter subdivision with a NZ customs broker using product specs and composition.",
    "Get one forwarder quote per lane (air vs sea LCL) with chargeable weight.",
    "Capture competitor landed retail or D2C price for the same pack size.",
  ],
  serpQueryTemplates: [
    `"${"{productName}"}" site:nz`,
    `"${"{category}"}" buy new zealand`,
  ],
  keyRisks: [
    "Classification drift if materials or use-case differ from the assumption.",
    "Biosecurity or food notice changes for natural or plant-based SKUs.",
  ],
  evidenceNotes: {
    hsCodes: "modelled_assumption",
    dutyRates: "modelled_assumption",
    nzPricing: "modelled_assumption",
    indiaCosts: "modelled_assumption",
  },
  scenarioStressHints: [
    "Re-run sensitivity when INR/NZD moves more than the stress band or when oil spikes (freight).",
    "FTA duty paths may require specific rules of origin paperwork — broker quote should state RoO.",
  ],
  nzImportChecklist: [
    "MPI / Food Act importer registration if selling food in NZ.",
    "Declare composition accurately for Wooden articles (ISPM) or plant-based packaging.",
    "Electrical goods: RCM / electrical safety alignment before listing.",
  ],
  methodologyBlurb:
    "Scores weight margin space, compliance and biosecurity load, sourcing realism, coarse demand proxies, and positioning clarity. Outputs are ordinal screening ranks inside this catalogue, never revenue forecasts.",
};

const byCategory: Partial<Record<ProductCandidate["category"], Partial<ProductAnalysisOverlay>>> = {
  "Food and pantry": {
    freightSensitivity: "medium",
    rulesOfOriginComplexity: "high",
    typicalLeadTimeDays: { low: 35, high: 70 },
    dataGaps: [
      "Food Notice and ACVM status must be verified per ingredient and label copy.",
      "Shelf life vs sea freight transit — cold chain or vacuum barrier assumptions.",
    ],
    verificationPriorities: [
      "NZ MPI food importer steps and label compliance (English, allergen, origin).",
      "India FSSAI export health cert path for the specific product class.",
      "Third-party nutritional and micro testing if health claims are implied.",
    ],
    keyRisks: [
      "Ingredient or supplier swap can void prior classification and notices.",
      "Pantry category is price-tight; freight dominates on light cartons.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "bench_synced",
      indiaCosts: "modelled_assumption",
    },
    scenarioStressHints: [
      "Stress GST cash flow if you delay GST registration — import GST recovery matters on low-margin SKUs.",
    ],
    nzImportChecklist: [
      "Registered Food Importer under Food Act 2014 where required.",
      "Allergen declaration and bilingual label review.",
    ],
  },
  "Coir, jute and garden": {
    freightSensitivity: "high",
    rulesOfOriginComplexity: "medium",
    typicalLeadTimeDays: { low: 40, high: 75 },
    dataGaps: [
      "Volume (CBM) drives sea LCL cost — volumetric assumptions are coarse.",
      "MPI phytosanitary path for untreated fibre or garden products.",
    ],
    verificationPriorities: [
      "Chargeable weight quote from forwarder with pallet size.",
      "Moisture and treatment certificates if any plant material.",
    ],
    keyRisks: [
      "Seasonal monsoon delays on Indian east/west coast routings.",
      "Retail SKU proliferation in homeware chains on coir mats.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "bench_synced",
      indiaCosts: "modelled_assumption",
    },
    scenarioStressHints: [
      "Add +20% freight row is usually the realistic swing for bulky coir without FCL.",
    ],
    nzImportChecklist: [
      "Wooden stakes in garden kits — ISPM 15 documentation.",
    ],
  },
  "Textiles and slow home": {
    freightSensitivity: "medium",
    rulesOfOriginComplexity: "high",
    typicalLeadTimeDays: { low: 32, high: 60 },
    dataGaps: [
      "Rules of origin for FTA concession often need yarn-forward or regional fabric proof.",
      "Lab testing for AZO dyes / REACH-style claims if marketing \"clean\" textiles.",
    ],
    verificationPriorities: [
      "Garment or fabric composition label vs HS heading alignment.",
      "Anti-dumping history check on the chapter (varies by fabric).",
    ],
    keyRisks: [
      "Return rates on apparel/home textile if handfeel differs from photos.",
      "Exchange-rate swing on high piece counts with low unit value.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "bench_synced",
      indiaCosts: "modelled_assumption",
    },
    nzImportChecklist: [
      "Care labelling and fibre content for sale in NZ.",
    ],
  },
  "Homeware and gifting": {
    freightSensitivity: "medium",
    rulesOfOriginComplexity: "medium",
    typicalLeadTimeDays: { low: 30, high: 55 },
    dataGaps: [
      "Metal alloy composition affects HS and treatment of sharp edges for children’s goods.",
    ],
    verificationPriorities: [
      "Drop-test or sharp-edge check for giftable metal/tableware if positioned to families.",
      "Coating composition (food contact) for serveware.",
    ],
    keyRisks: [
      "Brass/copper lookalikes — verify material to avoid misleading marketing.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "bench_synced",
      indiaCosts: "modelled_assumption",
    },
    nzImportChecklist: [],
  },
  "Cultural gifting": {
    freightSensitivity: "low",
    rulesOfOriginComplexity: "low",
    typicalLeadTimeDays: { low: 25, high: 50 },
    dataGaps: [
      "Festival demand spikes require inventory timing modelled separately from static scores.",
    ],
    verificationPriorities: [
      "Align order-by dates with festival calendar using diaspora channels.",
    ],
    keyRisks: [
      "Seasonal sell-through risk if freight slips past Diwali / Eid peaks.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "modelled_assumption",
      indiaCosts: "modelled_assumption",
    },
    nzImportChecklist: [
      "Children’s festival kits — small parts and choke hazards under product safety expectations.",
    ],
  },
  "Pet and accessories": {
    freightSensitivity: "medium",
    rulesOfOriginComplexity: "medium",
    typicalLeadTimeDays: { low: 28, high: 52 },
    dataGaps: [
      "MPI border clearance for pet treats vs pet accessories differs sharply — confirm lane.",
    ],
    verificationPriorities: [
      "If ingestible — parallel Food Act / pet food rules; if accessory only — product safety and sharp edges.",
    ],
    keyRisks: [
      "Highly competitive on Trade Me and specialist chains; CAC assumptions often too low.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "bench_synced",
      indiaCosts: "modelled_assumption",
    },
    nzImportChecklist: [],
  },
  "Include but warn": {
    freightSensitivity: "low",
    rulesOfOriginComplexity: "high",
    typicalLeadTimeDays: { low: 35, high: 65 },
    dataGaps: [
      "This category is intentionally high-friction; viability depends on regulator sign-off, not spreadsheet margin.",
    ],
    verificationPriorities: [
      "Dedicated legal/cosmetic or electrical compliance path before samples.",
    ],
    keyRisks: [
      "Expert check and broker sign-off may dominate timeline and budget.",
    ],
    evidenceNotes: {
      hsCodes: "modelled_assumption",
      dutyRates: "modelled_assumption",
      nzPricing: "modelled_assumption",
      indiaCosts: "modelled_assumption",
    },
    scenarioStressHints: [
      "Do not scale marketing until written regulator or certification pathway is confirmed.",
    ],
    nzImportChecklist: [
      "Cosmetics: CPMP / labeling; Electrical: RCM pathway.",
    ],
  },
};

const byFamily: Partial<
  Record<`${ProductCandidate["category"]}::${ProductCandidate["family"]}`, Partial<ProductAnalysisOverlay>>
> = {
  "Include but warn::Electrical goods": {
    rulesOfOriginComplexity: "medium",
    verificationPriorities: [
      "RCM and AS/NZS alignment; charger plugs and voltage labelling.",
      "Battery chemistry and air-freight DG rules if applicable.",
    ],
    keyRisks: [
      "Marketplace delisting if electrical compliance docs cannot be produced.",
    ],
    nzImportChecklist: [
      "Declare lithium cells for courier vs sea; MSDS pack.",
    ],
  },
  "Include but warn::Cosmetics": {
    rulesOfOriginComplexity: "high",
    verificationPriorities: [
      "NZ EPA cosmetic grouping and ingredient schedules.",
      "GMP or COA documentation from Indian manufacturer.",
    ],
  },
  "Include but warn::Regulated wellness": {
    rulesOfOriginComplexity: "high",
    verificationPriorities: [
      "Meds / supplements boundary — Medsafe classification before import.",
    ],
  },
};

function deepMerge(
  base: ProductAnalysisOverlay,
  patch: Partial<ProductAnalysisOverlay>,
): ProductAnalysisOverlay {
  return {
    ...base,
    ...patch,
    typicalLeadTimeDays: patch.typicalLeadTimeDays ?? base.typicalLeadTimeDays,
    evidenceNotes: patch.evidenceNotes
      ? { ...base.evidenceNotes, ...patch.evidenceNotes }
      : base.evidenceNotes,
    dataGaps: patch.dataGaps ? [...base.dataGaps, ...patch.dataGaps] : base.dataGaps,
    verificationPriorities: patch.verificationPriorities
      ? [...base.verificationPriorities, ...patch.verificationPriorities]
      : base.verificationPriorities,
    serpQueryTemplates: patch.serpQueryTemplates
      ? [...base.serpQueryTemplates, ...patch.serpQueryTemplates]
      : base.serpQueryTemplates,
    keyRisks: patch.keyRisks ? [...base.keyRisks, ...patch.keyRisks] : base.keyRisks,
    scenarioStressHints: patch.scenarioStressHints
      ? [...base.scenarioStressHints, ...patch.scenarioStressHints]
      : base.scenarioStressHints,
    nzImportChecklist: patch.nzImportChecklist
      ? [...base.nzImportChecklist, ...patch.nzImportChecklist]
      : base.nzImportChecklist,
  };
}

export function getAnalysisOverlayForProduct(
  product: Pick<ProductCandidate, "id" | "name" | "category" | "family">,
): ProductAnalysisOverlay {
  let merged = { ...defaultOverlay };
  const cat = byCategory[product.category];
  if (cat) {
    merged = deepMerge(merged, cat);
  }
  const famKey = `${product.category}::${product.family}` as keyof typeof byFamily;
  const fam = byFamily[famKey];
  if (fam) {
    merged = deepMerge(merged, fam);
  }

  const serp = merged.serpQueryTemplates.map((template) =>
    template.replaceAll("{productName}", product.name).replaceAll("{category}", product.category),
  );

  return { ...merged, serpQueryTemplates: uniqueStrings(serp) };
}

function uniqueStrings(items: string[]) {
  return Array.from(new Set(items));
}

/** Short copy for dashboard “robustness” strip — not product-specific. */
export const analysisToolAnchors = {
  nzTradeData:
    "https://www.stats.govt.nz/indicators/overseas-merchandise-trade-total-imports-exports-and-balance",
  nzCustomsTariff: "https://www.customs.govt.nz/global/documents/tariff-book/",
  indiaDgft: "https://www.dgft.gov.in/",
  indiaTradePortal: "https://indiantradeportal.in/",
} as const;

export const analysisMethodologyBlurb = defaultOverlay.methodologyBlurb;
