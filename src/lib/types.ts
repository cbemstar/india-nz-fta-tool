export type SourceType = "official_nz" | "official_india" | "market_signal" | "working_note";

export type FtaReadiness =
  | "future_ready"
  | "already_low_tariff"
  | "not_recommended";

export type RiskLevel = "low" | "medium" | "high";

export type Decision =
  | "pursue"
  | "sample_only"
  | "needs_broker_check"
  | "needs_mpi_check"
  | "needs_expert_check"
  | "reject_for_now";

export type TransportMode = "air" | "sea" | "mail";

export interface SourceReference {
  id: string;
  title: string;
  url: string;
  sourceType: SourceType;
  claim: string;
  lastVerified: string;
}

export type EvidenceTier = "quoted" | "bench_synced" | "modelled_assumption";

/** How hard China’s scale + NZ–China FTA makes “commodity” competition. */
export type StructuralPressureFromChina = "high" | "medium" | "low";

/** Whether India can still win on story, ritual demand, or regulated origin — not margin alone. */
export type ResilienceVsChinaStrength = "strong" | "moderate" | "weak";

export interface ProductChinaPerspective {
  chinaStructuralPressure: StructuralPressureFromChina;
  resilienceVsChina: ResilienceVsChinaStrength;
  chinaAngle: string;
  indiaDifferentiator: string;
  nzSupplyGap: string;
  canWinDespiteChinaShelf: boolean;
  winConditions: string[];
}

export interface ProductAnalysisOverlay {
  freightSensitivity: "low" | "medium" | "high";
  rulesOfOriginComplexity: "low" | "medium" | "high";
  typicalLeadTimeDays: { low: number; high: number };
  dataGaps: string[];
  verificationPriorities: string[];
  serpQueryTemplates: string[];
  keyRisks: string[];
  evidenceNotes: {
    hsCodes: EvidenceTier;
    dutyRates: EvidenceTier;
    nzPricing: EvidenceTier;
    indiaCosts: EvidenceTier;
  };
  scenarioStressHints: string[];
  nzImportChecklist: string[];
  methodologyBlurb: string;
}

export interface ProductCandidate {
  id: string;
  name: string;
  category: string;
  family: string;
  materials: string[];
  intendedUse: string;
  buyerPersona: string;
  hsCodeIndia: string;
  hsCodeNz: string;
  hsConfidence: number;
  currentDutyRate: number;
  futureFtaDutyRate: number;
  ftaReadiness: FtaReadiness;
  ftaNote: string;
  biosecurityRisk: number;
  complianceRisk: number;
  marginScore: number;
  shippingScore: number;
  supplierScore: number;
  demandScore: number;
  competitionScore: number;
  sustainabilityScore: number;
  marketingFitScore: number;
  founderFitScore: number;
  riskLevel: RiskLevel;
  decision: Decision;
  complianceNote: string;
  moatAngle: string;
  marketChannels: string[];
  supplierSearchKeywords: string[];
  sourceIds: string[];
  estimatedUnitCostNzd: number;
  estimatedSellPriceNzd: number;
  /** Merged at DB read time from analysis-layers — not stored in SQLite. */
  analysis?: ProductAnalysisOverlay;
  /** India vs China positioning — merged at DB read time — not stored in SQLite. */
  chinaPerspective?: ProductChinaPerspective;
}

export interface CostScenarioInput {
  unitCostNzd: number;
  quantity: number;
  freightNzd: number;
  insuranceNzd: number;
  brokerFeeNzd: number;
  localDeliveryNzd: number;
  otherCostsNzd: number;
  dutyRate: number;
  sellPriceNzd: number;
  mode: TransportMode;
  /** Deprecated compatibility flag. Prefer collectLowValueGst/collectLowValueDuty. */
  collectUnderThreshold?: boolean;
  collectLowValueGst?: boolean;
  collectLowValueDuty?: boolean;
  sellPriceIncludesGst?: boolean;
  importGstRecoverable?: boolean;
}

export interface CostScenarioResult {
  customsValueNzd: number;
  dutyNzd: number;
  gstNzd: number;
  levyGstNzd: number;
  levyNzd: number;
  landedTotalNzd: number;
  cashOutlayNzd: number;
  landedUnitNzd: number;
  revenueNzd: number;
  sellPriceExGstNzd: number;
  nonRecoverableGstNzd: number;
  recoverableGstNzd: number;
  grossProfitNzd: number;
  grossMarginPct: number;
}
