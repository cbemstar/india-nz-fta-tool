import assert from "node:assert/strict";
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
import { calculateLandedCost, calculateLandedCostSensitivity, GST_RATE } from "@/lib/costing";

const highValue = calculateLandedCost({
  unitCostNzd: 10,
  quantity: 120,
  freightNzd: 100,
  insuranceNzd: 20,
  brokerFeeNzd: 50,
  localDeliveryNzd: 30,
  otherCostsNzd: 0,
  dutyRate: 0.05,
  sellPriceNzd: 23,
  mode: "air",
  collectLowValueGst: false,
  collectLowValueDuty: false,
  sellPriceIncludesGst: true,
  importGstRecoverable: true,
});

assert.equal(highValue.dutyNzd, 60);
assert.equal(highValue.gstNzd, (1200 + 100 + 20 + 60) * GST_RATE);
assert.equal(highValue.levyGstNzd, 51.81 * GST_RATE);
assert.equal(highValue.recoverableGstNzd, highValue.gstNzd + highValue.levyGstNzd);
assert.equal(highValue.sellPriceExGstNzd, 20);

const sensitivityFixture = {
  unitCostNzd: 12,
  quantity: 100,
  freightNzd: 200,
  insuranceNzd: 30,
  brokerFeeNzd: 100,
  localDeliveryNzd: 40,
  otherCostsNzd: 20,
  dutyRate: 0.1,
  sellPriceNzd: 29.9,
  mode: "air" as const,
  collectLowValueGst: false,
  collectLowValueDuty: false,
  sellPriceIncludesGst: true,
  importGstRecoverable: true,
};
const sensitivity = calculateLandedCostSensitivity(sensitivityFixture);
assert.equal(sensitivity.base.landedUnitNzd, sensitivity.rows[0].landedUnitNzd - sensitivity.rows[0].deltaNzd);
const dutyShockRow = sensitivity.rows.find((row) => row.label.startsWith("Duty +5"));
const freightShockRow = sensitivity.rows.find((row) => row.label.startsWith("Freight +20"));
assert(dutyShockRow && dutyShockRow.deltaNzd > 0, "Higher duty must lift landed unit");
assert(freightShockRow && freightShockRow.deltaNzd > 0, "Higher freight must lift landed unit");
const dutyRelaxRow = sensitivity.rows.find((row) => row.label.startsWith("Duty −5"));
assert(dutyRelaxRow && dutyRelaxRow.deltaNzd < 0, "Lower duty must cut landed unit");

const lowValue = calculateLandedCost({
  unitCostNzd: 5,
  quantity: 100,
  freightNzd: 50,
  insuranceNzd: 10,
  brokerFeeNzd: 0,
  localDeliveryNzd: 0,
  otherCostsNzd: 0,
  dutyRate: 0.1,
  sellPriceNzd: 12,
  mode: "air",
  collectLowValueGst: true,
  collectLowValueDuty: false,
  sellPriceIncludesGst: true,
  importGstRecoverable: false,
});

assert.equal(lowValue.dutyNzd, 0);
assert.equal(lowValue.gstNzd, (500 + 50 + 10) * GST_RATE);
assert.equal(lowValue.nonRecoverableGstNzd, lowValue.gstNzd + lowValue.levyGstNzd);

assert.throws(
  () =>
    calculateLandedCost({
      ...lowValueInput(),
      quantity: 0,
    }),
  /Quantity must be at least 1/,
);

const unitEconomics = calculateUnitEconomics({
  sellPriceNzd: 23,
  sellPriceIncludesGst: true,
  landedUnitCostNzd: 9,
  paymentFeeRate: 0.029,
  paymentFixedFeeNzd: 0.3,
  marketplaceFeeRate: 0.03,
  packagingCostNzd: 1,
  fulfilmentCostNzd: 2,
  outboundShippingCostNzd: 4,
  returnRate: 0.05,
  returnCostNzd: 8,
});

assert(unitEconomics.contributionMarginNzd < 20);
assert.equal(unitEconomics.breakEvenRoas, 20 / unitEconomics.contributionMarginNzd);

const launchBudget = calculateLaunchBudget({
  initialUnits: 100,
  landedUnitCostNzd: 9,
  sampleCostNzd: 100,
  testingCostNzd: 100,
  setupCostNzd: 100,
  creativeCostNzd: 100,
  initialAdsNzd: 100,
  toolsAndOpsNzd: 100,
  bufferRate: 0.1,
});

assert.equal(launchBudget.totalLaunchCashNzd, 1650);
assert.equal(calculateMoqBreakEven(0, 23, 10, 100).breakEvenUnits, Number.POSITIVE_INFINITY);
assert.equal(calculateMoqBreakEven(100, 23, 10, 100).breakEvenSellThroughRate, 0.1);

const ccc = calculateCashConversionCycle({
  daysInventoryOnHand: 60,
  leadTimeDays: 35,
  daysReceivable: 3,
  daysPayable: 0,
});
assert.equal(ccc.totalCashTiedDays, 98);
assert.equal(ccc.cashConversionDays, 98);
assert.equal(ccc.isCashStarved, true);

const cccHealthy = calculateCashConversionCycle({
  daysInventoryOnHand: 30,
  leadTimeDays: 25,
  daysReceivable: 2,
  daysPayable: 30,
});
assert.equal(cccHealthy.cashConversionDays, 27);
assert.equal(cccHealthy.isCashStarved, false);

const reorder = calculateReorderPoint({
  averageDailyUnits: 6,
  demandStdDev: 2,
  leadTimeDays: 30,
  leadTimeStdDev: 5,
  serviceLevelZ: 1.65,
  currentStockUnits: 250,
});
assert(reorder.reorderPointUnits > 6 * 30, "ROP must include safety stock");
assert(reorder.safetyStockUnits > 0);
assert.equal(reorder.daysUntilStockout, Math.floor(250 / 6));

const reorderNoVariability = calculateReorderPoint({
  averageDailyUnits: 4,
  leadTimeDays: 20,
  currentStockUnits: 50,
});
assert.equal(reorderNoVariability.safetyStockUnits, 0);
assert.equal(reorderNoVariability.reorderPointUnits, 80);
assert.equal(reorderNoVariability.shouldReorderNow, true);

const reorderZeroDemand = calculateReorderPoint({
  averageDailyUnits: 0,
  leadTimeDays: 10,
  currentStockUnits: 0,
});
assert.equal(reorderZeroDemand.daysUntilStockout, Number.POSITIVE_INFINITY);

const fx = calculateFxSensitivity({
  baseCostInr: 100_000,
  spotInrPerNzd: 55.6,
  bestCaseInrPerNzd: 60,
  worstCaseInrPerNzd: 50,
});
assert(Math.abs(fx.baseCostNzd - 100_000 / 55.6) < 1e-6);
assert(fx.bestCaseCostNzd < fx.baseCostNzd, "Weaker INR (higher INR/NZD) should reduce NZD cost.");
assert(fx.worstCaseCostNzd > fx.baseCostNzd, "Stronger INR (lower INR/NZD) should increase NZD cost.");
assert.throws(
  () =>
    calculateFxSensitivity({
      baseCostInr: 100,
      spotInrPerNzd: 0,
      bestCaseInrPerNzd: 60,
      worstCaseInrPerNzd: 50,
    }),
  /FX rates must be positive/,
);

const payback = calculatePaybackPeriod({
  launchCashNzd: 6_000,
  contributionMarginNzd: 12,
  unitsPerMonth: 80,
  monthlyOperatingCostsNzd: 200,
});
assert.equal(payback.monthlyContributionNzd, 960);
assert.equal(payback.netMonthlyCashNzd, 760);
assert(Math.abs(payback.paybackMonths - 6_000 / 760) < 1e-6);
assert.equal(payback.paybackAchievable, true);

const paybackImpossible = calculatePaybackPeriod({
  launchCashNzd: 1_000,
  contributionMarginNzd: 1,
  unitsPerMonth: 10,
  monthlyOperatingCostsNzd: 100,
});
assert.equal(paybackImpossible.netMonthlyCashNzd, -90);
assert.equal(paybackImpossible.paybackAchievable, false);
assert.equal(paybackImpossible.paybackMonths, Number.POSITIVE_INFINITY);

const airFreight = calculateFreightAllocation({
  totalShipmentCostNzd: 4_000,
  units: 200,
  unitWeightKg: 0.5,
  unitVolumeM3: 0.005,
  mode: "air",
});
// volumetric kg per unit = 0.005 * 167 = 0.835, exceeds actual weight 0.5
assert(Math.abs(airFreight.chargeableWeightPerUnitKg - 0.835) < 1e-9);
assert.equal(airFreight.freightPerUnitNzd, 20);

const seaLcl = calculateFreightAllocation({
  totalShipmentCostNzd: 1_500,
  units: 100,
  unitWeightKg: 4,
  unitVolumeM3: 0.01,
  mode: "sea_lcl",
});
// volumetric kg per unit = 0.01 * 1000 = 10, exceeds actual weight 4
assert.equal(seaLcl.chargeableWeightPerUnitKg, 10);
assert.equal(seaLcl.freightPerUnitNzd, 15);

const seaFcl = calculateFreightAllocation({
  totalShipmentCostNzd: 3_600,
  units: 600,
  unitWeightKg: 1.2,
  unitVolumeM3: 0.0,
  mode: "sea_fcl",
});
assert.equal(seaFcl.chargeableWeightPerUnitKg, 1.2);
assert.equal(seaFcl.freightPerUnitNzd, 6);

assert.throws(
  () =>
    calculateFreightAllocation({
      totalShipmentCostNzd: 100,
      units: 0,
      unitWeightKg: 1,
      unitVolumeM3: 0.001,
      mode: "air",
    }),
  /units must be positive/,
);

const gstNotRequired = evaluateGstThreshold({
  trailingTwelveMonthSalesNzd: 30_000,
  forecastNextTwelveMonthSalesNzd: 45_000,
  isAlreadyRegistered: false,
});
assert.equal(gstNotRequired.thresholdNzd, NZ_GST_REGISTRATION_THRESHOLD_NZD);
assert.equal(gstNotRequired.isRequired, false);

const gstRequired = evaluateGstThreshold({
  trailingTwelveMonthSalesNzd: 75_000,
  forecastNextTwelveMonthSalesNzd: 80_000,
  isAlreadyRegistered: false,
});
assert.equal(gstRequired.isRequired, true);

const gstAlreadyRegistered = evaluateGstThreshold({
  trailingTwelveMonthSalesNzd: 75_000,
  forecastNextTwelveMonthSalesNzd: 80_000,
  isAlreadyRegistered: true,
});
assert.equal(gstAlreadyRegistered.isRequired, false);

const gstClose = evaluateGstThreshold({
  trailingTwelveMonthSalesNzd: 55_000,
  forecastNextTwelveMonthSalesNzd: 58_000,
  isAlreadyRegistered: false,
});
assert.equal(gstClose.isVoluntaryRecommended, true);

console.log("Calculator verification passed.");

function lowValueInput() {
  return {
    unitCostNzd: 5,
    quantity: 100,
    freightNzd: 50,
    insuranceNzd: 10,
    brokerFeeNzd: 0,
    localDeliveryNzd: 0,
    otherCostsNzd: 0,
    dutyRate: 0.1,
    sellPriceNzd: 12,
    mode: "air" as const,
    collectLowValueGst: true,
    collectLowValueDuty: false,
    sellPriceIncludesGst: true,
    importGstRecoverable: false,
  };
}
