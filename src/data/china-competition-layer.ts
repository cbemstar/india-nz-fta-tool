/**
 * Structured India vs China competitive lens per SKU — merged at DB read time.
 * Screening-level only (not forecasting market share).
 */

import type {
  ProductCandidate,
  ProductChinaPerspective,
  ResilienceVsChinaStrength,
  StructuralPressureFromChina,
} from "@/lib/types";

function lens(
  chinaStructuralPressure: StructuralPressureFromChina,
  resilienceVsChina: ResilienceVsChinaStrength,
  fields: Omit<ProductChinaPerspective, "chinaStructuralPressure" | "resilienceVsChina">,
): ProductChinaPerspective {
  return { chinaStructuralPressure, resilienceVsChina, ...fields };
}

const byId: Record<string, ProductChinaPerspective> = {
  "coir-doormat": lens("medium", "moderate", {
    chinaAngle: "Finished mats and synthetic-backed lookalikes are widely sourced; price can undercut natural coir.",
    indiaDifferentiator: "Kerala/Tamil Nadu coir clusters and natural-latex stories are still credible at retail.",
    nzSupplyGap: "No domestic coir crop; NZ retailers already import similar — win on design, MPI-clean fibre proof, and local branding.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI path confirmed for the exact backing and cleanliness", "Custom NZ designs or size runs", "B2B garden channel"],
  }),
  "printed-coir-mat": lens("medium", "moderate", {
    chinaAngle: "Printed door mats are a commodity; China supplies many price points.",
    indiaDifferentiator: "India coir origin plus NZ-specific artwork and suburb housewarming gifting.",
    nzSupplyGap: "No scalable local coir production.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Keep sustainability claims truthful (fibre vs PVC backing)", "Short-run printing for SMEs and gifts"],
  }),
  "coir-weed-mat": lens("medium", "moderate", {
    chinaAngle: "Plastic landscape fabric and cheap meshes dominate gardener price lists.",
    indiaDifferentiator: "Plastic-free coir mulch story aligned to native regeneration content.",
    nzSupplyGap: "No coir manufacturing base.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI biosafety sign-off before scale", "B2B landscape proof rows"],
  }),
  "coir-erosion-log": lens("medium", "moderate", {
    chinaAngle: "Erosion BMP products are competed globally including lower-cost meshes.",
    indiaDifferentiator: "Coir biodegradability thesis for councils and restoration projects.",
    nzSupplyGap: "No comparable domestic coir BMP supply chain.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Documentation for council specs", "Freight-heavy — consolidate FCL or regional depot"],
  }),

  "jute-shopping-bag": lens("medium", "strong", {
    chinaAngle: "Jute-look PP and stitched jute are common low-cost imports.",
    indiaDifferentiator: "Indian jute GI/bag-making clusters (East India) remain the default credible origin.",
    nzSupplyGap: "No local jute crop; reusables are a plastics policy narrative fit.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Verified jute ply and dyes", "Retailer-run custom prints aligned to plastics phase-outs"],
  }),
  "jute-storage-basket": lens("medium", "moderate", {
    chinaAngle: "Woven baskets and seagrass lookalikes from China saturate homeware tiers.",
    indiaDifferentiator: "Jute + cotton weave blends with artisan batch stories.",
    nzSupplyGap: "No domestic artisan jute weaving at importer scale.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Quality consistency across batches", "Show fibre composition clearly"],
  }),
  "jute-table-runner": lens("medium", "strong", {
    chinaAngle: "Table linens are aggressively priced from multiple origins.",
    indiaDifferentiator: "Hand-finishing and block-print adjunct positioning from Indian textile corridors.",
    nzSupplyGap: "NZ does not produce jute home textiles domestically.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Pair with coordinating block-print SKUs", "Hospitality and gift timing"],
  }),

  "copper-bottle": lens("high", "weak", {
    chinaAngle: "Metal drinkware OEM is dominated by Guangdong-tier factories with tight costs.",
    indiaDifferentiator: "Ayurveda-adjacent cultural framing while avoiding therapeutic claims.",
    nzSupplyGap: "No copper bottle manufacturing; category is already crowded on marketplaces.",
    canWinDespiteChinaShelf: false,
    winConditions: ["If pursuing: lab-backed material compliance, zero health claims, premium gift packaging"],
  }),
  "copper-tumbler-set": lens("high", "weak", {
    chinaAngle: "Same as copper bottles — China supplies most metal gift sets.",
    indiaDifferentiator: "Hand-hammer finish and Indian craft presentation only if material proof is solid.",
    nzSupplyGap: "No local craft metal giftware base.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Conservative marketing", "Bundle with non-therapeutic story"],
  }),

  "stainless-lunchbox": lens("high", "weak", {
    chinaAngle: "Stainless housewares are a core China export class with deep NZ shelf presence.",
    indiaDifferentiator: "Tiffin cultural fit and masala-dabba bundle education.",
    nzSupplyGap: "NZ does not make comparable low-cost stainless at retail scale.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Only pursue as culturally bundled kits with spice refills/recipes—not as generic steel"],
  }),
  "masala-dabba": lens("high", "moderate", {
    chinaAngle: "Stainless tins and generics are ubiquitous.",
    indiaDifferentiator: "Masala dabba ritual + refill spices from India lifts it out of commodity steel.",
    nzSupplyGap: "No artisan masala dabba manufacture locally.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI-safe spice payloads if bundled", "Content-led bundle (recipes, QR)"],
  }),
  "brass-diya": lens("medium", "strong", {
    chinaAngle: "Brass-tone decor imports exist; festive SKUs spike from many origins.",
    indiaDifferentiator: "Diwali-specific assortments with credible brass craft lines and gifting narrative.",
    nzSupplyGap: "NZ lacks small-scale festive brass gifting supply.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Seasonal inventory discipline", "Corporate bundles for Auckland diaspora corridors"],
  }),

  "khadi-tote": lens("medium", "strong", {
    chinaAngle: "Cheap cotton tote blanks are ubiquitous.",
    indiaDifferentiator: "Khadi mark / hand-spun legitimacy and KVIC-aligned storytelling when certified.",
    nzSupplyGap: "No khadi cloth economy in NZ.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Certificate chain intact", "Small drops and NZ artist collaborations"],
  }),
  "blockprint-napkins": lens("low", "strong", {
    chinaAngle: "Screen-print kitchen linens undercut artisan pricing.",
    indiaDifferentiator: "Rajasthan wood-block authenticity and tactile variation batch-to-batch.",
    nzSupplyGap: "No analogous block-print craft base.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Care/content that teaches block vs screen print", "Tablescape bundles"],
  }),
  "cotton-cushion-cover": lens("medium", "moderate", {
    chinaAngle: "Home textile covers are price-competitive from China and Bangladesh.",
    indiaDifferentiator: "Handloom or block-print identity with limited palette drops.",
    nzSupplyGap: "NZ made cushion covers exist but not at India’s craft mix—still competitive online.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Design-led exclusives", "Avoid pure white-label"],
  }),
  "yoga-mat-bag": lens("medium", "moderate", {
    chinaAngle: "Yoga accessories are heavily China-sourced for studios worldwide.",
    indiaDifferentiator: "Natural-fibre, India yoga cultural fit and studio co-branding.",
    nzSupplyGap: "Local sewing exists but not price-competitive for basic bags.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Studio partnerships", "Prove fabric and labour story"],
  }),

  "chai-kit": lens("medium", "strong", {
    chinaAngle: "Not the main rival—competition is Indian grocers and existing importers.",
    indiaDifferentiator: "Regional tea + masala traceability and education-led packaging.",
    nzSupplyGap: "NZ does not grow masala tea inputs at scale.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI food-importer path", "English labels and allergen discipline"],
  }),
  "single-origin-cardamom": lens("medium", "strong", {
    chinaAngle: "Spices are not China’s strength versus India; rivalry is other origins and retailers.",
    indiaDifferentiator: "Western Ghats provenance and transparent grading.",
    nzSupplyGap: "No cardamom crop—only repack here.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Consistent lots and testing", "MPI alignment per product class"],
  }),
  "turmeric-powder": lens("medium", "moderate", {
    chinaAngle: "Bulk turmeric competes globally; authenticity claims get scrutinised.",
    indiaDifferentiator: "High-curcumin cultivar story with lab COA and transparent milling.",
    nzSupplyGap: "No commercial turmeric growing for this use case.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Heavy metal and curcumin testing", "Avoid vague ‘Ayurvedic’ claims"],
  }),
  "dal-sampler": lens("medium", "moderate", {
    chinaAngle: "Pulses are globally traded; China is not the flavour narrative competitor.",
    indiaDifferentiator: "Regional landrace dals and recipe kit positioning.",
    nzSupplyGap: "NZ grows limited pulses for this niche.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI registration and allergen clarity", "Clear cooking education"],
  }),
  "spice-blend-trio": lens("medium", "strong", {
    chinaAngle: "Low on China rivalry; crowded vs other South Asian brands.",
    indiaDifferentiator: "Regional blend authenticity and transparent ingredient decks.",
    nzSupplyGap: "No NZ-made equivalent masala breadth.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Food notices", "Kitchen education content"],
  }),

  "diwali-hamper": lens("low", "strong", {
    chinaAngle: "Decor components can be generic imports; hamper is competed by AU couriers too.",
    indiaDifferentiator: "Curated festive ritual bundles with Kiwi delivery SLA and diaspora calendars.",
    nzSupplyGap: "No NZ factory for this cultural assortment.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Non-food or MPI-clear SKUs inside", "Corporate ordering workflow"],
  }),
  "rakhi-kit": lens("medium", "strong", {
    chinaAngle: "Rakhis ship globally from generic factories.",
    indiaDifferentiator: "Family-moment gifting with India-forward kits and courier speed promises.",
    nzSupplyGap: "No Rakhi cottage industry domestically.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Cut-off dates for diaspora corridors", "Curated unboxing—not dollar-store mix"],
  }),
  "incense-holder-set": lens("medium", "moderate", {
    chinaAngle: "Incense commodities are Shenzhen-adjacent in volume.",
    indiaDifferentiator: "Brassholder craft positioning and curated low-smoke formulations if formulations are conservative.",
    nzSupplyGap: "NZ artisans don’t compete on price.",
    canWinDespiteChinaShelf: true,
    winConditions: ["EPA/Medsafe adjacency avoided", "Clearly non-therapeutic gifting"],
  }),

  "cotton-pet-bandana": lens("high", "weak", {
    chinaAngle: "Pet accessories are almost entirely offshore mass SKUs.",
    indiaDifferentiator: "Block-print or festival palettes for Instagram pets—tiny differentiation window.",
    nzSupplyGap: "Local indie sewists exist.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Only themed limited drops—not generic bandanas"],
  }),
  "jute-dog-leash": lens("medium", "moderate", {
    chinaAngle: "Nylon and mixed webbing dominate NZ shelves cheaply.",
    indiaDifferentiator: "Jute/cotton hybrids with tactile story—not safety engineering leadership.",
    nzSupplyGap: "No leash manufacturing scale.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Hardware strength testing", "Niche eco pet boutiques"],
  }),
  "cotton-pet-bed-cover": lens("medium", "moderate", {
    chinaAngle: "Pet bedding price pressure is relentless.",
    indiaDifferentiator: "Handloom or kantha-lite aesthetics for premium pet gifting.",
    nzSupplyGap: "Some NZ sewed covers—overlap risk.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Wash-and-fit proof", "High-end boutiques only"],
  }),

  "ayurvedic-herbal-capsules": lens("high", "weak", {
    chinaAngle: "Not the blocker—NZ regulation is.",
    indiaDifferentiator: "India has supply; Medsafe/therapeutics boundary makes casual retail import brittle.",
    nzSupplyGap: "NZ doesn’t manufacture these categories for open retail casually.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Treat as defer—expert gate before sampling"],
  }),
  "herbal-face-oil": lens("high", "weak", {
    chinaAngle: "Cosmetics OEM is global—including China—for similar price.",
    indiaDifferentiator: "Ayurvedic ingredient stories only work with EPA cosmetic positioning.",
    nzSupplyGap: "Local naturals compete—different segment.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Formula/regulatory certainty first"],
  }),
  "led-diya-string": lens("high", "weak", {
    chinaAngle: "LED holiday lighting is overwhelmingly China-supplied.",
    indiaDifferentiator: "Diwali SKU windows only; seldom enough to beat Shenzhen economics.",
    nzSupplyGap: "No domestic LED strand manufacturing.",
    canWinDespiteChinaShelf: false,
    winConditions: ["If pursued: Electrical Safety Worksafe evidence—not festival alone"],
  }),
  "wooden-block-printing-kit": lens("medium", "strong", {
    chinaAngle: "Craft kits abound; differentiation is instructional and wood compliance.",
    indiaDifferentiator: "Jaipur block tradition + education packaging for schools and gifting.",
    nzSupplyGap: "No Rajasthan block-print supply chain domestically.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI timber rules nailed", "Workshop/education bundles"],
  }),
  "organic-cotton-baby-blanket": lens("medium", "moderate", {
    chinaAngle: "Baby textiles dominated by scalable Asian suppliers.",
    indiaDifferentiator: "GOTS/organic certs with Indian weaving cooperatives narratives.",
    nzSupplyGap: "NZ knitted baby brands exist—overlap.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Cert chain", "Premium channels only"],
  }),

  "mango-pickle": lens("medium", "strong", {
    chinaAngle: "Pickles are not China’s India-compete frame—MPI and local South Asian retail are.",
    indiaDifferentiator: "Regional recipes and transparent oil/salt specs.",
    nzSupplyGap: "No domestic mango pickle industry.",
    canWinDespiteChinaShelf: true,
    winConditions: ["MPI food importer", "Shelf stability vs freight"],
  }),
  "moringa-powder": lens("medium", "moderate", {
    chinaAngle: "Botanical powders are globally sourced—including China.",
    indiaDifferentiator: "South Indian grove traceability—but superfood claims are hazardous.",
    nzSupplyGap: "No local moringa powder industry.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Lab testing cadence", "No disease claims"],
  }),

  "wool-cotton-dhurrie": lens("medium", "moderate", {
    chinaAngle: "Flatweave rugs shipped cheaply.",
    indiaDifferentiator: "Panipat-style cotton/wool flats with design exclusivity.",
    nzSupplyGap: "NZ rugs are mostly imported anyhow—differentiated by design.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Design IP or exclusive palette", "Volumetric freight discipline"],
  }),
  "terracotta-planter": lens("high", "weak", {
    chinaAngle: "Ceramic/terracotta garden pots are Shenzhen/Yi Xing-tier volume.",
    indiaDifferentiator: "Artisan imperfections only persuasive at boutique tier.",
    nzSupplyGap: "Local ceramics exist niche—overlap.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Hand-thrown scarcity plays only"],
  }),

  "recycled-sari-gift-wrap": lens("low", "strong", {
    chinaAngle: "Polyester gift wrap substitutes are cheap—not the same SKU.",
    indiaDifferentiator: "One-off sari textile reuse authenticity cannot be Shenzhen-faked credibly.",
    nzSupplyGap: "NZ has neither sari production nor this reuse stream.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Visual identity batches", "Circular fashion storytelling with proof"],
  }),
  "cotton-produce-bags": lens("high", "moderate", {
    chinaAngle: "Mesh cotton produce bags have become a generic China SKU set.",
    indiaDifferentiator: "Plastic-free kit bundling plus Indian textile trim only if differentiated sets.",
    nzSupplyGap: "Local sewn bags exist sporadically—but not at India cost curves.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Bundle SKUs retailers recognise", "Custom branding for FMCG trials"],
  }),
  "steel-camping-plate": lens("high", "moderate", {
    chinaAngle: "Camping cookware is dominated by Guangdong-tier stainless stamping.",
    indiaDifferentiator: "Only wins as part of Kiwi outdoors + reusable lunch ritual bundle—not price.",
    nzSupplyGap: "No stamping plants for this mass tier.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Bundle with cookbook/cleaning rituals", "Position above AliExpress tier quality"],
  }),
  "banana-fibre-notebook": lens("low", "strong", {
    chinaAngle: "Stationery generics are Shenzhen-adjacent; agri-waste craft paper less so.",
    indiaDifferentiator: "South Indian banana-fibre handmade paper narratives for ESG corporate gifting.",
    nzSupplyGap: "No plantation-waste stationery industry.",
    canWinDespiteChinaShelf: true,
    winConditions: ["CAPEXIL-style supplier proof points", "CO2 story with conservative claims"],
  }),
  "neem-wood-comb": lens("medium", "moderate", {
    chinaAngle: "Cheap wood and plastic combs flood marketplaces.",
    indiaDifferentiator: "Neem wood provenance narrative for plastic-free aisles—not medical claims.",
    nzSupplyGap: "No Indian neem comb clusters locally.",
    canWinDespiteChinaShelf: true,
    winConditions: ["Wood species proof", "Packaging differentiation"],
  }),
  "bamboo-toothbrush": lens("high", "weak", {
    chinaAngle: "China leads bamboo toothbrush molding at scale globally.",
    indiaDifferentiator: "Hard to out-volume; only niche ethical packaging differentiation.",
    nzSupplyGap: "NZ brands mostly import blanks.",
    canWinDespiteChinaShelf: false,
    winConditions: ["Avoid unless differentiated compostability/bristle sourcing story—not margin"],
  }),
};

const chinaLensDefault = lens("medium", "moderate", {
  chinaAngle: "China can supply analogous consumer goods competitively into NZ.",
  indiaDifferentiator: "Force the wedge to credible Indian craft, rituals, ecology, foods, or compliance paths.",
  nzSupplyGap: "NZ seldom duplicates these origin clusters at importer price points.",
  canWinDespiteChinaShelf: false,
  winConditions: ["Add explicit proof and positioning before reordering assumptions"],
});

export function getChinaPerspectiveForProduct(product: Pick<ProductCandidate, "id">): ProductChinaPerspective {
  return byId[product.id] ?? chinaLensDefault;
}