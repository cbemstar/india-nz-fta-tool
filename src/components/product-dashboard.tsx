"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  apiIntegrations,
  calculatorModels,
  competitorDiscoveryTools,
  launchStages,
} from "@/data/business-expansion";
import { nzChinaFtaBackdrop, nzIndiaFtaBackdrop } from "@/data/china-nz-trade-frame";
import { analysisMethodologyBlurb, analysisToolAnchors } from "@/data/analysis-layers";
import {
  complianceGates,
  contentClusters,
  marketBenchmarks,
  sustainabilityProofFields,
  supplyClusters,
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
  calculateLandedCost,
  calculateLandedCostSensitivity,
  formatCurrency,
  formatPercent,
} from "@/lib/costing";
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
import type {
  EvidenceTier,
  ProductCandidate,
  ResilienceVsChinaStrength,
  SourceReference,
  StructuralPressureFromChina,
  TransportMode,
} from "@/lib/types";

type ProductWithScore = ProductCandidate & { overallScore: number };

interface CompetitorResult {
  title: string;
  url: string;
  domain: string;
  snippet: string;
  position: number | null;
  source: string;
}

interface CompetitorResponse {
  status: "live" | "not_configured" | "error";
  message?: string;
  checkedAt?: string;
  query?: string;
  serperQuery?: string;
  template?: string;
  competitors: CompetitorResult[];
}

interface FxResponse {
  status: "live" | "fallback";
  provider: string;
  providerUrl: string;
  asOf: string;
  inrPerNzd: number;
  nzdPerInr: number;
  baseline: {
    spotInrPerNzd: number;
    twelveMonthLowInrPerNzd: number;
    twelveMonthHighInrPerNzd: number;
    stressBandPct: number;
  };
  message?: string;
}

interface SavedScenario {
  id: string;
  productName: string;
  productId: string;
  quantity: number;
  mode: TransportMode;
  landedUnitNzd: number;
  contributionMarginNzd: number;
  contributionMarginRate: number;
  totalLaunchCashNzd: number;
  breakEvenUnits: number;
  paybackMonths: number;
  savedAt: string;
}

interface ProductDashboardProps {
  products: ProductWithScore[];
  sources: SourceReference[];
}

const decisionLabels: Record<ProductCandidate["decision"], string> = {
  pursue: "Pursue",
  sample_only: "Sample only",
  needs_broker_check: "Broker check",
  needs_mpi_check: "MPI check",
  needs_expert_check: "Expert check",
  reject_for_now: "Reject for now",
};

const riskTone: Record<ProductCandidate["riskLevel"], string> = {
  low: "bg-emerald-100 text-forest ring-emerald-200",
  medium: "bg-amber-100 text-amber-950 ring-amber-200",
  high: "bg-rose-100 text-rose-950 ring-rose-200",
};

const chinaPressureTone: Record<StructuralPressureFromChina, string> = {
  high: "bg-rose-100 text-rose-950 ring-rose-200",
  medium: "bg-amber-100 text-amber-950 ring-amber-200",
  low: "bg-emerald-100 text-forest ring-emerald-200",
};

const resilienceVsChinaTone: Record<ResilienceVsChinaStrength, string> = {
  strong: "bg-emerald-100 text-forest ring-emerald-200",
  moderate: "bg-sky-100 text-sky-950 ring-sky-200",
  weak: "bg-stone-200 text-stone-900 ring-stone-300",
};

function chinaPressureCaption(pressure: StructuralPressureFromChina) {
  if (pressure === "high") return "China scale pressure · high";
  if (pressure === "medium") return "China scale pressure · medium";
  return "China scale pressure · lower";
}

function resilienceCaption(r: ResilienceVsChinaStrength) {
  if (r === "strong") return "India wedge · strong";
  if (r === "moderate") return "India wedge · moderate";
  return "India wedge · weak";
}

function unique<T>(items: T[]) {
  return Array.from(new Set(items));
}

function evidenceTierNote(tier: EvidenceTier) {
  if (tier === "quoted") {
    return "Quoted / confirmed";
  }
  if (tier === "bench_synced") {
    return "Benchmark layer";
  }
  return "Model assumption";
}

export function ProductDashboard({ products, sources }: ProductDashboardProps) {
  const [category, setCategory] = useState("all");
  const [decision, setDecision] = useState("all");
  const [risk, setRisk] = useState("all");
  const [query, setQuery] = useState("");
  const [chinaLens, setChinaLens] = useState<
    "all" | "resilient_strong_win" | "resilient_any_win" | "china_high_weak_wedge"
  >("all");
  const [comparisonIds, setComparisonIds] = useState<string[]>([]);
  const [calculatorProductId, setCalculatorProductId] = useState(products[0]?.id ?? "");
  const [quantity, setQuantity] = useState(120);
  const [freight, setFreight] = useState(260);
  const [insurance, setInsurance] = useState(35);
  const [brokerFee, setBrokerFee] = useState(160);
  const [localDelivery, setLocalDelivery] = useState(80);
  const [otherCosts, setOtherCosts] = useState(60);
  const [mode, setMode] = useState<TransportMode>("air");
  const [useFtaRate, setUseFtaRate] = useState(false);
  const [marketplaceFeePct, setMarketplaceFeePct] = useState(3);
  const [paymentFeePct, setPaymentFeePct] = useState(2.9);
  const [paymentFixedFee, setPaymentFixedFee] = useState(0.3);
  const [packagingCost, setPackagingCost] = useState(1.2);
  const [fulfilmentCost, setFulfilmentCost] = useState(3.5);
  const [outboundShipping, setOutboundShipping] = useState(6);
  const [returnRatePct, setReturnRatePct] = useState(8);
  const [returnCost, setReturnCost] = useState(8);
  const [sampleCost, setSampleCost] = useState(250);
  const [testingCost, setTestingCost] = useState(300);
  const [setupCost, setSetupCost] = useState(400);
  const [creativeCost, setCreativeCost] = useState(500);
  const [initialAds, setInitialAds] = useState(700);
  const [toolsAndOps, setToolsAndOps] = useState(150);
  const [bufferPct, setBufferPct] = useState(15);
  const [competitorQuery, setCompetitorQuery] = useState("indian spices online nz");
  const [competitorTemplate, setCompetitorTemplate] = useState<
    "nz_competitors" | "bare" | "nz_buy"
  >("nz_competitors");
  const [competitorResponse, setCompetitorResponse] = useState<CompetitorResponse | null>(null);
  const [competitorLoading, setCompetitorLoading] = useState(false);
  const [today] = useState(() => Date.now());
  const [fx, setFx] = useState<FxResponse | null>(null);
  const [fxLoading, setFxLoading] = useState(true);
  const [diasporaRegionId, setDiasporaRegionId] = useState(diasporaProfile.regions[0]?.id ?? "");
  const [diasporaPenetrationPct, setDiasporaPenetrationPct] = useState(0.5);
  const [diasporaSpendPerCustomerNzd, setDiasporaSpendPerCustomerNzd] = useState(85);
  const [unitsPerMonth, setUnitsPerMonth] = useState(80);
  const [monthlyOps, setMonthlyOps] = useState(220);
  const [trailingSales, setTrailingSales] = useState(35_000);
  const [forecastSales, setForecastSales] = useState(58_000);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [leadTimeDays, setLeadTimeDays] = useState(40);
  const [daysOnHand, setDaysOnHand] = useState(45);
  const [daysReceivable, setDaysReceivable] = useState(3);
  const [daysPayable, setDaysPayable] = useState(0);
  const [reorderDailyUnits, setReorderDailyUnits] = useState(6);
  const [reorderDemandStdDev, setReorderDemandStdDev] = useState(2);
  const [reorderLeadTimeStdDev, setReorderLeadTimeStdDev] = useState(5);
  const [reorderServiceLevel, setReorderServiceLevel] = useState(95);
  const [reorderCurrentStock, setReorderCurrentStock] = useState(220);
  const [shipmentCostNzd, setShipmentCostNzd] = useState(1800);
  const [shipmentUnits, setShipmentUnits] = useState(200);
  const [unitWeightKg, setUnitWeightKg] = useState(0.6);
  const [unitVolumeM3, setUnitVolumeM3] = useState(0.005);
  const [freightMode, setFreightMode] = useState<"air" | "sea_lcl" | "courier" | "sea_fcl">("sea_lcl");
  const [fxBaseInr, setFxBaseInr] = useState(120_000);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadFx() {
      try {
        const response = await fetch("/api/fx");
        const payload = (await response.json()) as FxResponse;
        if (!cancelled) {
          setFx(payload);
        }
      } catch {
        if (!cancelled) {
          setFx({
            status: "fallback",
            provider: fxBaseline.freeApi.name,
            providerUrl: fxBaseline.freeApi.url,
            asOf: fxBaseline.asOf,
            inrPerNzd: fxBaseline.spotInrPerNzd,
            nzdPerInr: fxBaseline.spotNzdPerInr,
            baseline: {
              spotInrPerNzd: fxBaseline.spotInrPerNzd,
              twelveMonthLowInrPerNzd: fxBaseline.twelveMonthLowInrPerNzd,
              twelveMonthHighInrPerNzd: fxBaseline.twelveMonthHighInrPerNzd,
              stressBandPct: fxBaseline.stressBandPct,
            },
            message: "Live FX could not load in the browser; using verified baseline.",
          });
        }
      } finally {
        if (!cancelled) {
          setFxLoading(false);
        }
      }
    }

    loadFx();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => unique(products.map((product) => product.category)), [products]);
  const selectedProduct = products.find((product) => product.id === calculatorProductId) ?? products[0];

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const cp = product.chinaPerspective;
      const matchesCategory = category === "all" || product.category === category;
      const matchesDecision = decision === "all" || product.decision === decision;
      const matchesRisk = risk === "all" || product.riskLevel === risk;
      let matchesChinaLens = true;

      if (cp && chinaLens === "resilient_strong_win") {
        matchesChinaLens =
          cp.canWinDespiteChinaShelf && cp.resilienceVsChina === "strong";
      } else if (cp && chinaLens === "resilient_any_win") {
        matchesChinaLens = cp.canWinDespiteChinaShelf === true;
      } else if (cp && chinaLens === "china_high_weak_wedge") {
        matchesChinaLens = cp.chinaStructuralPressure === "high" && cp.resilienceVsChina === "weak";
      }

      const searchableText = [
        product.name,
        product.category,
        product.family,
        product.buyerPersona,
        product.moatAngle,
        product.complianceNote,
        cp?.chinaAngle,
        cp?.indiaDifferentiator,
        cp?.nzSupplyGap,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);

      return (
        matchesCategory && matchesDecision && matchesRisk && matchesQuery && matchesChinaLens
      );
    });
  }, [category, chinaLens, decision, products, query, risk]);

  const comparisonProducts = products.filter((product) => comparisonIds.includes(product.id));
  const costScenario = selectedProduct
    ? calculateLandedCost({
        unitCostNzd: selectedProduct.estimatedUnitCostNzd,
        quantity,
        freightNzd: freight,
        insuranceNzd: insurance,
        brokerFeeNzd: brokerFee,
        localDeliveryNzd: localDelivery,
        otherCostsNzd: otherCosts,
        dutyRate: useFtaRate
          ? selectedProduct.futureFtaDutyRate
          : selectedProduct.currentDutyRate,
        sellPriceNzd: selectedProduct.estimatedSellPriceNzd,
        mode,
        collectLowValueGst: false,
        collectLowValueDuty: false,
        sellPriceIncludesGst: true,
        importGstRecoverable: true,
      })
    : null;
  const landedCostSensitivity = useMemo(() => {
    if (!selectedProduct) {
      return null;
    }

    return calculateLandedCostSensitivity({
      unitCostNzd: selectedProduct.estimatedUnitCostNzd,
      quantity,
      freightNzd: freight,
      insuranceNzd: insurance,
      brokerFeeNzd: brokerFee,
      localDeliveryNzd: localDelivery,
      otherCostsNzd: otherCosts,
      dutyRate: useFtaRate
        ? selectedProduct.futureFtaDutyRate
        : selectedProduct.currentDutyRate,
      sellPriceNzd: selectedProduct.estimatedSellPriceNzd,
      mode,
      collectLowValueGst: false,
      collectLowValueDuty: false,
      sellPriceIncludesGst: true,
      importGstRecoverable: true,
    });
  }, [
    selectedProduct,
    quantity,
    freight,
    insurance,
    brokerFee,
    localDelivery,
    otherCosts,
    useFtaRate,
    mode,
  ]);
  const unitEconomics =
    selectedProduct && costScenario
      ? calculateUnitEconomics({
          sellPriceNzd: selectedProduct.estimatedSellPriceNzd,
          sellPriceIncludesGst: true,
          landedUnitCostNzd: costScenario.landedUnitNzd,
          marketplaceFeeRate: marketplaceFeePct / 100,
          paymentFeeRate: paymentFeePct / 100,
          paymentFixedFeeNzd: paymentFixedFee,
          packagingCostNzd: packagingCost,
          fulfilmentCostNzd: fulfilmentCost,
          outboundShippingCostNzd: outboundShipping,
          returnRate: returnRatePct / 100,
          returnCostNzd: returnCost,
        })
      : null;
  const fixedLaunchCosts =
    sampleCost + testingCost + setupCost + creativeCost + initialAds + toolsAndOps;
  const launchBudget =
    selectedProduct && costScenario
      ? calculateLaunchBudget({
          initialUnits: quantity,
          landedUnitCostNzd: costScenario.landedUnitNzd,
          sampleCostNzd: sampleCost,
          testingCostNzd: testingCost,
          setupCostNzd: setupCost,
          creativeCostNzd: creativeCost,
          initialAdsNzd: initialAds,
          toolsAndOpsNzd: toolsAndOps,
          bufferRate: bufferPct / 100,
        })
      : null;
  const moqBreakEven =
    selectedProduct && unitEconomics
      ? calculateMoqBreakEven(
          quantity,
          selectedProduct.estimatedSellPriceNzd,
          unitEconomics.contributionMarginNzd,
          fixedLaunchCosts,
        )
      : null;

  const cashConversion = calculateCashConversionCycle({
    daysInventoryOnHand: daysOnHand,
    leadTimeDays,
    daysReceivable,
    daysPayable,
  });

  const reorderPoint = calculateReorderPoint({
    averageDailyUnits: reorderDailyUnits,
    demandStdDev: reorderDemandStdDev,
    leadTimeDays,
    leadTimeStdDev: reorderLeadTimeStdDev,
    serviceLevelZ:
      reorderServiceLevel >= 99
        ? 2.33
        : reorderServiceLevel >= 98
          ? 2.05
          : reorderServiceLevel >= 95
            ? 1.65
            : reorderServiceLevel >= 90
              ? 1.28
              : 0.84,
    currentStockUnits: reorderCurrentStock,
  });

  const freightAllocation = calculateFreightAllocation({
    totalShipmentCostNzd: shipmentCostNzd,
    units: Math.max(1, shipmentUnits),
    unitWeightKg,
    unitVolumeM3,
    mode: freightMode,
  });

  const liveSpotInrPerNzd = fx?.inrPerNzd ?? fxBaseline.spotInrPerNzd;
  const fxSensitivity = calculateFxSensitivity({
    baseCostInr: fxBaseInr,
    spotInrPerNzd: liveSpotInrPerNzd,
    bestCaseInrPerNzd: liveSpotInrPerNzd * (1 + fxBaseline.stressBandPct / 100),
    worstCaseInrPerNzd: liveSpotInrPerNzd * (1 - fxBaseline.stressBandPct / 100),
  });

  const payback =
    unitEconomics && launchBudget
      ? calculatePaybackPeriod({
          launchCashNzd: launchBudget.totalLaunchCashNzd,
          contributionMarginNzd: unitEconomics.contributionMarginNzd,
          unitsPerMonth,
          monthlyOperatingCostsNzd: monthlyOps,
        })
      : null;

  const gstStatus = evaluateGstThreshold({
    trailingTwelveMonthSalesNzd: trailingSales,
    forecastNextTwelveMonthSalesNzd: forecastSales,
    isAlreadyRegistered: alreadyRegistered,
  });

  const strongIndiaVersusChina = useMemo(
    () =>
      products.filter((p) => {
        const cp = p.chinaPerspective;
        return Boolean(cp?.canWinDespiteChinaShelf && cp.resilienceVsChina === "strong");
      }).length,
    [products],
  );

  const highChinaPressureWeakWedge = useMemo(
    () =>
      products.filter((p) => {
        const cp = p.chinaPerspective;
        return Boolean(cp?.chinaStructuralPressure === "high" && cp.resilienceVsChina === "weak");
      }).length,
    [products],
  );

  const selectedDiasporaRegion =
    diasporaProfile.regions.find((region) => region.id === diasporaRegionId) ??
    diasporaProfile.regions[0];
  const targetCustomers =
    selectedDiasporaRegion
      ? Math.round(
          selectedDiasporaRegion.indianPopulation2023 * (diasporaPenetrationPct / 100),
        )
      : 0;
  const targetRevenueNzd = targetCustomers * diasporaSpendPerCustomerNzd;

  const upcomingFestivals = useMemo(() => {
    const todayDate = new Date(today);
    const events = festivalCalendar.flatMap((entry) => {
      const allDates = [...entry.dates2026, ...entry.dates2027, ...entry.dates2028];
      return allDates.map((date) => ({ entry, date: new Date(`${date}T00:00:00`) }));
    });

    return events
      .filter((event) => event.date.getTime() >= todayDate.getTime())
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 6);
  }, [today]);

  const tradeFlowsByValue = useMemo(
    () => [...tradeFlows].sort((a, b) => b.importValueNzdMillions2025 - a.importValueNzdMillions2025).slice(0, 8),
    [],
  );

  const sourceAging = sources.map((source) => {
    const ageDays = Math.floor(
      (today - new Date(`${source.lastVerified}T00:00:00`).getTime()) / 86_400_000,
    );

    return {
      ...source,
      ageDays,
      status: ageDays > 90 ? "stale" : ageDays > 60 ? "review soon" : "current",
    };
  });

  function toggleComparison(productId: string) {
    setComparisonIds((currentIds) => {
      if (currentIds.includes(productId)) {
        return currentIds.filter((id) => id !== productId);
      }

      return [...currentIds, productId].slice(-4);
    });
  }

  function saveCurrentScenario() {
    if (!selectedProduct || !costScenario || !unitEconomics || !launchBudget || !moqBreakEven || !payback) {
      return;
    }

    const savedAt = new Date().toISOString();
    const scenario: SavedScenario = {
      id: `${selectedProduct.id}-${savedAt}`,
      productName: selectedProduct.name,
      productId: selectedProduct.id,
      quantity,
      mode,
      landedUnitNzd: costScenario.landedUnitNzd,
      contributionMarginNzd: unitEconomics.contributionMarginNzd,
      contributionMarginRate: unitEconomics.contributionMarginRate,
      totalLaunchCashNzd: launchBudget.totalLaunchCashNzd,
      breakEvenUnits: moqBreakEven.breakEvenUnits,
      paybackMonths: payback.paybackMonths,
      savedAt,
    };

    setSavedScenarios((current) => [scenario, ...current].slice(0, 6));
  }

  function clearSavedScenarios() {
    setSavedScenarios([]);
  }

  function applyFreightMatrix(modeId: "air" | "sea_lcl" | "courier" | "sea_fcl") {
    const band = freightMatrix.find((entry) => entry.mode === modeId);
    if (!band) {
      return;
    }
    setFreightMode(modeId);
    if (modeId === "air" || modeId === "courier") {
      setMode("air");
    } else {
      setMode("sea");
    }
    if (modeId === "sea_fcl") {
      setFreight(band.medianNzd);
    } else {
      const estimatedShipmentCost = Math.round(
        modeId === "sea_lcl"
          ? band.medianNzd * 4
          : modeId === "air"
            ? band.medianNzd * shipmentUnits * unitWeightKg
            : band.medianNzd * shipmentUnits * unitWeightKg,
      );
      setFreight(Math.max(band.minimumChargeNzd ?? 0, Math.min(estimatedShipmentCost, 6000)));
    }
  }

  async function searchCompetitors() {
    setCompetitorLoading(true);

    try {
      const response = await fetch(
        `/api/competitors?query=${encodeURIComponent(competitorQuery)}&template=${encodeURIComponent(competitorTemplate)}`,
      );
      const payload = (await response.json()) as CompetitorResponse;
      setCompetitorResponse(payload);
    } catch {
      setCompetitorResponse({
        status: "error",
        message: "Competitor search failed in the browser. Check the dev server and API route.",
        competitors: [],
      });
    } finally {
      setCompetitorLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric label="Seeded SKUs" value={products.length.toString()} />
        <Metric
          label="Pursue/sample"
          value={products
            .filter((product) => ["pursue", "sample_only"].includes(product.decision))
            .length.toString()}
        />
        <Metric
          label="Low-risk ideas"
          value={products.filter((product) => product.riskLevel === "low").length.toString()}
        />
        <Metric
          label="Official sources"
          value={sources.filter((source) => source.sourceType.startsWith("official")).length.toString()}
        />
      </section>

      <section className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              India versus China inside New Zealand retail
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950 md:text-3xl">
              China already clears commodity economics; prize Indian proof and ritual demand instead.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-stone-600">
              The seeded list below labels each SKU with China structural pressure, India wedge strength,
              and whether it can realistically win even when Shenzhen-priced alternatives exist. Use filters
              to surface resilient ideas and pair them with NZ Serp checks.
            </p>
          </div>
          <div className="grid min-w-[220px] shrink-0 grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-900">Strong wedges</p>
              <p className="mt-2 text-2xl font-semibold text-forest">{strongIndiaVersusChina}</p>
              <p className="mt-1 text-[11px] leading-5 text-emerald-900/80">India story can hold vs China commodity shelf</p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-900">Caution cohort</p>
              <p className="mt-2 text-2xl font-semibold text-rose-950">{highChinaPressureWeakWedge}</p>
              <p className="mt-1 text-[11px] leading-5 text-rose-950/85">China pressure · high and India wedge thin</p>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl bg-stone-50 p-5">
            <p className="text-sm font-semibold text-stone-900">{nzChinaFtaBackdrop.title}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-600">
              {nzChinaFtaBackdrop.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              {nzChinaFtaBackdrop.urls.map((href) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-forest underline underline-offset-2 hover:text-emerald-800"
                >
                  MFAT · NZ-China overview
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-stone-50 p-5">
            <p className="text-sm font-semibold text-stone-900">{nzIndiaFtaBackdrop.title}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-600">
              {nzIndiaFtaBackdrop.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-3">
              {nzIndiaFtaBackdrop.urls.map((href, idx) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-forest underline underline-offset-2 hover:text-emerald-800"
                >
                  MFAT · {idx === 0 ? "Key outcomes" : "Agreement hub"}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-forest p-7 text-stone-50 shadow-lg shadow-stone-950/20">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-200">FTA status</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
              Signed, but model the preference as future-state until entry into force.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-stone-200">
              The calculator keeps current applied duty separate from the future 0% FTA assumption.
              HS classification, rules of origin, and MPI checks still decide whether a product is
              actually import-ready.
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <p className="text-sm font-medium text-amber-100">Best current wedge</p>
            <p className="mt-3 text-2xl font-semibold">Natural home, garden, gifting</p>
            <p className="mt-3 text-sm leading-6 text-stone-200">
              Coir, jute, steel homeware, khadi bags, recycled textile gifting, and selected dry
              pantry kits give the strongest balance of story, margin, and low startup complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                Deep compliance map
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Regulator gates before sample orders
              </h2>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
              {complianceGates.length} gates
            </span>
          </div>
          <div className="mt-5 grid gap-3">
            {complianceGates.slice(0, 4).map((gate) => (
              <div key={gate.id} className="rounded-2xl bg-stone-50 p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-stone-950">{gate.category}</p>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-stone-600">
                    {gate.regulator}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-stone-600">{gate.viabilityEffect}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Market and moat research
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Price bands, sourcing clusters, proof fields
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Fact label="NZ price bands" value={`${marketBenchmarks.length} categories`} />
            <Fact label="India clusters" value={`${supplyClusters.length} clusters`} />
            <Fact label="Content pillars" value={`${contentClusters.length} clusters`} />
            <Fact label="Claim proof fields" value={`${sustainabilityProofFields.length} fields`} />
          </div>
          <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
            Pricing now follows good-better-best ladders where possible: entry samples, core
            giftable bundles, and premium/corporate packs. Sustainability claims are treated as
            evidence fields, not slogans.
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Official data anchors
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">Tariffs, trade stats, DGFT</h2>
          <p className="mt-4 text-sm leading-6 text-stone-600">
            Use these for re-verification passes before POs. The in-app numbers stay assumptions
            until you sync your SKU to a ruling, quote, or live listing.
          </p>
          <ul className="mt-5 grid gap-3 text-sm">
            <li>
              <a
                className="font-medium text-forest underline-offset-2 hover:underline"
                href={analysisToolAnchors.nzTradeData}
                target="_blank"
                rel="noreferrer"
              >
                Stats NZ — overseas merchandise trade aggregates
              </a>
            </li>
            <li>
              <a
                className="font-medium text-forest underline-offset-2 hover:underline"
                href={analysisToolAnchors.nzCustomsTariff}
                target="_blank"
                rel="noreferrer"
              >
                NZ Customs — tariff book PDF
              </a>
            </li>
            <li>
              <a
                className="font-medium text-forest underline-offset-2 hover:underline"
                href={analysisToolAnchors.indiaDgft}
                target="_blank"
                rel="noreferrer"
              >
                DGFT India — policy and FTP reference
              </a>
            </li>
            <li>
              <a
                className="font-medium text-forest underline-offset-2 hover:underline"
                href={analysisToolAnchors.indiaTradePortal}
                target="_blank"
                rel="noreferrer"
              >
                Indian trade portal — export procedures by HS
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Scoring methodology
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            What the headline score does (and does not) mean
          </h2>
          <p className="mt-4 text-sm leading-6 text-stone-700">{analysisMethodologyBlurb}</p>
          <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm leading-6 text-stone-600">
            <strong className="text-stone-900">Robustness habit:</strong> pair every shortlisted SKU
            with a landed-cost shock table (duty, freight, FX), a broker HS opinion, and one NZ
            competitor snapshot. The workflow section in the repo describes refresh cadence.
          </div>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                Live data status
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Real feeds, not fabricated competitor data
              </h2>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              {apiIntegrations.length} sources
            </span>
          </div>
          <div className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            Seeded HS codes, prices, and scores are manual assumptions until backed by a tariff
            sync, supplier quote, freight quote, or competitor snapshot. Report generation does not
            refresh live data by itself.
          </div>
          <div className="mt-5 grid gap-3">
            {apiIntegrations.slice(0, 5).map((api) => (
              <a
                key={api.id}
                href={api.url}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl bg-stone-50 p-4 transition hover:bg-amber-50 focus:outline-none focus:ring-4 focus:ring-amber-700/15"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold text-stone-950">{api.name}</p>
                  <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-stone-600">
                    {api.accessModel.replaceAll("_", " ")}
                  </span>
                  <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-medium text-rose-950">
                    not connected
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-stone-600">{api.useCase}</p>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
            Live competitor discovery
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">
            Search NZ competitors by niche
          </h2>
          <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_200px_auto] lg:items-end">
            <label className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                Query
              </span>
              <input
                value={competitorQuery}
                onChange={(event) => setCompetitorQuery(event.target.value)}
                placeholder="e.g. khadi tote, brass diya gifting Auckland"
                className="h-11 w-full rounded-full border border-ink/12 bg-canvas px-4 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/20"
              />
            </label>
            <Filter label="Serper shape" value={competitorTemplate} onChange={(v) => setCompetitorTemplate(v as typeof competitorTemplate)}>
              <option value="nz_competitors">Append · NZ competitor SERP</option>
              <option value="nz_buy">Append · buy NZ</option>
              <option value="bare">Exact query · no preset suffix</option>
            </Filter>
            <button
              type="button"
              onClick={searchCompetitors}
              disabled={competitorLoading || !competitorQuery.trim()}
              className="h-11 rounded-full bg-forest px-5 text-sm font-medium text-white transition hover:bg-forest-hover disabled:cursor-not-allowed disabled:bg-stone-300 lg:justify-self-end"
            >
              {competitorLoading ? "Searching..." : "Search live"}
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              const name = selectedProduct?.name;
              if (name) {
                setCompetitorQuery(`${name} NZ`);
                setCompetitorTemplate("bare");
              }
            }}
            className="mt-3 rounded-full border border-stone-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-600 transition hover:border-forest hover:text-forest"
          >
            Prefill calculator SKU into query
          </button>
          {competitorResponse?.status === "live" && competitorResponse.serperQuery ? (
            <p className="mt-2 text-xs leading-5 text-stone-500">
              Actual Google query sent Serper:&nbsp;
              <span className="font-medium text-stone-700">{competitorResponse.serperQuery}</span>
            </p>
          ) : null}
          <div className="mt-4 rounded-2xl bg-stone-50 p-4 text-sm leading-6 text-stone-700">
            First integration target: Serper.dev via server-only <code>SERPER_API_KEY</code>. If no key
            is configured, this panel returns a not-connected state instead of dummy competitors. Never
            commit API keys inside the repo; use <code>.env.local</code>.
          </div>
          <div className="mt-5 space-y-3">
            {competitorResponse ? (
              competitorResponse.competitors.length > 0 ? (
                competitorResponse.competitors.map((competitor) => (
                  <a
                    key={competitor.url}
                    href={competitor.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-2xl bg-stone-50 p-4 transition hover:bg-amber-50"
                  >
                    <p className="font-semibold text-stone-950">{competitor.title}</p>
                    <p className="mt-1 text-xs text-forest">{competitor.domain}</p>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{competitor.snippet}</p>
                  </a>
                ))
              ) : (
                <p className="rounded-2xl bg-rose-50 p-4 text-sm leading-6 text-rose-950">
                  {competitorResponse.message ?? "No live competitors returned for this query."}
                </p>
              )
            ) : (
              competitorDiscoveryTools.slice(0, 3).map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl bg-stone-50 p-4 transition hover:bg-amber-50"
                >
                  <p className="font-semibold text-stone-950">{tool.name}</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{tool.bestFor}</p>
                </a>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-4">
        <Metric
          label="Working calculators"
          value={calculatorModels
            .filter((calculator) => calculator.status === "implemented")
            .length.toString()}
        />
        <Metric label="Launch stages tracked" value={launchStages.length.toString()} />
        <Metric label="Competitor tools found" value={competitorDiscoveryTools.length.toString()} />
        <Metric
          label="Exporter directories"
          value={exporterDirectories.length.toString()}
        />
      </section>

      <section className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                Live INR/NZD via Frankfurter
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Spot rate, 12-month band, and stress sensitivity
              </h2>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                fxLoading
                  ? "bg-stone-100 text-stone-700 ring-stone-200"
                  : fx?.status === "live"
                    ? "bg-emerald-100 text-forest ring-emerald-200"
                    : "bg-amber-100 text-amber-950 ring-amber-200"
              }`}
            >
              {fxLoading ? "loading" : fx?.status === "live" ? "live" : "fallback"}
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Fact
              label="Spot INR per NZD"
              value={fx ? fx.inrPerNzd.toFixed(2) : fxBaseline.spotInrPerNzd.toFixed(2)}
            />
            <Fact
              label="Spot NZD per INR"
              value={(fx ? fx.nzdPerInr : fxBaseline.spotNzdPerInr).toFixed(5)}
            />
            <Fact
              label="12-month low INR/NZD"
              value={fxBaseline.twelveMonthLowInrPerNzd.toFixed(2)}
            />
            <Fact
              label="12-month high INR/NZD"
              value={fxBaseline.twelveMonthHighInrPerNzd.toFixed(2)}
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <NumberField
              label="Order cost (INR)"
              value={fxBaseInr}
              onChange={setFxBaseInr}
              integer
            />
            <Fact label="Base NZD" value={formatCurrency(fxSensitivity.baseCostNzd)} />
            <Fact
              label={`Best case (-${fxBaseline.stressBandPct}% INR/NZD)`}
              value={`${formatCurrency(fxSensitivity.bestCaseCostNzd)} (${formatPercent(
                fxSensitivity.bestCaseDeltaPct,
              )})`}
            />
            <Fact
              label={`Worst case (+${fxBaseline.stressBandPct}% INR strength)`}
              value={`${formatCurrency(fxSensitivity.worstCaseCostNzd)} (${formatPercent(
                fxSensitivity.worstCaseDeltaPct,
              )})`}
            />
          </div>
          <p className="mt-4 text-xs leading-5 text-stone-500">
            Live rate from Frankfurter (ECB-derived). Stress band uses INR strengthening/weakening
            by {fxBaseline.stressBandPct}% from the live spot. {fx?.message ?? fxBaseline.recentTrend}
          </p>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                NZ Indian-diaspora target sizing
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Region picker, penetration, and revenue ceiling
              </h2>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              Census 2023
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Filter label="Region" value={diasporaRegionId} onChange={setDiasporaRegionId}>
              {diasporaProfile.regions.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.region}
                </option>
              ))}
            </Filter>
            <NumberField
              label="Penetration %"
              value={diasporaPenetrationPct}
              onChange={setDiasporaPenetrationPct}
            />
            <NumberField
              label="Avg spend per buyer NZD"
              value={diasporaSpendPerCustomerNzd}
              onChange={setDiasporaSpendPerCustomerNzd}
            />
            <Fact
              label="Region Indian population"
              value={selectedDiasporaRegion?.indianPopulation2023.toLocaleString("en-NZ") ?? "0"}
            />
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Fact label="Target customers" value={targetCustomers.toLocaleString("en-NZ")} />
            <Fact label="Annual revenue ceiling" value={formatCurrency(targetRevenueNzd)} />
            <Fact
              label="National diaspora"
              value={diasporaProfile.totalIndianEthnicity.toLocaleString("en-NZ")}
            />
          </div>
          <p className="mt-4 text-xs leading-5 text-stone-500">
            {selectedDiasporaRegion?.marketingNote}. Stats NZ projects the Indian ethnic group will
            grow ~{diasporaProfile.projectedAnnualGrowthPct}% per year through 2048. Counts are
            random-rounded base-3.
          </p>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                NZ imports from India
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Top categories by 2025 import value
              </h2>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              UN Comtrade + MFAT
            </span>
          </div>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Total NZ imports from India in CY2025 ≈ {formatCurrency(totalNzImportsFromIndiaNzdMillions2025 * 1_000_000)}
            (anchored to MFAT).
          </p>
          <div className="mt-5 space-y-3">
            {tradeFlowsByValue.map((entry) => (
              <div key={entry.id} className="rounded-2xl bg-stone-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-stone-950">{entry.category}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-stone-500">HS {entry.hs2}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-forest">
                      NZ${entry.importValueNzdMillions2025}m
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-stone-500">{entry.yearOnYearDirection}</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-stone-600">{entry.exampleProducts}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
                Festival countdown
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Plan inventory and creative against real dates
              </h2>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              Drik Panchang + FIANZ
            </span>
          </div>
          <div className="mt-5 space-y-3">
            {upcomingFestivals.map(({ entry, date }) => {
              const daysAway = Math.ceil((date.getTime() - today) / 86_400_000);
              const orderByDate = new Date(
                date.getTime() - entry.recommendedLeadTimeWeeks * 7 * 86_400_000,
              );

              return (
                <div key={`${entry.id}-${date.toISOString()}`} className="rounded-2xl bg-stone-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-stone-950">{entry.name}</p>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        daysAway < entry.recommendedLeadTimeWeeks * 7
                          ? "bg-rose-100 text-rose-950"
                          : "bg-emerald-100 text-forest"
                      }`}
                    >
                      {daysAway} days away
                    </span>
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-500">
                    {date.toLocaleDateString("en-NZ", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                    {entry.dateConfidence === "projected_moonsight"
                      ? " · subject to FIANZ confirmation"
                      : ""}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{entry.description}</p>
                  <p className="mt-2 text-xs leading-5 text-stone-500">
                    Order by{" "}
                    {orderByDate.toLocaleDateString("en-NZ", { day: "numeric", month: "short", year: "numeric" })}
                    {" · "}
                    Categories: {entry.productCategories.slice(0, 4).join(", ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
              India to NZ freight matrix
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Pick a mode to seed the landed cost calculator
            </h2>
          </div>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
            Q2 2026 forwarder anchors
          </span>
        </div>
        <div className="mt-5 grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
          {freightMatrix.map((band) => (
            <button
              key={band.id}
              type="button"
              onClick={() => applyFreightMatrix(band.mode)}
              className={`text-left rounded-2xl border p-4 transition focus:outline-none focus:ring-4 focus:ring-forest/25 ${
                freightMode === band.mode
                  ? "border-forest bg-emerald-50"
                  : "border-stone-200 bg-stone-50 hover:border-forest/50"
              }`}
            >
              <p className="font-semibold text-stone-950">{band.modeLabel}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-500">
                {band.unit}
              </p>
              <p className="mt-3 text-sm">
                <strong>{formatCurrency(band.medianNzd)}</strong>{" "}
                <span className="text-stone-500">
                  ({formatCurrency(band.lowNzd)} - {formatCurrency(band.highNzd)})
                </span>
              </p>
              <p className="mt-1 text-xs leading-5 text-stone-500">
                Transit {band.transitDaysLow}-{band.transitDaysHigh} days. {band.bestFor}
              </p>
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-stone-500">
          Clicking a mode prefills landed-cost freight and the calculator transport mode. Replace
          with a real forwarder quote before placing a PO.
        </p>
      </section>

      <section className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-6">
          <label className="space-y-2 lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
              Search
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try coir, gifting, khadi, banana fibre, MPI..."
              className="h-11 w-full rounded-full border border-ink/12 bg-canvas px-4 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/20"
            />
          </label>
          <Filter label="Category" value={category} onChange={setCategory}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Filter>
          <Filter label="Decision" value={decision} onChange={setDecision}>
            <option value="all">All decisions</option>
            {Object.entries(decisionLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Filter>
          <Filter label="Risk" value={risk} onChange={setRisk}>
            <option value="all">All risks</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Filter>
          <Filter
            label="India vs China"
            value={chinaLens}
            onChange={(value) => setChinaLens(value as typeof chinaLens)}
          >
            <option value="all">All SKUs · China lens</option>
            <option value="resilient_strong_win">India can win · strong wedge</option>
            <option value="resilient_any_win">India can win · any wedge</option>
            <option value="china_high_weak_wedge">Caution · high China pressure</option>
          </Filter>
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-3">
          {filteredProducts.map((product, index) => (
            <article
              key={product.id}
              className="group rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-forest/35 hover:shadow-xl hover:shadow-stone-950/5"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-600">
                      #{index + 1}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                        riskTone[product.riskLevel]
                      }`}
                    >
                      {product.riskLevel} risk
                    </span>
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950 ring-1 ring-amber-200">
                      {decisionLabels[product.decision]}
                    </span>
                    {product.chinaPerspective ? (
                      <>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${chinaPressureTone[product.chinaPerspective.chinaStructuralPressure]}`}
                          title={product.chinaPerspective.chinaAngle}
                        >
                          {chinaPressureCaption(product.chinaPerspective.chinaStructuralPressure)}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${resilienceVsChinaTone[product.chinaPerspective.resilienceVsChina]}`}
                          title={product.chinaPerspective.indiaDifferentiator}
                        >
                          {resilienceCaption(product.chinaPerspective.resilienceVsChina)}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                            product.chinaPerspective.canWinDespiteChinaShelf
                              ? "bg-emerald-50 text-emerald-950 ring-emerald-300"
                              : "bg-rose-50 text-rose-950 ring-rose-300"
                          }`}
                        >
                          NZ shelf viability vs China mimic ·{" "}
                          {product.chinaPerspective.canWinDespiteChinaShelf ? "Plausible" : "At risk"}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <Link
                    href={`/products/${product.id}`}
                    className="mt-3 inline-block text-2xl font-semibold tracking-tight text-stone-950 underline-offset-4 group-hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-stone-600">
                    {product.moatAngle}
                  </p>
                  {product.chinaPerspective ? (
                    <div className="mt-3 space-y-1 text-xs leading-5 text-stone-500">
                      <p>
                        <span className="font-semibold text-stone-700">China:</span>{" "}
                        {product.chinaPerspective.chinaAngle}
                      </p>
                      <p>
                        <span className="font-semibold text-stone-700">India wedge:</span>{" "}
                        {product.chinaPerspective.indiaDifferentiator}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        <span className="font-semibold text-stone-600">NZ gap:</span>{" "}
                        {product.chinaPerspective.nzSupplyGap}
                      </p>
                    </div>
                  ) : null}
                </div>
                <div className="text-left md:text-right">
                  <p className="text-3xl font-semibold text-forest">
                    {product.overallScore.toFixed(1)}
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-stone-500">score</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 text-sm md:grid-cols-4">
                <Fact label="HS NZ" value={product.hsCodeNz} />
                <Fact label="Current duty" value={formatPercent(product.currentDutyRate)} />
                <Fact label="Future FTA" value={formatPercent(product.futureFtaDutyRate)} />
                <Fact label="Assumed sell price" value={formatCurrency(product.estimatedSellPriceNzd)} />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleComparison(product.id)}
                  className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-forest hover:text-forest focus:outline-none focus:ring-4 focus:ring-forest/25"
                >
                  {comparisonIds.includes(product.id) ? "Remove from compare" : "Add to compare"}
                </button>
                <button
                  type="button"
                  onClick={() => setCalculatorProductId(product.id)}
                  className="rounded-full bg-forest px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-hover focus:outline-none focus:ring-4 focus:ring-forest/25"
                >
                  Use in calculator
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Landed cost calculator</h2>
            {selectedProduct && costScenario ? (
              <div className="mt-4 space-y-4">
                <Filter
                  label="Product"
                  value={calculatorProductId}
                  onChange={setCalculatorProductId}
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </Filter>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="Qty" value={quantity} onChange={setQuantity} min={1} integer />
                  <Filter label="Mode" value={mode} onChange={(value) => setMode(value as TransportMode)}>
                    <option value="air">Air</option>
                    <option value="sea">Sea</option>
                    <option value="mail">Mail</option>
                  </Filter>
                  <NumberField label="Freight NZD" value={freight} onChange={setFreight} />
                  <NumberField label="Insurance NZD" value={insurance} onChange={setInsurance} />
                  <NumberField label="Broker fee NZD" value={brokerFee} onChange={setBrokerFee} />
                  <NumberField label="Local delivery NZD" value={localDelivery} onChange={setLocalDelivery} />
                  <NumberField label="Other import costs NZD" value={otherCosts} onChange={setOtherCosts} />
                </div>
                <label className="flex items-start gap-3 rounded-2xl bg-stone-50 p-3 text-sm text-stone-700">
                  <input
                    type="checkbox"
                    checked={useFtaRate}
                    onChange={(event) => setUseFtaRate(event.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-stone-300 text-forest focus:ring-forest-hover"
                  />
                  Use future FTA duty assumption. Keep off for current import decisions until the
                  agreement enters into force.
                </label>
                <div className="rounded-2xl bg-forest p-4 text-stone-50">
                  <p className="text-sm text-white/75">Estimated landed unit</p>
                  <p className="mt-1 text-4xl font-semibold">
                    {formatCurrency(costScenario.landedUnitNzd)}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <FactDark label="Duty" value={formatCurrency(costScenario.dutyNzd)} />
                    <FactDark label="Import GST cash" value={formatCurrency(costScenario.gstNzd)} />
                    <FactDark label="Levies excl GST" value={formatCurrency(costScenario.levyNzd)} />
                    <FactDark label="Levy GST cash" value={formatCurrency(costScenario.levyGstNzd)} />
                    <FactDark label="Cash outlay" value={formatCurrency(costScenario.cashOutlayNzd)} />
                    <FactDark label="Margin ex GST" value={formatPercent(costScenario.grossMarginPct)} />
                  </div>
                </div>
                <p className="text-xs leading-5 text-stone-500">
                  Assumption: retail sell price includes GST and import GST is recoverable for a
                  GST-registered seller. Landed unit is the cost basis, while cash outlay includes
                  recoverable import GST.
                </p>
                {landedCostSensitivity ? (
                  <div className="mt-4 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                    <p className="text-sm font-semibold text-stone-950">Landed unit stress bands</p>
                    <p className="mt-1 text-xs leading-5 text-stone-500">
                      Same inputs as above; shocks are deterministic (not a Monte Carlo range).
                    </p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full min-w-[280px] text-left text-xs text-stone-700">
                        <thead>
                          <tr className="border-b border-stone-200 text-stone-500">
                            <th className="py-2 pr-2 font-medium">Scenario</th>
                            <th className="py-2 pr-2 font-medium">Landed unit</th>
                            <th className="py-2 font-medium">vs base</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-stone-100">
                            <td className="py-2 pr-2 font-medium text-stone-900">Base case</td>
                            <td className="py-2 pr-2">
                              {formatCurrency(landedCostSensitivity.base.landedUnitNzd)}
                            </td>
                            <td className="py-2">—</td>
                          </tr>
                          {landedCostSensitivity.rows.map((row) => (
                            <tr key={row.label} className="border-b border-stone-100">
                              <td className="py-2 pr-2">{row.label}</td>
                              <td className="py-2 pr-2">{formatCurrency(row.landedUnitNzd)}</td>
                              <td className="py-2">
                                {formatCurrency(row.deltaNzd)} ({formatPercent(row.deltaPct)})
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>

          {selectedProduct?.analysis ? (
            <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
              <h2 className="text-xl font-semibold tracking-tight">Evidence & gaps (this product)</h2>
              <p className="mt-3 text-xs leading-5 text-stone-500">
                Category overlay from the analysis layer — use it as a diligence checklist, not a
                regulator sign-off.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
                <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-800">
                  Freight sensitivity: {selectedProduct.analysis.freightSensitivity}
                </span>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-800">
                  Rules of origin: {selectedProduct.analysis.rulesOfOriginComplexity}
                </span>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-stone-800">
                  Typical lead time: {selectedProduct.analysis.typicalLeadTimeDays.low}–
                  {selectedProduct.analysis.typicalLeadTimeDays.high} d
                </span>
              </div>
              <dl className="mt-4 grid gap-2 text-xs text-stone-700">
                <div className="flex justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2">
                  <dt>HS codes</dt>
                  <dd className="font-medium text-stone-950">
                    {evidenceTierNote(selectedProduct.analysis.evidenceNotes.hsCodes)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2">
                  <dt>Duty rates</dt>
                  <dd className="font-medium text-stone-950">
                    {evidenceTierNote(selectedProduct.analysis.evidenceNotes.dutyRates)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2">
                  <dt>NZ pricing</dt>
                  <dd className="font-medium text-stone-950">
                    {evidenceTierNote(selectedProduct.analysis.evidenceNotes.nzPricing)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2">
                  <dt>India costs</dt>
                  <dd className="font-medium text-stone-950">
                    {evidenceTierNote(selectedProduct.analysis.evidenceNotes.indiaCosts)}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                    Data gaps
                  </p>
                  <ul className="mt-2 grid list-disc gap-2 pl-4 text-sm leading-6 text-stone-700">
                    {selectedProduct.analysis.dataGaps.slice(0, 6).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                    Verify first
                  </p>
                  <ul className="mt-2 grid list-disc gap-2 pl-4 text-sm leading-6 text-stone-700">
                    {selectedProduct.analysis.verificationPriorities.slice(0, 6).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm leading-6 text-amber-950">
                <p className="font-semibold">Serp hints → competitor box</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProduct.analysis.serpQueryTemplates.slice(0, 3).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() =>
                        setCompetitorQuery(q.replaceAll('"', "").trim())
                      }
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-amber-950 ring-1 ring-amber-200 transition hover:bg-amber-100"
                    >
                      Use query
                    </button>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Business viability calculator</h2>
            {selectedProduct && unitEconomics && launchBudget && moqBreakEven ? (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <NumberField
                    label="Channel fee %"
                    value={marketplaceFeePct}
                    onChange={setMarketplaceFeePct}
                  />
                  <NumberField label="Payment fee %" value={paymentFeePct} onChange={setPaymentFeePct} />
                  <NumberField
                    label="Fixed payment NZD"
                    value={paymentFixedFee}
                    onChange={setPaymentFixedFee}
                  />
                  <NumberField label="Packaging NZD" value={packagingCost} onChange={setPackagingCost} />
                  <NumberField label="Fulfilment NZD" value={fulfilmentCost} onChange={setFulfilmentCost} />
                  <NumberField label="Outbound shipping NZD" value={outboundShipping} onChange={setOutboundShipping} />
                  <NumberField label="Return rate %" value={returnRatePct} onChange={setReturnRatePct} />
                  <NumberField label="Return cost NZD" value={returnCost} onChange={setReturnCost} />
                </div>
                <div className="rounded-2xl bg-ink p-4 text-stone-50">
                  <p className="text-sm text-stone-300">Contribution margin after ecommerce costs</p>
                  <p className="mt-1 text-4xl font-semibold">
                    {formatCurrency(unitEconomics.contributionMarginNzd)}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <FactDark label="CM %" value={formatPercent(unitEconomics.contributionMarginRate)} />
                    <FactDark label="Max CAC" value={formatCurrency(unitEconomics.maxCacNzd)} />
                    <FactDark
                      label="Break-even ROAS"
                      value={
                        Number.isFinite(unitEconomics.breakEvenRoas)
                          ? `${unitEconomics.breakEvenRoas.toFixed(1)}x`
                          : "No break-even"
                      }
                    />
                    <FactDark
                      label="Return reserve"
                      value={formatCurrency(unitEconomics.returnReserveNzd)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <NumberField label="Samples NZD" value={sampleCost} onChange={setSampleCost} />
                  <NumberField label="Testing NZD" value={testingCost} onChange={setTestingCost} />
                  <NumberField label="Setup NZD" value={setupCost} onChange={setSetupCost} />
                  <NumberField label="Creative NZD" value={creativeCost} onChange={setCreativeCost} />
                  <NumberField label="First ads NZD" value={initialAds} onChange={setInitialAds} />
                  <NumberField label="Tools/ops NZD" value={toolsAndOps} onChange={setToolsAndOps} />
                  <NumberField label="Buffer %" value={bufferPct} onChange={setBufferPct} />
                </div>
                <div className="rounded-[1.5rem] bg-amber-50 p-4 text-sm text-amber-950">
                  <p>
                    Launch cash with buffer:{" "}
                    <strong>{formatCurrency(launchBudget.totalLaunchCashNzd)}</strong>
                  </p>
                  <p className="mt-2">
                    Fixed-cost break-even:{" "}
                    <strong>
                      {Number.isFinite(moqBreakEven.breakEvenUnits)
                        ? `${moqBreakEven.breakEvenUnits} units (${formatPercent(
                            moqBreakEven.breakEvenSellThroughRate,
                          )} sell-through)`
                        : "No break-even until margin is positive"}
                    </strong>
                  </p>
                </div>
              </div>
            ) : null}
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Cash, reorder, payback</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <NumberField label="Lead time days" value={leadTimeDays} onChange={setLeadTimeDays} integer />
              <NumberField label="Days on hand" value={daysOnHand} onChange={setDaysOnHand} integer />
              <NumberField label="Days receivable" value={daysReceivable} onChange={setDaysReceivable} integer />
              <NumberField label="Supplier credit days" value={daysPayable} onChange={setDaysPayable} integer />
              <NumberField label="Units sold/month" value={unitsPerMonth} onChange={setUnitsPerMonth} integer />
              <NumberField label="Monthly ops NZD" value={monthlyOps} onChange={setMonthlyOps} />
            </div>
            <div className="mt-4 rounded-2xl bg-ink p-4 text-stone-50">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <FactDark label="Cash conversion days" value={`${cashConversion.cashConversionDays}`} />
                <FactDark
                  label="Cash starved?"
                  value={cashConversion.isCashStarved ? "Yes" : "No"}
                />
                <FactDark
                  label="Payback (months)"
                  value={
                    payback && Number.isFinite(payback.paybackMonths)
                      ? payback.paybackMonths.toFixed(1)
                      : "n/a"
                  }
                />
                <FactDark
                  label="Net monthly cash"
                  value={payback ? formatCurrency(payback.netMonthlyCashNzd) : "n/a"}
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-white/80">{cashConversion.message}</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <NumberField
                label="Avg daily units"
                value={reorderDailyUnits}
                onChange={setReorderDailyUnits}
              />
              <NumberField
                label="Daily demand σ"
                value={reorderDemandStdDev}
                onChange={setReorderDemandStdDev}
              />
              <NumberField
                label="Lead time σ days"
                value={reorderLeadTimeStdDev}
                onChange={setReorderLeadTimeStdDev}
              />
              <NumberField
                label="Service level %"
                value={reorderServiceLevel}
                onChange={setReorderServiceLevel}
                integer
              />
              <NumberField
                label="Current stock units"
                value={reorderCurrentStock}
                onChange={setReorderCurrentStock}
                integer
              />
            </div>
            <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-950">
              <p>
                Reorder when stock hits <strong>{reorderPoint.reorderPointUnits}</strong> units
                (safety stock {reorderPoint.safetyStockUnits}).
              </p>
              <p className="mt-1">
                Days until stockout: {Number.isFinite(reorderPoint.daysUntilStockout) ? reorderPoint.daysUntilStockout : "∞"} ·
                Reorder window opens in{" "}
                {Number.isFinite(reorderPoint.daysUntilReorder) ? reorderPoint.daysUntilReorder : "∞"} days.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Volumetric freight allocation</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Filter
                label="Mode"
                value={freightMode}
                onChange={(value) => setFreightMode(value as typeof freightMode)}
              >
                <option value="sea_lcl">Sea LCL</option>
                <option value="air">Air</option>
                <option value="courier">Courier</option>
                <option value="sea_fcl">Sea FCL</option>
              </Filter>
              <NumberField
                label="Total shipment NZD"
                value={shipmentCostNzd}
                onChange={setShipmentCostNzd}
              />
              <NumberField
                label="Units"
                value={shipmentUnits}
                onChange={setShipmentUnits}
                min={1}
                integer
              />
              <NumberField
                label="Unit weight kg"
                value={unitWeightKg}
                onChange={setUnitWeightKg}
              />
              <NumberField
                label="Unit volume m³"
                value={unitVolumeM3}
                onChange={setUnitVolumeM3}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <Fact
                label="Chargeable kg/unit"
                value={freightAllocation.chargeableWeightPerUnitKg.toFixed(3)}
              />
              <Fact
                label="Freight NZD/unit"
                value={formatCurrency(freightAllocation.freightPerUnitNzd)}
              />
            </div>
            <p className="mt-3 text-xs leading-5 text-stone-500">
              Air bills the larger of weight or volume × 167 kg/CBM. Sea LCL bills volume × 1,000
              kg/CBM. Courier uses the typical 200 kg/CBM (5,000 cm³/kg) DIM.
            </p>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">NZ GST registration check</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <NumberField
                label="Trailing 12-month sales NZD"
                value={trailingSales}
                onChange={setTrailingSales}
              />
              <NumberField
                label="Forecast 12-month sales NZD"
                value={forecastSales}
                onChange={setForecastSales}
              />
            </div>
            <label className="mt-3 flex items-start gap-3 rounded-2xl bg-stone-50 p-3 text-sm text-stone-700">
              <input
                type="checkbox"
                checked={alreadyRegistered}
                onChange={(event) => setAlreadyRegistered(event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-stone-300 text-forest focus:ring-forest-hover"
              />
              I&apos;m already registered for NZ GST.
            </label>
            <div
              className={`mt-3 rounded-2xl p-4 text-sm ${
                gstStatus.isRequired
                  ? "bg-rose-50 text-rose-950"
                  : gstStatus.isVoluntaryRecommended
                    ? "bg-amber-50 text-amber-950"
                    : "bg-emerald-50 text-emerald-950"
              }`}
            >
              <p>
                Threshold:{" "}
                {formatCurrency(NZ_GST_REGISTRATION_THRESHOLD_NZD)}. Cushion:{" "}
                <strong>{formatCurrency(gstStatus.cushionNzd)}</strong>.
              </p>
              <p className="mt-1">{gstStatus.message}</p>
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Saved scenarios</h2>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={saveCurrentScenario}
                disabled={!selectedProduct || !payback}
                className="rounded-full bg-forest px-4 py-2 text-sm font-medium text-white transition hover:bg-forest-hover disabled:cursor-not-allowed disabled:bg-stone-300"
              >
                Save current scenario
              </button>
              {savedScenarios.length > 0 ? (
                <button
                  type="button"
                  onClick={clearSavedScenarios}
                  className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-forest hover:text-forest"
                >
                  Clear all
                </button>
              ) : null}
            </div>
            <div className="mt-4 space-y-3">
              {savedScenarios.length === 0 ? (
                <p className="text-sm leading-6 text-stone-600">
                  Save up to six landed-cost + unit-economics combos. Useful for comparing freight
                  modes, MOQs, and pricing ladders side-by-side.
                </p>
              ) : (
                savedScenarios.map((scenario) => (
                  <div key={scenario.id} className="rounded-2xl bg-stone-50 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-stone-950">{scenario.productName}</p>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-stone-600">
                        {scenario.mode} · qty {scenario.quantity}
                      </span>
                    </div>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      <span>Landed unit: {formatCurrency(scenario.landedUnitNzd)}</span>
                      <span>CM: {formatCurrency(scenario.contributionMarginNzd)} ({formatPercent(scenario.contributionMarginRate)})</span>
                      <span>Launch cash: {formatCurrency(scenario.totalLaunchCashNzd)}</span>
                      <span>Break-even: {Number.isFinite(scenario.breakEvenUnits) ? scenario.breakEvenUnits : "∞"} units</span>
                      <span>
                        Payback:{" "}
                        {Number.isFinite(scenario.paybackMonths) ? `${scenario.paybackMonths.toFixed(1)}m` : "∞"}
                      </span>
                      <span className="text-stone-500">
                        Saved {new Date(scenario.savedAt).toLocaleString("en-NZ")}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Indian exporter directories</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              Use these council/marketplace directories to find verifiable suppliers per cluster.
              Verify IEC and GST separately before payment.
            </p>
            <div className="mt-4 space-y-3">
              {exporterDirectories.slice(0, 6).map((entry) => (
                <a
                  key={entry.id}
                  href={entry.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl bg-stone-50 p-3 text-sm transition hover:bg-amber-50 focus:outline-none focus:ring-4 focus:ring-amber-700/15"
                >
                  <span className="font-medium text-stone-950">{entry.councilName}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.18em] text-stone-500">
                    {entry.cluster.replaceAll("-", " ")} · {entry.accessModel.replaceAll("_", " ")}
                  </span>
                  <span className="mt-2 block text-xs leading-5 text-stone-600">{entry.notes}</span>
                </a>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Compare shortlist</h2>
            <div className="mt-4 space-y-3">
              {comparisonProducts.length === 0 ? (
                <p className="text-sm leading-6 text-stone-600">
                  Add up to four products to compare score, risk, duty, and moat.
                </p>
              ) : (
                comparisonProducts.map((product) => (
                  <div key={product.id} className="rounded-2xl bg-stone-50 p-3">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium text-stone-950">{product.name}</p>
                      <span className="font-semibold text-forest">
                        {product.overallScore.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone-500">
                      {product.riskLevel} risk · {formatPercent(product.currentDutyRate)} current duty
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
            <h2 className="text-xl font-semibold tracking-tight">Source refresh</h2>
            <div className="mt-4 space-y-3">
              {sourceAging.slice(0, 6).map((source) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl bg-stone-50 p-3 text-sm transition hover:bg-amber-50 focus:outline-none focus:ring-4 focus:ring-amber-700/15"
                >
                  <span className="font-medium text-stone-950">{source.title}</span>
                  <span className="mt-1 block text-xs capitalize text-stone-500">
                    {source.status} · verified {source.lastVerified}
                  </span>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm">
      <p className="text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm text-ink-muted">{label}</p>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-parchment/40 p-3">
      <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}

function FactDark({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-white/50">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}

function Filter({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full rounded-full border border-ink/12 bg-canvas px-4 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/20"
      >
        {children}
      </select>
    </label>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  integer = false,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  integer?: boolean;
}) {
  return (
    <label className="space-y-2">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
        {label}
      </span>
      <input
        type="number"
        min={min}
        value={value}
        onChange={(event) => {
          const nextValue = Number(event.target.value);

          if (!Number.isFinite(nextValue)) {
            return;
          }

          const clampedValue = Math.max(min, nextValue);
          onChange(integer ? Math.round(clampedValue) : clampedValue);
        }}
        className="h-11 w-full rounded-full border border-ink/12 bg-canvas px-4 text-sm outline-none transition focus:border-forest focus:ring-4 focus:ring-forest/20"
      />
    </label>
  );
}
