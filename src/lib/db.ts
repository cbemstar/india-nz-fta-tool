import Database from "better-sqlite3";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { getChinaPerspectiveForProduct } from "@/data/china-competition-layer";
import { getAnalysisOverlayForProduct } from "@/data/analysis-layers";
import { deepResearchSources } from "@/data/deep-research";
import { officialSources, productCandidates } from "@/data/seed";
import { scoreProduct } from "@/lib/costing";
import type { ProductCandidate, SourceReference } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "import-opportunities.sqlite");
const schemaPath = path.join(process.cwd(), "src", "lib", "schema.sql");

interface ProductRow {
  id: string;
  name: string;
  category: string;
  family: string;
  materials: string;
  intended_use: string;
  buyer_persona: string;
  hs_code_india: string;
  hs_code_nz: string;
  hs_confidence: number;
  current_duty_rate: number;
  future_fta_duty_rate: number;
  fta_readiness: ProductCandidate["ftaReadiness"];
  fta_note: string;
  biosecurity_risk: number;
  compliance_risk: number;
  margin_score: number;
  shipping_score: number;
  supplier_score: number;
  demand_score: number;
  competition_score: number;
  sustainability_score: number;
  marketing_fit_score: number;
  founder_fit_score: number;
  risk_level: ProductCandidate["riskLevel"];
  decision: ProductCandidate["decision"];
  compliance_note: string;
  moat_angle: string;
  market_channels: string;
  supplier_search_keywords: string;
  source_ids: string;
  estimated_unit_cost_nzd: number;
  estimated_sell_price_nzd: number;
  overall_score: number;
}

let db: Database.Database | null = null;

function openDb() {
  if (!db) {
    if (!existsSync(dataDir)) {
      mkdirSync(dataDir, { recursive: true });
    }

    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    initializeDatabase(db);
  }

  return db;
}

function initializeDatabase(database: Database.Database) {
  const schema = readFileSync(schemaPath, "utf8");
  database.exec(schema);

  const productCount = database.prepare("select count(*) as count from products").get() as {
    count: number;
  };

  if (productCount.count === 0) {
    seedDatabase(database);
  }
}

export function seedDatabase(database = openDb()) {
  const insertSource = database.prepare(`
    insert or replace into sources (id, title, url, source_type, claim, last_verified)
    values (@id, @title, @url, @sourceType, @claim, @lastVerified)
  `);

  const insertProduct = database.prepare(`
    insert or replace into products (
      id, name, category, family, materials, intended_use, buyer_persona,
      hs_code_india, hs_code_nz, hs_confidence, current_duty_rate, future_fta_duty_rate,
      fta_readiness, fta_note, biosecurity_risk, compliance_risk, margin_score,
      shipping_score, supplier_score, demand_score, competition_score, sustainability_score,
      marketing_fit_score, founder_fit_score, risk_level, decision, compliance_note,
      moat_angle, market_channels, supplier_search_keywords, source_ids,
      estimated_unit_cost_nzd, estimated_sell_price_nzd, overall_score
    )
    values (
      @id, @name, @category, @family, @materials, @intendedUse, @buyerPersona,
      @hsCodeIndia, @hsCodeNz, @hsConfidence, @currentDutyRate, @futureFtaDutyRate,
      @ftaReadiness, @ftaNote, @biosecurityRisk, @complianceRisk, @marginScore,
      @shippingScore, @supplierScore, @demandScore, @competitionScore, @sustainabilityScore,
      @marketingFitScore, @founderFitScore, @riskLevel, @decision, @complianceNote,
      @moatAngle, @marketChannels, @supplierSearchKeywords, @sourceIds,
      @estimatedUnitCostNzd, @estimatedSellPriceNzd, @overallScore
    )
  `);

  const transaction = database.transaction(() => {
    for (const source of [...officialSources, ...deepResearchSources]) {
      insertSource.run(source);
    }

    for (const product of productCandidates) {
      insertProduct.run({
        ...product,
        materials: JSON.stringify(product.materials),
        marketChannels: JSON.stringify(product.marketChannels),
        supplierSearchKeywords: JSON.stringify(product.supplierSearchKeywords),
        sourceIds: JSON.stringify(product.sourceIds),
        overallScore: scoreProduct(product),
      });
    }
  });

  transaction();
}

function mapProduct(row: ProductRow): ProductCandidate & { overallScore: number } {
  const product: ProductCandidate & { overallScore: number } = {
    id: row.id,
    name: row.name,
    category: row.category,
    family: row.family,
    intendedUse: row.intended_use,
    buyerPersona: row.buyer_persona,
    hsCodeIndia: row.hs_code_india,
    hsCodeNz: row.hs_code_nz,
    hsConfidence: row.hs_confidence,
    currentDutyRate: row.current_duty_rate,
    futureFtaDutyRate: row.future_fta_duty_rate,
    ftaReadiness: row.fta_readiness,
    ftaNote: row.fta_note,
    biosecurityRisk: row.biosecurity_risk,
    complianceRisk: row.compliance_risk,
    marginScore: row.margin_score,
    shippingScore: row.shipping_score,
    supplierScore: row.supplier_score,
    demandScore: row.demand_score,
    competitionScore: row.competition_score,
    sustainabilityScore: row.sustainability_score,
    marketingFitScore: row.marketing_fit_score,
    founderFitScore: row.founder_fit_score,
    riskLevel: row.risk_level,
    decision: row.decision,
    complianceNote: row.compliance_note,
    moatAngle: row.moat_angle,
    materials: JSON.parse(row.materials) as string[],
    marketChannels: JSON.parse(row.market_channels) as string[],
    supplierSearchKeywords: JSON.parse(row.supplier_search_keywords) as string[],
    sourceIds: JSON.parse(row.source_ids) as string[],
    estimatedUnitCostNzd: row.estimated_unit_cost_nzd,
    estimatedSellPriceNzd: row.estimated_sell_price_nzd,
    overallScore: row.overall_score,
    analysis: getAnalysisOverlayForProduct({
      id: row.id,
      name: row.name,
      category: row.category,
      family: row.family,
    }),
    chinaPerspective: getChinaPerspectiveForProduct({ id: row.id }),
  };

  return product;
}

export function getProducts() {
  const rows = openDb()
    .prepare("select * from products order by overall_score desc, name asc")
    .all() as ProductRow[];

  return rows.map(mapProduct);
}

export function getProduct(id: string) {
  const row = openDb().prepare("select * from products where id = ?").get(id) as
    | ProductRow
    | undefined;

  return row ? mapProduct(row) : null;
}

export function getSources() {
  return openDb()
    .prepare(
      "select id, title, url, source_type as sourceType, claim, last_verified as lastVerified from sources order by source_type, title",
    )
    .all() as SourceReference[];
}

export function getSourcesForProduct(product: ProductCandidate) {
  const sources = getSources();
  const sourceMap = new Map(sources.map((source) => [source.id, source]));

  return product.sourceIds
    .map((sourceId) => sourceMap.get(sourceId))
    .filter((source): source is SourceReference => Boolean(source));
}
