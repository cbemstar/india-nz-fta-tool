export interface UnitEconomicsInput {
  sellPriceNzd: number;
  sellPriceIncludesGst?: boolean;
  landedUnitCostNzd: number;
  paymentFeeRate: number;
  paymentFixedFeeNzd: number;
  marketplaceFeeRate: number;
  packagingCostNzd: number;
  fulfilmentCostNzd: number;
  outboundShippingCostNzd: number;
  returnRate: number;
  returnCostNzd: number;
}

export interface UnitEconomicsResult {
  netRevenueNzd: number;
  variableCostNzd: number;
  contributionMarginNzd: number;
  contributionMarginRate: number;
  maxCacNzd: number;
  breakEvenRoas: number;
  returnReserveNzd: number;
}

export interface LaunchBudgetInput {
  initialUnits: number;
  landedUnitCostNzd: number;
  sampleCostNzd: number;
  testingCostNzd: number;
  setupCostNzd: number;
  creativeCostNzd: number;
  initialAdsNzd: number;
  toolsAndOpsNzd: number;
  bufferRate: number;
}

export interface LaunchBudgetResult {
  inventoryCashNzd: number;
  preBufferCashNzd: number;
  bufferNzd: number;
  totalLaunchCashNzd: number;
}

export interface MoqBreakEvenResult {
  breakEvenUnits: number;
  breakEvenSellThroughRate: number;
  revenueAtBreakEvenNzd: number;
}

export interface CashConversionCycleInput {
  /** Average days inventory stays on hand before sale (DIO). */
  daysInventoryOnHand: number;
  /** Lead-time days from PO to inventory available for sale (production + freight + clearance). */
  leadTimeDays: number;
  /** Days from sale to cash settlement (DSO; ecommerce typically 1-7 with payment processors). */
  daysReceivable: number;
  /** Days credit terms with the Indian supplier (DPO; small importers often 0 with TT advance). */
  daysPayable: number;
}

export interface CashConversionCycleResult {
  cashConversionDays: number;
  totalCashTiedDays: number;
  isCashStarved: boolean;
  message: string;
}

export interface ReorderPointInput {
  averageDailyUnits: number;
  /** Standard deviation of daily demand. Use 0 if you only have averages. */
  demandStdDev?: number;
  leadTimeDays: number;
  /** Standard deviation of lead time in days. Use 0 if your supplier is reliable. */
  leadTimeStdDev?: number;
  /** Service level z-score. Defaults to 1.65 (95%). Common values: 1.28 (90%), 1.65 (95%), 2.05 (98%), 2.33 (99%). */
  serviceLevelZ?: number;
  currentStockUnits: number;
}

export interface ReorderPointResult {
  reorderPointUnits: number;
  safetyStockUnits: number;
  daysUntilReorder: number;
  daysUntilStockout: number;
  shouldReorderNow: boolean;
}

export interface FxSensitivityInput {
  baseCostInr: number;
  spotInrPerNzd: number;
  bestCaseInrPerNzd: number;
  worstCaseInrPerNzd: number;
}

export interface FxSensitivityResult {
  baseCostNzd: number;
  bestCaseCostNzd: number;
  worstCaseCostNzd: number;
  worstCaseDeltaNzd: number;
  worstCaseDeltaPct: number;
  bestCaseDeltaNzd: number;
  bestCaseDeltaPct: number;
}

export interface PaybackPeriodInput {
  launchCashNzd: number;
  contributionMarginNzd: number;
  unitsPerMonth: number;
  monthlyOperatingCostsNzd: number;
}

export interface PaybackPeriodResult {
  monthlyContributionNzd: number;
  netMonthlyCashNzd: number;
  paybackMonths: number;
  paybackAchievable: boolean;
}

export type FreightAllocationMode = "air" | "sea_lcl" | "courier" | "sea_fcl";

export interface FreightAllocationInput {
  totalShipmentCostNzd: number;
  units: number;
  unitWeightKg: number;
  unitVolumeM3: number;
  mode: FreightAllocationMode;
}

export interface FreightAllocationResult {
  chargeableWeightPerUnitKg: number;
  chargeableWeightTotalKg: number;
  freightPerUnitNzd: number;
  freightShareOfShipmentPct: number;
}

export interface GstThresholdInput {
  /** Rolling 12-month NZ taxable supplies (sales) excluding GST. */
  trailingTwelveMonthSalesNzd: number;
  /** Forecast for the next 12 months excluding GST. */
  forecastNextTwelveMonthSalesNzd: number;
  isAlreadyRegistered: boolean;
}

export interface GstThresholdResult {
  thresholdNzd: number;
  isRequired: boolean;
  isVoluntaryRecommended: boolean;
  cushionNzd: number;
  message: string;
}

/** NZ IRD GST registration threshold: GST Act 1985 s51. */
export const NZ_GST_REGISTRATION_THRESHOLD_NZD = 60_000;
/** Volumetric divisor: air uses 167 kg per CBM; sea LCL bills the larger of weight or 1,000 kg per CBM. */
export const AIR_VOLUMETRIC_KG_PER_CBM = 167;
export const SEA_LCL_VOLUMETRIC_KG_PER_CBM = 1000;
export const COURIER_VOLUMETRIC_KG_PER_CBM = 200;

export function calculateUnitEconomics(input: UnitEconomicsInput): UnitEconomicsResult {
  const grossSellPrice = input.sellPriceNzd;
  const netRevenue = input.sellPriceIncludesGst === false ? grossSellPrice : grossSellPrice / 1.15;
  const marketplaceFee = grossSellPrice * input.marketplaceFeeRate;
  const paymentFee = grossSellPrice * input.paymentFeeRate + input.paymentFixedFeeNzd;
  const returnReserve = input.returnRate * input.returnCostNzd;
  const variableCost =
    input.landedUnitCostNzd +
    marketplaceFee +
    paymentFee +
    input.packagingCostNzd +
    input.fulfilmentCostNzd +
    input.outboundShippingCostNzd +
    returnReserve;
  const contributionMargin = netRevenue - variableCost;
  const contributionMarginRate = netRevenue > 0 ? contributionMargin / netRevenue : 0;

  return {
    netRevenueNzd: netRevenue - marketplaceFee - paymentFee,
    variableCostNzd: variableCost,
    contributionMarginNzd: contributionMargin,
    contributionMarginRate,
    maxCacNzd: Math.max(0, contributionMargin),
    breakEvenRoas: contributionMargin > 0 ? netRevenue / contributionMargin : Number.POSITIVE_INFINITY,
    returnReserveNzd: returnReserve,
  };
}

export function calculateLaunchBudget(input: LaunchBudgetInput): LaunchBudgetResult {
  const inventoryCash = input.initialUnits * input.landedUnitCostNzd;
  const preBufferCash =
    inventoryCash +
    input.sampleCostNzd +
    input.testingCostNzd +
    input.setupCostNzd +
    input.creativeCostNzd +
    input.initialAdsNzd +
    input.toolsAndOpsNzd;
  const buffer = preBufferCash * input.bufferRate;

  return {
    inventoryCashNzd: inventoryCash,
    preBufferCashNzd: preBufferCash,
    bufferNzd: buffer,
    totalLaunchCashNzd: preBufferCash + buffer,
  };
}

export function calculateMoqBreakEven(
  moqUnits: number,
  sellPriceNzd: number,
  contributionMarginNzd: number,
  fixedLaunchCostsNzd: number,
): MoqBreakEvenResult {
  if (moqUnits <= 0 || contributionMarginNzd <= 0) {
    return {
      breakEvenUnits: Number.POSITIVE_INFINITY,
      breakEvenSellThroughRate: Number.POSITIVE_INFINITY,
      revenueAtBreakEvenNzd: Number.POSITIVE_INFINITY,
    };
  }

  const breakEvenUnits = Math.ceil(fixedLaunchCostsNzd / contributionMarginNzd);

  return {
    breakEvenUnits,
    breakEvenSellThroughRate: breakEvenUnits / moqUnits,
    revenueAtBreakEvenNzd: breakEvenUnits * sellPriceNzd,
  };
}

/**
 * Cash conversion cycle for a small importer.
 *
 *   CCC = Days Inventory Outstanding + Days Sales Outstanding - Days Payable Outstanding
 *
 * For India to NZ small importers the dominant term is usually lead time + DIO because
 * Indian suppliers typically require 30-50% TT advance and the balance before B/L
 * release, which makes DPO close to 0 unless letter of credit terms are negotiated.
 */
export function calculateCashConversionCycle(
  input: CashConversionCycleInput,
): CashConversionCycleResult {
  const totalCashTiedDays =
    input.leadTimeDays + input.daysInventoryOnHand + input.daysReceivable;
  const cashConversionDays = totalCashTiedDays - input.daysPayable;
  const isCashStarved = cashConversionDays > 90;

  return {
    cashConversionDays,
    totalCashTiedDays,
    isCashStarved,
    message: isCashStarved
      ? "Cash is tied up over 90 days. Negotiate supplier credit, faster sea lanes, or pre-orders before scaling."
      : cashConversionDays > 60
        ? "Watch cash. Reorder inventory before this batch is fully sold to avoid out-of-stock gaps."
        : "Cash conversion is healthy enough to reorder once sell-through hits 60%.",
  };
}

/**
 * Reorder point with optional safety stock based on demand and lead-time variability.
 *
 *   ROP = avgDailyDemand * leadTimeDays + safetyStock
 *   safetyStock = z * sqrt(leadTime * sigmaDemand^2 + (avgDemand^2) * sigmaLeadTime^2)
 *
 * Sources: APICS / King 2011 safety stock formula.
 */
export function calculateReorderPoint(input: ReorderPointInput): ReorderPointResult {
  if (input.averageDailyUnits < 0 || input.leadTimeDays < 0) {
    throw new RangeError("averageDailyUnits and leadTimeDays must be non-negative.");
  }

  const z = input.serviceLevelZ ?? 1.65;
  const demandStdDev = input.demandStdDev ?? 0;
  const leadTimeStdDev = input.leadTimeStdDev ?? 0;
  const baseDemand = input.averageDailyUnits * input.leadTimeDays;
  const variance =
    input.leadTimeDays * demandStdDev ** 2 +
    input.averageDailyUnits ** 2 * leadTimeStdDev ** 2;
  const safetyStock = z * Math.sqrt(Math.max(0, variance));
  const reorderPointUnits = Math.ceil(baseDemand + safetyStock);
  const daysOfStock =
    input.averageDailyUnits > 0 ? input.currentStockUnits / input.averageDailyUnits : Number.POSITIVE_INFINITY;
  const daysUntilReorder = Math.max(0, daysOfStock - input.leadTimeDays);

  return {
    reorderPointUnits,
    safetyStockUnits: Math.ceil(safetyStock),
    daysUntilReorder: Number.isFinite(daysUntilReorder) ? Math.floor(daysUntilReorder) : Number.POSITIVE_INFINITY,
    daysUntilStockout: Number.isFinite(daysOfStock) ? Math.floor(daysOfStock) : Number.POSITIVE_INFINITY,
    shouldReorderNow: input.currentStockUnits <= reorderPointUnits,
  };
}

/**
 * Convert an INR cost into NZD at base / best / worst spot rates and report the deltas.
 * Conventions: rates are quoted in INR per 1 NZD; a higher INR/NZD means INR is weaker
 * (your NZD buys more INR), so worst-case for an importer is a stronger INR / lower
 * INR/NZD rate.
 */
export function calculateFxSensitivity(input: FxSensitivityInput): FxSensitivityResult {
  if (input.spotInrPerNzd <= 0 || input.bestCaseInrPerNzd <= 0 || input.worstCaseInrPerNzd <= 0) {
    throw new RangeError("FX rates must be positive.");
  }

  const baseCostNzd = input.baseCostInr / input.spotInrPerNzd;
  const bestCaseCostNzd = input.baseCostInr / input.bestCaseInrPerNzd;
  const worstCaseCostNzd = input.baseCostInr / input.worstCaseInrPerNzd;
  const worstCaseDeltaNzd = worstCaseCostNzd - baseCostNzd;
  const bestCaseDeltaNzd = bestCaseCostNzd - baseCostNzd;

  return {
    baseCostNzd,
    bestCaseCostNzd,
    worstCaseCostNzd,
    worstCaseDeltaNzd,
    worstCaseDeltaPct: baseCostNzd > 0 ? worstCaseDeltaNzd / baseCostNzd : 0,
    bestCaseDeltaNzd,
    bestCaseDeltaPct: baseCostNzd > 0 ? bestCaseDeltaNzd / baseCostNzd : 0,
  };
}

/**
 * Months to recover launch cash given monthly contribution and operating costs.
 *   payback = launchCash / max(0, monthlyContribution - monthlyOperating)
 */
export function calculatePaybackPeriod(input: PaybackPeriodInput): PaybackPeriodResult {
  const monthlyContributionNzd = input.contributionMarginNzd * input.unitsPerMonth;
  const netMonthlyCashNzd = monthlyContributionNzd - input.monthlyOperatingCostsNzd;
  const paybackMonths =
    netMonthlyCashNzd > 0 ? input.launchCashNzd / netMonthlyCashNzd : Number.POSITIVE_INFINITY;

  return {
    monthlyContributionNzd,
    netMonthlyCashNzd,
    paybackMonths,
    paybackAchievable: Number.isFinite(paybackMonths),
  };
}

/**
 * Allocate freight cost per unit using volumetric weight.
 *   air chargeable kg = max(weight kg, volume m3 * 167)
 *   sea LCL chargeable kg = max(weight kg, volume m3 * 1000)
 *   courier chargeable kg = max(weight kg, volume m3 * 200) (typical 5,000 cm3/kg DIM)
 *   sea FCL: full container; treat each unit's allocation as a flat share by units.
 */
export function calculateFreightAllocation(input: FreightAllocationInput): FreightAllocationResult {
  if (input.units <= 0) {
    throw new RangeError("units must be positive.");
  }

  const dimFactor =
    input.mode === "air"
      ? AIR_VOLUMETRIC_KG_PER_CBM
      : input.mode === "sea_lcl"
        ? SEA_LCL_VOLUMETRIC_KG_PER_CBM
        : input.mode === "courier"
          ? COURIER_VOLUMETRIC_KG_PER_CBM
          : 0;

  const chargeablePerUnit =
    input.mode === "sea_fcl"
      ? input.unitWeightKg
      : Math.max(input.unitWeightKg, input.unitVolumeM3 * dimFactor);
  const chargeableTotal = chargeablePerUnit * input.units;
  const freightPerUnit = input.totalShipmentCostNzd / input.units;
  const shipmentTotal = freightPerUnit * input.units;

  return {
    chargeableWeightPerUnitKg: chargeablePerUnit,
    chargeableWeightTotalKg: chargeableTotal,
    freightPerUnitNzd: freightPerUnit,
    freightShareOfShipmentPct: shipmentTotal > 0 ? freightPerUnit / shipmentTotal : 0,
  };
}

/**
 * NZ GST registration threshold check.
 * Section 51 GST Act 1985: registration is required once supplies exceed NZ$60,000 in any
 * 12-month period (or are reasonably expected to). Voluntary registration below the
 * threshold lets you claim back import GST on inventory.
 */
export function evaluateGstThreshold(input: GstThresholdInput): GstThresholdResult {
  const trailingExceeds = input.trailingTwelveMonthSalesNzd > NZ_GST_REGISTRATION_THRESHOLD_NZD;
  const forecastExceeds =
    input.forecastNextTwelveMonthSalesNzd > NZ_GST_REGISTRATION_THRESHOLD_NZD;
  const isRequired = !input.isAlreadyRegistered && (trailingExceeds || forecastExceeds);
  const cushionNzd =
    NZ_GST_REGISTRATION_THRESHOLD_NZD - input.trailingTwelveMonthSalesNzd;

  let message = "";
  if (input.isAlreadyRegistered) {
    message =
      "Already GST-registered. Keep claiming back import GST on inventory and ensure outputs are filed bi-monthly.";
  } else if (isRequired) {
    message =
      "Trailing or forecast sales exceed the NZ$60,000 threshold. You must register within 21 days of the test being met.";
  } else if (cushionNzd <= 10_000) {
    message =
      "Within NZ$10,000 of the threshold. Track sales weekly and consider voluntary registration to recover import GST.";
  } else {
    message =
      "Below the threshold. Voluntary registration only makes sense if import GST recovery beats the compliance overhead.";
  }

  return {
    thresholdNzd: NZ_GST_REGISTRATION_THRESHOLD_NZD,
    isRequired,
    isVoluntaryRecommended: !isRequired && cushionNzd <= 10_000,
    cushionNzd,
    message,
  };
}
