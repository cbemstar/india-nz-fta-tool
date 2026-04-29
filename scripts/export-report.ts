import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import {
  apiIntegrations,
  calculatorModels,
  competitorDiscoveryTools,
  launchStages,
  skillRecommendations,
} from "@/data/business-expansion";
import {
  brandPlays,
  complianceGates,
  contentClusters,
  marketBenchmarks,
  supplyClusters,
  sustainabilityProofFields,
} from "@/data/deep-research";
import {
  diasporaProfile,
  exporterDirectories,
  festivalCalendar,
  freightMatrix,
  fxBaseline,
  totalNzImportsFromIndiaNzdMillions2025,
  tradeFlows,
} from "@/data/market-context";
import {
  calculateCashConversionCycle,
  calculateFreightAllocation,
  calculateFxSensitivity,
  calculateLaunchBudget,
  calculateMoqBreakEven,
  calculatePaybackPeriod,
  calculateReorderPoint,
  calculateUnitEconomics,
  evaluateGstThreshold,
  NZ_GST_REGISTRATION_THRESHOLD_NZD,
} from "@/lib/business-calculators";
import { getProducts, getSources } from "@/lib/db";
import { calculateLandedCost, formatCurrency, formatPercent } from "@/lib/costing";

const products = getProducts();
const sources = getSources();
const topProducts = products.slice(0, 15);
const generatedAt = new Date().toISOString();
const outputPath = "docs/reports/import-opportunity-report.md";

function tableCell(value: string | number) {
  return String(value).replaceAll("|", "\\|").replaceAll(/\s+/g, " ").trim();
}

const lines = [
  "# India-NZ Import Opportunity Report",
  "",
  `Generated: ${generatedAt}`,
  "",
  "## Caveat",
  "",
  "The NZ-India FTA is modelled as signed but not in force until MFAT/NZ Customs confirm implementation. Current applied duty and future FTA preference assumptions are shown separately.",
  "",
  "Data freshness: this report was generated from static seed research and any manually refreshed local data. Generating the report does not refresh official tariffs, live competitor prices, supplier quotes, freight quotes, or compliance status.",
  "",
  "Economics caveat: sample landed costs use illustrative assumptions shown in code. Treat them as screening scenarios until replaced by product-specific broker, freight, supplier, and competitor evidence.",
  "",
  "## Top Opportunities",
  "",
  "| Rank | Product | Decision | Risk | Score | Illustrative Landed Unit | Illustrative Margin Ex GST | Moat |",
  "|---:|---|---|---|---:|---:|---:|---|",
];

for (const [index, product] of topProducts.entries()) {
  const result = calculateLandedCost({
    unitCostNzd: product.estimatedUnitCostNzd,
    quantity: 120,
    freightNzd: product.riskLevel === "high" ? 420 : 260,
    insuranceNzd: 35,
    brokerFeeNzd: 160,
    localDeliveryNzd: 80,
    otherCostsNzd: 60,
    dutyRate: product.currentDutyRate,
    sellPriceNzd: product.estimatedSellPriceNzd,
    mode: "air",
    collectLowValueGst: false,
    collectLowValueDuty: false,
    sellPriceIncludesGst: true,
    importGstRecoverable: true,
  });

  lines.push(
    `| ${index + 1} | ${tableCell(product.name)} | ${tableCell(product.decision)} | ${tableCell(product.riskLevel)} | ${product.overallScore.toFixed(
      1,
    )} | ${formatCurrency(result.landedUnitNzd)} | ${formatPercent(result.grossMarginPct)} | ${
      tableCell(product.moatAngle)
    } |`,
  );
}

lines.push(
  "",
  "## Deep Research Layers",
  "",
  `- Compliance gates tracked: ${complianceGates.length}`,
  `- India sourcing clusters tracked: ${supplyClusters.length}`,
  `- NZ market benchmark categories tracked: ${marketBenchmarks.length}`,
  `- Brand plays tracked: ${brandPlays.length}`,
  `- Sustainability proof fields tracked: ${sustainabilityProofFields.length}`,
  "",
  "## Compliance Gates",
  "",
);

for (const gate of complianceGates) {
  lines.push(
    `- **${gate.category}** (${gate.regulator}): ${gate.viabilityEffect} Refresh: ${gate.refreshCadence.replaceAll(
      "_",
      " ",
    )}.`,
  );
}

lines.push("", "## NZ Market Benchmarks", "");

for (const benchmark of marketBenchmarks) {
  lines.push(
    `- **${benchmark.category}**: entry ${formatCurrency(
      benchmark.lowPriceNzd,
    )}, core ${formatCurrency(benchmark.corePriceNzd)}, premium ${formatCurrency(
      benchmark.premiumPriceNzd,
    )}. ${benchmark.repricingRule}`,
  );
}

lines.push("", "## Content Strategy Clusters", "");

for (const cluster of contentClusters) {
  lines.push(`- **${cluster.title}**: ${cluster.topics.join("; ")}.`);
}

lines.push(
  "",
  "## Business Viability Models",
  "",
  "The tool now treats each SKU as a potential business, not just an import row. The highest-value calculator stack is:",
  "",
);

for (const calculator of calculatorModels) {
  lines.push(
    `- **${calculator.name}** (${calculator.status}, ${calculator.founderValue.replaceAll(
      "_",
      " ",
    )}): ${calculator.decision} Formula: ${calculator.coreFormula}`,
  );
}

lines.push("", "## Sample Unit Economics For Top Opportunities", "");
lines.push(
  "| Product | Landed Unit | Contribution Margin | CM % | Max CAC | Break-even ROAS | Launch Cash | Fixed-Cost Break-Even |",
);
lines.push("|---|---:|---:|---:|---:|---:|---:|---:|");

for (const product of topProducts.slice(0, 8)) {
  const result = calculateLandedCost({
    unitCostNzd: product.estimatedUnitCostNzd,
    quantity: 120,
    freightNzd: product.riskLevel === "high" ? 420 : 260,
    insuranceNzd: 35,
    brokerFeeNzd: 160,
    localDeliveryNzd: 80,
    otherCostsNzd: 60,
    dutyRate: product.currentDutyRate,
    sellPriceNzd: product.estimatedSellPriceNzd,
    mode: "air",
    collectLowValueGst: false,
    collectLowValueDuty: false,
    sellPriceIncludesGst: true,
    importGstRecoverable: true,
  });
  const unitEconomics = calculateUnitEconomics({
    sellPriceNzd: product.estimatedSellPriceNzd,
    sellPriceIncludesGst: true,
    landedUnitCostNzd: result.landedUnitNzd,
    marketplaceFeeRate: 0.03,
    paymentFeeRate: 0.029,
    paymentFixedFeeNzd: 0.3,
    packagingCostNzd: 1.2,
    fulfilmentCostNzd: 3.5,
    outboundShippingCostNzd: 6,
    returnRate: 0.08,
    returnCostNzd: 8,
  });
  const launchBudget = calculateLaunchBudget({
    initialUnits: 120,
    landedUnitCostNzd: result.landedUnitNzd,
    sampleCostNzd: 250,
    testingCostNzd: 300,
    setupCostNzd: 400,
    creativeCostNzd: 500,
    initialAdsNzd: 700,
    toolsAndOpsNzd: 150,
    bufferRate: 0.15,
  });
  const breakEven = calculateMoqBreakEven(
    120,
    product.estimatedSellPriceNzd,
    unitEconomics.contributionMarginNzd,
    2300,
  );

  lines.push(
    `| ${tableCell(product.name)} | ${formatCurrency(result.landedUnitNzd)} | ${formatCurrency(
      unitEconomics.contributionMarginNzd,
    )} | ${formatPercent(unitEconomics.contributionMarginRate)} | ${formatCurrency(
      unitEconomics.maxCacNzd,
    )} | ${
      Number.isFinite(unitEconomics.breakEvenRoas)
        ? `${unitEconomics.breakEvenRoas.toFixed(1)}x`
        : "No break-even"
    } | ${formatCurrency(launchBudget.totalLaunchCashNzd)} | ${
      Number.isFinite(breakEven.breakEvenUnits) ? breakEven.breakEvenUnits : "No break-even"
    } |`,
  );
}

lines.push(
  "",
  "## NZ Imports From India - Trade Flow Anchors",
  "",
  `Total CY2025 imports anchor: NZ$${totalNzImportsFromIndiaNzdMillions2025}m (UN Comtrade, USD/NZD ~0.58). Refresh annually from Stats NZ "Imports HS10 by country" CSV.`,
  "",
  "| HS2 | Category | NZ$ millions 2025 | Direction | Example products |",
  "|---|---|---:|---|---|",
);

for (const flow of tradeFlows) {
  lines.push(
    `| ${flow.hs2} | ${tableCell(flow.category)} | ${flow.importValueNzdMillions2025} | ${flow.yearOnYearDirection} | ${tableCell(flow.exampleProducts)} |`,
  );
}

lines.push(
  "",
  "## NZ Indian-Diaspora Sizing (Census 2023)",
  "",
  `Total Indian ethnic group: ${diasporaProfile.totalIndianEthnicity.toLocaleString("en-NZ")} people, +${diasporaProfile.growthSince2018Pct}% vs 2018, median age ${diasporaProfile.medianAge}. Top languages: ${diasporaProfile.topLanguages.map((entry) => `${entry.language} (${entry.sharePct}%)`).join(", ")}.`,
  "",
  "| Region | Indian population 2023 | Region share % | Growth since 2018 | Marketing note |",
  "|---|---:|---:|---:|---|",
);

for (const region of diasporaProfile.regions) {
  lines.push(
    `| ${tableCell(region.region)} | ${region.indianPopulation2023.toLocaleString("en-NZ")} | ${region.shareOfRegionPct.toFixed(1)} | ${
      region.growthSince2018Pct === null ? "n/a" : `${region.growthSince2018Pct.toFixed(1)}%`
    } | ${tableCell(region.marketingNote)} |`,
  );
}

lines.push(
  "",
  "## India to NZ Freight Matrix",
  "",
  "| Mode | Unit | Low NZD | Median NZD | High NZD | Min NZD | Transit days | Best for |",
  "|---|---|---:|---:|---:|---:|---|---|",
);

for (const band of freightMatrix) {
  lines.push(
    `| ${tableCell(band.modeLabel)} | ${tableCell(band.unit)} | ${formatCurrency(band.lowNzd)} | ${formatCurrency(band.medianNzd)} | ${formatCurrency(band.highNzd)} | ${
      band.minimumChargeNzd ? formatCurrency(band.minimumChargeNzd) : "-"
    } | ${band.transitDaysLow}-${band.transitDaysHigh} | ${tableCell(band.bestFor)} |`,
  );
}

lines.push(
  "",
  "## INR/NZD Baseline And API",
  "",
  `Baseline spot ${fxBaseline.spotInrPerNzd.toFixed(2)} INR/NZD as of ${fxBaseline.asOf}. 12-month range ${fxBaseline.twelveMonthLowInrPerNzd.toFixed(2)}-${fxBaseline.twelveMonthHighInrPerNzd.toFixed(2)}. Free live API: [${fxBaseline.freeApi.name}](${fxBaseline.freeApi.url}). Fallback: [${fxBaseline.fallbackApi.name}](${fxBaseline.fallbackApi.url}). The /api/fx route fetches live spot via Frankfurter v2 with the baseline as fallback so the UI never fabricates a rate.`,
  "",
  "## Festival Calendar (next 4 events from each festival)",
  "",
  "| Festival | 2026 | 2027 | 2028 | Lead time weeks | Categories |",
  "|---|---|---|---|---:|---|",
);

for (const festival of festivalCalendar) {
  lines.push(
    `| ${tableCell(festival.name)} | ${festival.dates2026.join(", ")} | ${festival.dates2027.join(
      ", ",
    )} | ${festival.dates2028.join(", ")} | ${festival.recommendedLeadTimeWeeks} | ${festival.productCategories.slice(0, 4).join(", ")} |`,
  );
}

lines.push(
  "",
  "## Indian Exporter Directories",
  "",
  "| Cluster | Council | URL | Access | Notes |",
  "|---|---|---|---|---|",
);

for (const directory of exporterDirectories) {
  lines.push(
    `| ${tableCell(directory.cluster)} | ${tableCell(directory.councilName)} | ${directory.url} | ${directory.accessModel.replaceAll(
      "_",
      " ",
    )} | ${tableCell(directory.notes)} |`,
  );
}

lines.push(
  "",
  "## Worked Calculator Examples",
  "",
);

const exampleCcc = calculateCashConversionCycle({
  daysInventoryOnHand: 45,
  leadTimeDays: 40,
  daysReceivable: 3,
  daysPayable: 0,
});
lines.push(
  `- **Cash conversion cycle (45-day inventory, 40-day lead time, 3-day receivables, 0-day payable):** ${exampleCcc.cashConversionDays} days. ${exampleCcc.message}`,
);

const exampleReorder = calculateReorderPoint({
  averageDailyUnits: 6,
  demandStdDev: 2,
  leadTimeDays: 40,
  leadTimeStdDev: 5,
  serviceLevelZ: 1.65,
  currentStockUnits: 250,
});
lines.push(
  `- **Reorder point (6 units/day avg, 40-day lead time, 95% service):** ROP ${exampleReorder.reorderPointUnits} units (safety ${exampleReorder.safetyStockUnits}); current stock 250 covers ${exampleReorder.daysUntilStockout} days.`,
);

const exampleFx = calculateFxSensitivity({
  baseCostInr: 120_000,
  spotInrPerNzd: fxBaseline.spotInrPerNzd,
  bestCaseInrPerNzd: fxBaseline.spotInrPerNzd * (1 + fxBaseline.stressBandPct / 100),
  worstCaseInrPerNzd: fxBaseline.spotInrPerNzd * (1 - fxBaseline.stressBandPct / 100),
});
lines.push(
  `- **FX sensitivity (INR 120,000 order, ±${fxBaseline.stressBandPct}%):** base ${formatCurrency(exampleFx.baseCostNzd)}, best ${formatCurrency(exampleFx.bestCaseCostNzd)} (${formatPercent(exampleFx.bestCaseDeltaPct)}), worst ${formatCurrency(exampleFx.worstCaseCostNzd)} (${formatPercent(exampleFx.worstCaseDeltaPct)}).`,
);

const examplePayback = calculatePaybackPeriod({
  launchCashNzd: 6000,
  contributionMarginNzd: 12,
  unitsPerMonth: 80,
  monthlyOperatingCostsNzd: 220,
});
lines.push(
  `- **Launch payback (NZ$6,000 cash, NZ$12 CM, 80 units/mo, NZ$220 ops):** ${examplePayback.paybackAchievable ? `${examplePayback.paybackMonths.toFixed(1)} months` : "Not achievable at planned volume."}`,
);

const exampleFreight = calculateFreightAllocation({
  totalShipmentCostNzd: 1_800,
  units: 200,
  unitWeightKg: 0.6,
  unitVolumeM3: 0.005,
  mode: "sea_lcl",
});
lines.push(
  `- **Sea LCL freight allocation (1.0 CBM, 200 units):** chargeable ${exampleFreight.chargeableWeightPerUnitKg.toFixed(2)} kg/unit, freight ${formatCurrency(exampleFreight.freightPerUnitNzd)}/unit.`,
);

const exampleGst = evaluateGstThreshold({
  trailingTwelveMonthSalesNzd: 55_000,
  forecastNextTwelveMonthSalesNzd: 58_000,
  isAlreadyRegistered: false,
});
lines.push(
  `- **GST threshold check (NZ$55k trailing, NZ$58k forecast):** required ${exampleGst.isRequired ? "yes" : "no"}, voluntary recommended ${exampleGst.isVoluntaryRecommended ? "yes" : "no"}, threshold ${formatCurrency(NZ_GST_REGISTRATION_THRESHOLD_NZD)}, cushion ${formatCurrency(exampleGst.cushionNzd)}.`,
);

lines.push("", "## API And Refresh Roadmap", "");

for (const api of apiIntegrations) {
  lines.push(
    `- **${api.name}** (${api.accessModel.replaceAll("_", " ")}): ${api.useCase} ${api.implementationNote}`,
  );
}

lines.push("", "## Competitor Discovery Tools", "");

for (const tool of competitorDiscoveryTools) {
  lines.push(
    `- **${tool.name}**: ${tool.bestFor} Access: ${tool.accessModel.replaceAll(
      "_",
      " ",
    )}. Caveat: ${tool.caveat}`,
  );
}

lines.push("", "## Establishment Stage Gates", "");

for (const stage of launchStages) {
  lines.push(`- **${stage.stage}**: ${stage.goal} Gate: ${stage.gate.join("; ")}.`);
}

lines.push("", "## Optional Skills To Install Later", "");

for (const skill of skillRecommendations) {
  lines.push(`- **${skill.name}**: ${skill.whyUseful} Install: \`${skill.install}\``);
}

lines.push(
  "",
  "## Refresh Checklist",
  "",
  "- Verify MFAT entry-into-force status and tariff annex implementation.",
  "- Re-check NZ Customs Working Tariff/BorderWise for shortlisted HS codes.",
  "- Re-check MPI PIER/IHS for food, plant, wood, animal-origin, and natural-fibre products.",
  "- Refresh supplier quotes, MOQ, certificates, freight, insurance, broker, and local delivery assumptions.",
  "- Re-check NZ competitor pricing and paid-search/SEO demand for active candidates.",
  "",
  "## Official Sources",
  "",
);

for (const source of sources) {
  lines.push(`- [${source.title}](${source.url}) — ${source.claim}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${lines.join("\n")}\n`);
console.log(`Exported ${outputPath}`);
