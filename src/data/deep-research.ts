import type { SourceReference } from "@/lib/types";

export interface ComplianceGate {
  id: string;
  category: string;
  appliesTo: string[];
  regulator: string;
  officialUrls: string[];
  trigger: string;
  requiredEvidence: string[];
  refreshCadence: "every_shipment" | "monthly" | "quarterly" | "per_model_or_formula";
  viabilityEffect: string;
}

export interface SupplyCluster {
  id: string;
  category: string;
  regions: string[];
  exportCouncil: string;
  supplierSignals: string[];
  hsFamilies: string[];
  sourcingRisks: string[];
}

export interface MarketBenchmark {
  id: string;
  category: string;
  appliesTo: string[];
  lowPriceNzd: number;
  corePriceNzd: number;
  premiumPriceNzd: number;
  channelFit: string[];
  repricingRule: string;
  marginImplication: string;
  sourceUrls: string[];
}

export interface BrandPlay {
  id: string;
  title: string;
  appliesTo: string[];
  jobToBeDone: string;
  psychology: string[];
  contentIdeas: string[];
  packagingIdea: string;
  proofNeeded: string[];
}

export const deepResearchSources: SourceReference[] = [
  {
    id: "nz-customs-start-importing",
    title: "NZ Customs start importing",
    url: "https://www.customs.govt.nz/business/import/start-importing",
    sourceType: "official_nz",
    claim:
      "Commercial imports require Customs clearance, correct entry information, and checks for restricted or prohibited goods.",
    lastVerified: "2026-04-29",
  },
  {
    id: "mpi-food-import",
    title: "MPI importing food and beverages",
    url: "https://www.mpi.govt.nz/import/importing-food-and-beverages",
    sourceType: "official_nz",
    claim:
      "MPI sets minimum regulatory requirements for food entering New Zealand.",
    lastVerified: "2026-04-29",
  },
  {
    id: "mpi-food-registration",
    title: "MPI registering as a food importer",
    url: "https://www.mpi.govt.nz/import/importing-food-and-beverages/registering-as-a-food-importer",
    sourceType: "official_nz",
    claim:
      "Food for sale in New Zealand must be imported by a registered food importer or registered agent.",
    lastVerified: "2026-04-29",
  },
  {
    id: "mpi-ihs-search",
    title: "MPI import health standards",
    url: "https://www.mpi.govt.nz/import/importing-into-nz-how-it-works/import-health-standards",
    sourceType: "official_nz",
    claim:
      "MPI import health standards define commodity-specific biosecurity requirements.",
    lastVerified: "2026-04-29",
  },
  {
    id: "mpi-wood-products",
    title: "MPI importing wood products",
    url: "https://www.mpi.govt.nz/import/forest-products/wood-products",
    sourceType: "official_nz",
    claim:
      "Wood product importers are responsible for meeting IHS requirements, treatments, disease/pest reporting, and record keeping.",
    lastVerified: "2026-04-29",
  },
  {
    id: "nz-epa-cosmetics",
    title: "NZ EPA cosmetic rule changes",
    url: "https://www.epa.govt.nz/news-and-alerts/latest-news/cosmetic-products-rule-changes-started-from-1-january-2026/",
    sourceType: "official_nz",
    claim:
      "Updated cosmetic product rules started from 1 January 2026, with transition deadlines for non-compliant products.",
    lastVerified: "2026-04-29",
  },
  {
    id: "medsafe-categorisation",
    title: "Medsafe product categorisation",
    url: "https://www.medsafe.govt.nz/regulatory/categorisation-of-products.asp",
    sourceType: "official_nz",
    claim:
      "Product claims and presentation can determine whether goods are therapeutic products rather than ordinary consumer goods.",
    lastVerified: "2026-04-29",
  },
  {
    id: "worksafe-electrical-sdoc",
    title: "WorkSafe supplier declaration of conformity",
    url: "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/high-and-medium-risk-products/medium-risk-product-list/supplier-declaration-of-conformity/",
    sourceType: "official_nz",
    claim:
      "Declared medium-risk electrical articles require supplier declarations and test evidence before sale.",
    lastVerified: "2026-04-29",
  },
  {
    id: "comcom-environmental-claims",
    title: "Commerce Commission environmental claims",
    url: "https://www.comcom.govt.nz/business/dealing-with-typical-situations/environmental-claims/",
    sourceType: "official_nz",
    claim:
      "Environmental claims must be truthful, accurate, specific, substantiated, and not misleading in overall impression.",
    lastVerified: "2026-04-29",
  },
  {
    id: "coir-board",
    title: "Coir Board of India",
    url: "http://coirboard.gov.in/",
    sourceType: "official_india",
    claim:
      "Indian government body for coir industry development, exporter support, schemes, and sector information.",
    lastVerified: "2026-04-29",
  },
  {
    id: "jpdepc",
    title: "Jute Products Development and Export Promotion Council",
    url: "https://jpdepc.org/",
    sourceType: "official_india",
    claim:
      "Jute export council covering jute and diversified jute products; useful for RCMC and supplier screening.",
    lastVerified: "2026-04-29",
  },
  {
    id: "spices-board-hs",
    title: "Spices Board ITC-HS trade classification",
    url: "https://www.indianspices.com/marketing/trade/trade-classification-itc-hs-code.html",
    sourceType: "official_india",
    claim:
      "Spices Board provides ITC-HS trade classification references for Indian spice exports.",
    lastVerified: "2026-04-29",
  },
  {
    id: "hepc",
    title: "Handloom Export Promotion Council",
    url: "https://www.hepcindia.com/",
    sourceType: "official_india",
    claim:
      "Indian export council for handloom products and exporter membership signals.",
    lastVerified: "2026-04-29",
  },
  {
    id: "capexil-paper",
    title: "CAPEXIL paper and paper products",
    url: "https://capexil.org/paper-and-paper-products/",
    sourceType: "official_india",
    claim:
      "CAPEXIL covers paper and paper-product exporters relevant to sustainable stationery.",
    lastVerified: "2026-04-29",
  },
];

export const complianceGates: ComplianceGate[] = [
  {
    id: "food-importer",
    category: "Food and pantry",
    appliesTo: ["Food and pantry", "Dry pantry"],
    regulator: "MPI / NZ Food Safety",
    officialUrls: [
      "https://www.mpi.govt.nz/import/importing-food-and-beverages",
      "https://www.mpi.govt.nz/import/importing-food-and-beverages/registering-as-a-food-importer",
    ],
    trigger:
      "Any food, beverage, ingredient, spice, tea, pulse, snack, supplement, or pantry product intended for sale.",
    requiredEvidence: [
      "MPI food importer registration or registered importer partner",
      "Ingredient and allergen specification",
      "Commercial packaging and batch traceability",
      "Food Standards Code label review",
      "PIER/IHS check for plant, seed, nut, or grain components",
    ],
    refreshCadence: "every_shipment",
    viabilityEffect:
      "Score packaged ground spices/chai higher than whole seeds, pulses, loose blends, or animal/dairy/honey-containing foods until MPI pathway is confirmed.",
  },
  {
    id: "plant-fibre-wood",
    category: "Plant, fibre, wood and craft",
    appliesTo: ["Coir, jute and garden", "Craft and DIY", "Wood personal care", "Garden decor"],
    regulator: "MPI Biosecurity",
    officialUrls: [
      "https://www.mpi.govt.nz/import/importing-into-nz-how-it-works/import-health-standards",
      "https://www.mpi.govt.nz/import/forest-products/wood-products",
    ],
    trigger:
      "Coir, jute, bamboo, cane, rattan, wood, bark, seed pods, dried plants, soil-contact goods, craft kits, or growing media.",
    requiredEvidence: [
      "Correct MPI IHS by material",
      "Phytosanitary or treatment certificate where required",
      "Clean, dry, pest-free and soil-free supplier declaration",
      "Container/packing declaration and ISPM 15 wood packaging evidence",
    ],
    refreshCadence: "every_shipment",
    viabilityEffect:
      "Upgrade clean finished textile articles; downgrade raw coir/jute, untreated bamboo, seed-paper, bark-on wood, and mixed natural craft kits.",
  },
  {
    id: "cosmetic-therapeutic",
    category: "Cosmetics and wellness claims",
    appliesTo: ["Cosmetics", "Regulated wellness", "Personal care"],
    regulator: "EPA / Medsafe",
    officialUrls: [
      "https://www.epa.govt.nz/news-and-alerts/latest-news/cosmetic-products-rule-changes-started-from-1-january-2026/",
      "https://www.medsafe.govt.nz/regulatory/categorisation-of-products.asp",
    ],
    trigger:
      "Skincare, toiletries, essential oils, herbal remedies, supplements, or any claim implying treatment, healing, relief, cure, immunity, pain, eczema, infection, fertility, or disease benefit.",
    requiredEvidence: [
      "Full formula/INCI list",
      "Ingredient check against cosmetic group standard",
      "Claims review before label, product page, ads, and influencer scripts",
      "Medsafe categorisation if claims are ambiguous",
    ],
    refreshCadence: "per_model_or_formula",
    viabilityEffect:
      "Reject therapeutic-claim products in v1. Only consider simple cosmetic products with formula transparency and conservative appearance/cleansing claims.",
  },
  {
    id: "electrical",
    category: "Electrical goods",
    appliesTo: ["Electrical goods"],
    regulator: "WorkSafe Energy Safety",
    officialUrls: [
      "https://www.worksafe.govt.nz/topic-and-industry/electricity/appliances-and-fittings/high-and-medium-risk-products/medium-risk-product-list/supplier-declaration-of-conformity/",
    ],
    trigger:
      "Plug-in lighting, decorative lighting outfits, luminaires, chargers, adapters, battery products with accessible cells, or rechargeable goods.",
    requiredEvidence: [
      "Supplier Declaration of Conformity",
      "AS/NZS test report and model traceability",
      "NZ voltage/plug/power-supply evidence",
      "Button battery safety check where relevant",
    ],
    refreshCadence: "per_model_or_formula",
    viabilityEffect:
      "Downgrade plug-in lights without NZ-specific test evidence. Battery-only decor may be explored if button-cell access is controlled.",
  },
  {
    id: "sustainability-claims",
    category: "Sustainability claims",
    appliesTo: ["all"],
    regulator: "Commerce Commission",
    officialUrls: [
      "https://www.comcom.govt.nz/business/dealing-with-typical-situations/environmental-claims/",
    ],
    trigger:
      "Any claim such as eco, sustainable, ethical, fair, biodegradable, recycled, plastic-free, handmade, organic, low-waste, compostable, or carbon-conscious.",
    requiredEvidence: [
      "Specific claim text",
      "Evidence URL or supplier certificate",
      "Plain-language limitation note",
      "What-we-do-not-claim field",
      "Last reviewed date",
    ],
    refreshCadence: "quarterly",
    viabilityEffect:
      "Products with evidence-backed material, packaging, craft, or certification claims get a moat boost. Vague green claims should score down.",
  },
];

export const supplyClusters: SupplyCluster[] = [
  {
    id: "coir-kerala-tamil-nadu",
    category: "Coir",
    regions: ["Kerala", "Tamil Nadu", "Pollachi", "Alleppey"],
    exportCouncil: "Coir Board of India",
    supplierSignals: ["Coir Board membership", "export history", "treatment documentation", "moisture and cleanliness specs"],
    hsFamilies: ["5305", "5607", "5702", "5705", "1404"],
    sourcingRisks: ["raw coir/growing media biosecurity", "bulky freight", "commodity price pressure"],
  },
  {
    id: "jute-west-bengal",
    category: "Jute",
    regions: ["West Bengal", "Kolkata", "Assam", "Odisha", "Bihar"],
    exportCouncil: "JPDEPC",
    supplierSignals: ["JPDEPC RCMC", "IEC", "GST", "custom printing capability", "MOQ flexibility"],
    hsFamilies: ["5303", "5310", "5607", "5702", "5705", "6305"],
    sourcingRisks: ["generic tote competition", "claim substantiation for biodegradable/plastic-free", "quality consistency"],
  },
  {
    id: "handicraft-metal",
    category: "Handicrafts and metal homeware",
    regions: ["Moradabad", "Jaipur", "Jodhpur", "Saharanpur", "Varanasi"],
    exportCouncil: "EPCH",
    supplierSignals: ["EPCH membership", "IHGF participation", "material test reports", "food-contact declarations"],
    hsFamilies: ["7323", "7326", "7418", "7419", "8306", "6913"],
    sourcingRisks: ["food-contact metals", "coatings/paint", "therapeutic claims on copper", "fragility"],
  },
  {
    id: "handloom-khadi",
    category: "Khadi and handloom textiles",
    regions: ["Karur", "Panipat", "Kannur", "Varanasi", "Jaipur"],
    exportCouncil: "HEPC / KVIC",
    supplierSignals: ["HEPC RCMC", "Handloom Mark", "India Handloom Brand", "Khadi Mark when claiming khadi"],
    hsFamilies: ["5208", "5209", "5702", "6214", "6302", "6304", "6307"],
    sourcingRisks: ["unverified khadi claims", "colourfastness", "style/inventory risk"],
  },
  {
    id: "spices-tea",
    category: "Spices and tea",
    regions: ["Kerala", "Karnataka", "Tamil Nadu", "Assam", "Darjeeling", "Nilgiri"],
    exportCouncil: "Spices Board / Tea Board",
    supplierSignals: ["CRES registration", "Tea Board registration", "lab test reports", "batch traceability", "origin documents"],
    hsFamilies: ["0902", "0904", "0906", "0907", "0908", "0909", "0910", "2103"],
    sourcingRisks: ["food importer duties", "pest risk in whole spices", "contaminants/residues", "labelling"],
  },
  {
    id: "sustainable-stationery",
    category: "Sustainable stationery",
    regions: ["Jaipur", "Delhi NCR", "Maharashtra", "Tamil Nadu"],
    exportCouncil: "CAPEXIL / EPCH",
    supplierSignals: ["CAPEXIL membership", "recycled content evidence", "FSC or paper certification", "handmade process evidence"],
    hsFamilies: ["4802", "4817", "4820", "4823"],
    sourcingRisks: ["seed paper biosecurity", "greenwashing claims", "commodity notebook price ceiling"],
  },
];

export const marketBenchmarks: MarketBenchmark[] = [
  {
    id: "coir-mats",
    category: "Coir doormats",
    appliesTo: ["Coir"],
    lowPriceNzd: 12,
    corePriceNzd: 39,
    premiumPriceNzd: 69,
    channelFit: ["home improvement", "gift/home boutiques", "Trade Me", "DTC"],
    repricingRule:
      "Plain coir mats should usually stay under NZ$39 unless oversized, rubber-backed, or distinctively printed.",
    marginImplication:
      "Bulky freight and strong mass-retail anchors mean margin depends on design premium or preorder economics.",
    sourceUrls: ["https://www.mitre10.co.nz/shop/mat-effects-plain-coir-mat-w-500mm-l-850mm-natural/p/446339"],
  },
  {
    id: "spice-chai-kits",
    category: "Spice and chai kits",
    appliesTo: ["Dry pantry"],
    lowPriceNzd: 25,
    corePriceNzd: 45,
    premiumPriceNzd: 89,
    channelFit: ["gifting", "DTC", "cooking classes", "subscription boxes"],
    repricingRule:
      "Generic small kits above NZ$45 need premium inclusions such as tins, recipe cards, origin proof, or festival packaging.",
    marginImplication:
      "Compact, giftable, and content-led; strong margin potential if compliance is handled.",
    sourceUrls: ["https://www.fnp.com/new-zealand/gifts/diwali-lp"],
  },
  {
    id: "festival-decor",
    category: "Small cultural decor",
    appliesTo: ["Decor"],
    lowPriceNzd: 12,
    corePriceNzd: 24,
    premiumPriceNzd: 45,
    channelFit: ["seasonal DTC", "Indian grocery/kitchenware", "gift/home boutiques"],
    repricingRule:
      "Small brass or ceramic decor needs to stay close to impulse-gift pricing unless bundled or premium-finished.",
    marginImplication:
      "Lightweight decor can work as an add-on SKU, but should not be benchmarked against premium hampers.",
    sourceUrls: ["https://beautifulgifts.co.nz/collections/diwali"],
  },
  {
    id: "festival-gifting",
    category: "Diwali and Rakhi gifting",
    appliesTo: ["Seasonal gifting"],
    lowPriceNzd: 25,
    corePriceNzd: 89,
    premiumPriceNzd: 199,
    channelFit: ["seasonal DTC", "corporate gifting", "community groups", "WhatsApp referrals"],
    repricingRule:
      "Use a ladder: NZ$25-39 entry, NZ$45-89 core, NZ$119-199 premium/corporate.",
    marginImplication:
      "High margin and high seasonality. Use preorders and limited drops to control inventory.",
    sourceUrls: ["https://beautifulgifts.co.nz/collections/diwali"],
  },
  {
    id: "steel-homeware",
    category: "Stainless and copper homeware",
    appliesTo: ["Metal homeware", "Outdoor homeware"],
    lowPriceNzd: 29,
    corePriceNzd: 59,
    premiumPriceNzd: 105,
    channelFit: ["eco stores", "Indian grocery/kitchenware", "school lunch retailers", "gift bundles"],
    repricingRule:
      "Plain stainless masala dabbas above NZ$59 need premium material, size, or bundled spices to justify the price.",
    marginImplication:
      "Good freight/value density and low biosecurity risk, but food-contact proof matters.",
    sourceUrls: ["https://www.mealsinsteel.nz/", "https://www.kitchenwarehouse.nz/collections/spice-masala-boxes"],
  },
  {
    id: "pet-textiles",
    category: "Pet textile accessories",
    appliesTo: ["Pet textile"],
    lowPriceNzd: 6,
    corePriceNzd: 18,
    premiumPriceNzd: 35,
    channelFit: ["pet boutiques", "groomers", "DTC", "seasonal gifting"],
    repricingRule:
      "Basic bandanas above NZ$15 struggle; Indian block-print or festival bandanas can justify NZ$18-29.",
    marginImplication:
      "Lightweight and visual, but commodity floors are low. Design differentiation is mandatory.",
    sourceUrls: ["https://zappythings.co.nz/collections/bandana"],
  },
  {
    id: "sustainable-stationery-wrap",
    category: "Sustainable notebooks and gift wrap",
    appliesTo: ["Sustainable stationery", "Upcycled textiles"],
    lowPriceNzd: 9,
    corePriceNzd: 18,
    premiumPriceNzd: 55,
    channelFit: ["corporate gifting", "stationery", "gift stores", "festival bundles"],
    repricingRule:
      "Basic A5 notebooks above NZ$12-15 need handmade, recycled-content, or bundle justification.",
    marginImplication:
      "Best as an add-on, bundle component, or corporate proof-backed gift.",
    sourceUrls: ["https://ecowarehouse.nz/recycled-spiral-notebook-a5-my-mojo", "https://www.madepaperco.com/collections/wrapping-paper"],
  },
];

export const brandPlays: BrandPlay[] = [
  {
    id: "traceable-gift-edit",
    title: "The Traceable Gift Edit",
    appliesTo: ["Cultural gifting", "Textiles and slow home", "Homeware and gifting"],
    jobToBeDone: "Give something meaningful, beautiful, and explainable without researching every supplier yourself.",
    psychology: ["Authority through proof", "social proof", "gift regret reduction"],
    contentIdeas: [
      "Sustainable Indian gifts in NZ under $50, $100, $200",
      "What makes a gift traceable?",
      "Corporate Diwali gifting checklist for NZ teams",
    ],
    packagingIdea: "Gift, origin card, care card, recycled wrap, and plain-language proof note.",
    proofNeeded: ["origin region", "supplier relationship", "material claim evidence", "packaging materials"],
  },
  {
    id: "limited-artisan-drops",
    title: "Limited Artisan Drops",
    appliesTo: ["Khadi and handloom textiles", "Cultural gifting", "Handicrafts and metal homeware"],
    jobToBeDone: "Make a home feel personal and not mass-produced.",
    psychology: ["real scarcity", "IKEA effect through styling", "mimetic desire"],
    contentIdeas: [
      "How to style Indian textiles in a NZ rental",
      "Block print vs screen print",
      "Why handmade variation is a feature",
    ],
    packagingIdea: "Small-batch drops by craft cluster with waitlist and next-shipment date.",
    proofNeeded: ["craft cluster", "maker type", "handmade process", "variation expected"],
  },
  {
    id: "host-the-moment",
    title: "Host The Moment",
    appliesTo: ["Food and pantry", "Cultural gifting", "Homeware and gifting"],
    jobToBeDone: "Host a culturally rich moment at home without hunting across many stores.",
    psychology: ["activation energy reduction", "commitment and consistency", "peak-end rule"],
    contentIdeas: [
      "Diwali hosting checklist NZ",
      "Chai afternoon kit",
      "Dal night shopping list and recipe guide",
    ],
    packagingIdea: "Good-better-best bundles: starter ritual, hosting box, premium/corporate box.",
    proofNeeded: ["ingredient specs", "allergen review", "origin source", "care/use instructions"],
  },
  {
    id: "proof-before-promise",
    title: "Proof Before Promise",
    appliesTo: ["all"],
    jobToBeDone: "Buy sustainable goods without feeling greenwashed.",
    psychology: ["pratfall effect", "authority", "risk reversal"],
    contentIdeas: [
      "What we can prove about this product",
      "What we do not claim",
      "How we check sustainable supplier claims",
    ],
    packagingIdea: "Product page proof box with claim, evidence, limitation, and review date.",
    proofNeeded: ["claim text", "claim evidence URL", "claim reviewed by", "what we do not claim"],
  },
];

export const sustainabilityProofFields = [
  "origin_region",
  "craft_cluster",
  "maker_type",
  "supplier_relationship_length",
  "material_primary",
  "recycled_or_upcycled_content",
  "certifications",
  "claim_text",
  "claim_evidence_url",
  "claim_last_reviewed",
  "sustainability_claim_risk",
  "packaging_materials",
  "recyclable_in_nz",
  "care_instructions",
  "repairability",
  "expected_lifespan",
  "end_of_life_guidance",
  "what_we_do_not_claim",
];

export const contentClusters = [
  {
    title: "Craft and provenance",
    topics: ["What is kantha?", "Block print vs screen print", "How to style Indian textiles in NZ homes"],
  },
  {
    title: "Ethical buying guides",
    topics: ["How to spot greenwashing in homewares", "What fair trade actually proves", "Questions to ask before buying sustainable gifts"],
  },
  {
    title: "Indian rituals for NZ life",
    topics: ["Chai rituals", "Diwali hosting checklist NZ", "Meditation corner setup", "Housewarming gifting guide"],
  },
  {
    title: "Proof library",
    topics: ["Materials", "Certifications", "Supplier verification", "Packaging", "Care and repair", "End of life"],
  },
];

export function getComplianceForProduct(category: string, family: string) {
  return complianceGates.filter(
    (gate) =>
      gate.appliesTo.includes("all") ||
      gate.appliesTo.includes(category) ||
      gate.appliesTo.includes(family),
  );
}

export function getMarketBenchmarkForProduct(category: string, family: string) {
  return marketBenchmarks.find(
    (benchmark) => benchmark.appliesTo.includes(category) || benchmark.appliesTo.includes(family),
  );
}

export function getBrandPlaysForProduct(category: string, family: string) {
  return brandPlays.filter(
    (play) => play.appliesTo.includes("all") || play.appliesTo.includes(category) || play.appliesTo.includes(family),
  );
}
