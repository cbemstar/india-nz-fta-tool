import type { CostScenarioInput, CostScenarioResult, TransportMode } from "@/lib/types";

export const GST_RATE = 0.15;
export const HIGH_VALUE_THRESHOLD_NZD = 1000;

const LOW_VALUE_LEVY_BY_MODE: Record<TransportMode, number> = {
  air: 2.21,
  sea: 2.09,
  mail: 1.28,
};

const HIGH_VALUE_LEVY_BY_MODE: Record<TransportMode, number> = {
  air: 51.81,
  sea: 118.44,
  mail: 1.28,
};

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-NZ", {
    style: "currency",
    currency: "NZD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number) {
  return new Intl.NumberFormat("en-NZ", {
    style: "percent",
    maximumFractionDigits: 1,
  }).format(value);
}

export function getGoodsLevy(customsValueNzd: number, mode: TransportMode) {
  const levyMap =
    customsValueNzd > HIGH_VALUE_THRESHOLD_NZD ? HIGH_VALUE_LEVY_BY_MODE : LOW_VALUE_LEVY_BY_MODE;

  return levyMap[mode];
}

export function calculateLandedCost(input: CostScenarioInput): CostScenarioResult {
  if (!Number.isFinite(input.quantity) || input.quantity < 1) {
    throw new RangeError("Quantity must be at least 1.");
  }

  const customsValueNzd = input.unitCostNzd * input.quantity;
  const underThreshold = customsValueNzd <= HIGH_VALUE_THRESHOLD_NZD;
  const collectLowValueGst = input.collectLowValueGst ?? input.collectUnderThreshold ?? false;
  const collectLowValueDuty = input.collectLowValueDuty ?? false;
  const shouldCollectGst = collectLowValueGst || !underThreshold;
  const shouldCollectDuty = collectLowValueDuty || !underThreshold;
  const dutyNzd = shouldCollectDuty ? customsValueNzd * input.dutyRate : 0;
  const gstBase = customsValueNzd + input.freightNzd + input.insuranceNzd + dutyNzd;
  const gstNzd = shouldCollectGst ? gstBase * GST_RATE : 0;
  const levyNzd = getGoodsLevy(customsValueNzd, input.mode);
  const levyGstNzd = levyNzd * GST_RATE;
  const totalGstNzd = gstNzd + levyGstNzd;
  const importGstRecoverable = input.importGstRecoverable ?? true;
  const recoverableGstNzd = importGstRecoverable ? totalGstNzd : 0;
  const nonRecoverableGstNzd = totalGstNzd - recoverableGstNzd;
  const cashOutlayNzd =
    customsValueNzd +
    input.freightNzd +
    input.insuranceNzd +
    dutyNzd +
    gstNzd +
    levyNzd +
    levyGstNzd +
    input.brokerFeeNzd +
    input.localDeliveryNzd +
    input.otherCostsNzd;
  const landedTotalNzd = cashOutlayNzd - recoverableGstNzd;
  const landedUnitNzd = landedTotalNzd / input.quantity;
  const sellPriceExGstNzd = input.sellPriceIncludesGst === false
    ? input.sellPriceNzd
    : input.sellPriceNzd / (1 + GST_RATE);
  const revenueNzd = sellPriceExGstNzd * input.quantity;
  const grossProfitNzd = revenueNzd - landedTotalNzd;
  const grossMarginPct = revenueNzd > 0 ? grossProfitNzd / revenueNzd : 0;

  return {
    customsValueNzd,
    dutyNzd,
    gstNzd,
    levyGstNzd,
    levyNzd,
    landedTotalNzd,
    cashOutlayNzd,
    landedUnitNzd,
    revenueNzd,
    sellPriceExGstNzd,
    nonRecoverableGstNzd,
    recoverableGstNzd,
    grossProfitNzd,
    grossMarginPct,
  };
}

export interface LandedCostSensitivityRow {
  label: string;
  landedUnitNzd: number;
  deltaNzd: number;
  deltaPct: number;
}

/**
 * Deterministic stress rows around the current scenario. Intended for screening,
 * not distributional simulation.
 */
export function calculateLandedCostSensitivity(baseInput: CostScenarioInput): {
  base: CostScenarioResult;
  rows: LandedCostSensitivityRow[];
} {
  const base = calculateLandedCost(baseInput);
  const dutyUp = Math.min(1, baseInput.dutyRate + 0.05);
  const dutyDown = Math.max(0, baseInput.dutyRate - 0.05);
  const variants: { label: string; input: CostScenarioInput }[] = [
    {
      label: "Duty +5 percentage points",
      input: { ...baseInput, dutyRate: dutyUp },
    },
    {
      label: "Duty −5 percentage points",
      input: { ...baseInput, dutyRate: dutyDown },
    },
    {
      label: "Freight +20%",
      input: { ...baseInput, freightNzd: baseInput.freightNzd * 1.2 },
    },
    {
      label: "India unit cost +10%",
      input: { ...baseInput, unitCostNzd: baseInput.unitCostNzd * 1.1 },
    },
    {
      label: "Broker + local + other +NZ$150 (one-off)",
      input: {
        ...baseInput,
        brokerFeeNzd: baseInput.brokerFeeNzd + 50,
        localDeliveryNzd: baseInput.localDeliveryNzd + 50,
        otherCostsNzd: baseInput.otherCostsNzd + 50,
      },
    },
  ];

  const rows = variants.map(({ label, input }) => {
    const row = calculateLandedCost(input);
    const deltaNzd = row.landedUnitNzd - base.landedUnitNzd;
    return {
      label,
      landedUnitNzd: row.landedUnitNzd,
      deltaNzd,
      deltaPct: base.landedUnitNzd > 0 ? deltaNzd / base.landedUnitNzd : 0,
    };
  });

  return { base, rows };
}

export function scoreProduct(product: {
  marginScore: number;
  complianceRisk: number;
  biosecurityRisk: number;
  shippingScore: number;
  supplierScore: number;
  demandScore: number;
  competitionScore: number;
  sustainabilityScore: number;
  marketingFitScore: number;
  founderFitScore: number;
  hsConfidence: number;
}) {
  const complianceScore = 6 - product.complianceRisk;
  const biosecurityScore = 6 - product.biosecurityRisk;
  const weightedTotal =
    product.marginScore * 1.3 +
    complianceScore * 1.4 +
    biosecurityScore * 1.3 +
    product.shippingScore +
    product.supplierScore +
    product.demandScore * 1.2 +
    product.competitionScore +
    product.sustainabilityScore * 1.1 +
    product.marketingFitScore * 1.2 +
    product.founderFitScore * 1.2 +
    product.hsConfidence * 0.8;

  return Math.round((weightedTotal / 12.5) * 10) / 10;
}
