import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getBrandPlaysForProduct,
  getComplianceForProduct,
  getMarketBenchmarkForProduct,
  sustainabilityProofFields,
} from "@/data/deep-research";
import {
  calculateLaunchBudget,
  calculateMoqBreakEven,
  calculateUnitEconomics,
} from "@/lib/business-calculators";
import { calculateLandedCost, calculateLandedCostSensitivity, formatCurrency, formatPercent } from "@/lib/costing";
import { getProduct, getProducts, getSourcesForProduct } from "@/lib/db";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getProducts().map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: `${product.name} | India–NZ import screening`,
    description: `Screening dossier for ${product.name}: indicative tariff and FTA scaffolding, landed cost models, NZ compliance cues, shelf competition badges. Screening only.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  const sources = getSourcesForProduct(product);
  const complianceGates = getComplianceForProduct(product.category, product.family);
  const benchmark = getMarketBenchmarkForProduct(product.category, product.family);
  const brandPlays = getBrandPlaysForProduct(product.category, product.family);
  const currentScenario = calculateLandedCost({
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
  const futureScenario = calculateLandedCost({
    unitCostNzd: product.estimatedUnitCostNzd,
    quantity: 120,
    freightNzd: product.riskLevel === "high" ? 420 : 260,
    insuranceNzd: 35,
    brokerFeeNzd: 160,
    localDeliveryNzd: 80,
    otherCostsNzd: 60,
    dutyRate: product.futureFtaDutyRate,
    sellPriceNzd: product.estimatedSellPriceNzd,
    mode: "air",
    collectLowValueGst: false,
    collectLowValueDuty: false,
    sellPriceIncludesGst: true,
    importGstRecoverable: true,
  });
  const landedSensitivity = calculateLandedCostSensitivity({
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
    landedUnitCostNzd: currentScenario.landedUnitNzd,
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
    landedUnitCostNzd: currentScenario.landedUnitNzd,
    sampleCostNzd: 250,
    testingCostNzd: 300,
    setupCostNzd: 400,
    creativeCostNzd: 500,
    initialAdsNzd: 700,
    toolsAndOpsNzd: 150,
    bufferRate: 0.15,
  });
  const moqBreakEven = calculateMoqBreakEven(
    120,
    product.estimatedSellPriceNzd,
    unitEconomics.contributionMarginNzd,
    2300,
  );

  return (
    <main className="min-h-screen min-w-0 bg-canvas px-4 py-8 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl min-w-0">
        <Link
          href="/"
          className="inline-flex rounded-full border border-ink/10 bg-surface px-4 py-2 text-sm font-medium text-forest shadow-sm transition hover:bg-parchment/60 focus:outline-none focus:ring-4 focus:ring-forest/25"
        >
          Back to dashboard
        </Link>

        <header className="mt-8 rounded-3xl bg-forest p-6 text-stone-50 shadow-lg shadow-stone-950/20 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-stone-50/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-100">
              {product.category}
            </span>
            <span className="rounded-full bg-stone-50/10 px-3 py-1 text-xs font-semibold capitalize text-stone-100">
              {product.riskLevel} risk
            </span>
            <span className="rounded-full bg-stone-50/10 px-3 py-1 text-xs font-semibold text-stone-100">
              HS confidence {product.hsConfidence}/5
            </span>
          </div>
          <h1 className="mt-5 break-words text-3xl font-semibold tracking-[-0.04em] xl:text-6xl">
            {product.name}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-stone-200">
            {product.moatAngle}
          </p>
        </header>

        <section className="mt-6 grid gap-5 md:grid-cols-4">
          <Metric label="Overall score" value={product.overallScore.toFixed(1)} />
          <Metric label="Current duty" value={formatPercent(product.currentDutyRate)} />
          <Metric label="Future FTA duty" value={formatPercent(product.futureFtaDutyRate)} />
          <Metric label="Assumed sell price" value={formatCurrency(product.estimatedSellPriceNzd)} />
        </section>

        <section className="mt-6 grid gap-5 xl:grid-cols-[1fr_0.8fr]">
          <div className="space-y-5">
            <Panel title="Import notes">
              <dl className="grid gap-4 sm:grid-cols-2">
                <Detail label="India ITC-HS candidate" value={product.hsCodeIndia} />
                <Detail label="NZ HS candidate" value={product.hsCodeNz} />
                <Detail label="Buyer" value={product.buyerPersona} />
                <Detail label="Use case" value={product.intendedUse} />
              </dl>
              <div className="mt-5 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                <strong>Compliance note:</strong> {product.complianceNote}
              </div>
              <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
                <strong>FTA note:</strong> {product.ftaNote}
              </div>
            </Panel>

            {product.chinaPerspective ? (
              <Panel title="India versus China positioning (NZ shelves)">
                <p className="text-sm leading-6 text-stone-600">
                  China origin lines often dominate cheap stamped gear, textiles, and LED trims under the
                  in-force NZ China agreement. Matching tariff tiers alone seldom rescues interchangeability,
                  which is why each seed row records structural pressure versus whether India-origin proof still
                  defends shelf price here.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                      product.chinaPerspective.chinaStructuralPressure === "high"
                        ? "bg-rose-100 text-rose-950 ring-rose-200"
                        : product.chinaPerspective.chinaStructuralPressure === "medium"
                          ? "bg-amber-100 text-amber-950 ring-amber-200"
                          : "bg-emerald-100 text-emerald-950 ring-emerald-200"
                    }`}
                  >
                    China shelf pressure · {product.chinaPerspective.chinaStructuralPressure}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                      product.chinaPerspective.resilienceVsChina === "strong"
                        ? "bg-emerald-100 text-emerald-950 ring-emerald-200"
                        : product.chinaPerspective.resilienceVsChina === "moderate"
                          ? "bg-sky-100 text-sky-950 ring-sky-200"
                          : "bg-stone-200 text-stone-900 ring-stone-300"
                    }`}
                  >
                    India edge · {product.chinaPerspective.resilienceVsChina}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                      product.chinaPerspective.canWinDespiteChinaShelf
                        ? "bg-emerald-50 text-emerald-950 ring-emerald-400"
                        : "bg-rose-50 text-rose-950 ring-rose-300"
                    }`}
                  >
                    NZ shelf vs China alternates ·{" "}
                    {product.chinaPerspective.canWinDespiteChinaShelf ? "Plausible" : "Needs pivot"}
                  </span>
                </div>
                <dl className="mt-5 grid gap-4 text-sm text-stone-700 md:grid-cols-3">
                  <Detail label="China angle" value={product.chinaPerspective.chinaAngle} />
                  <Detail label="Indian differentiator" value={product.chinaPerspective.indiaDifferentiator} />
                  <Detail label="NZ domestic gap" value={product.chinaPerspective.nzSupplyGap} />
                </dl>
                <div className="mt-5 rounded-2xl bg-stone-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                    Preconditions if you insist on this SKU
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-stone-700">
                    {product.chinaPerspective.winConditions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </Panel>
            ) : null}

            <Panel title="Channels and supplier search">
              <div className="grid gap-5 sm:grid-cols-2">
                <TagList label="Channels" items={product.marketChannels} />
                <TagList label="Supplier search terms" items={product.supplierSearchKeywords} />
              </div>
            </Panel>

            <Panel title="Deep compliance overlay">
              <div className="space-y-3">
                {complianceGates.map((gate) => (
                  <div key={gate.id} className="rounded-2xl bg-stone-50 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-stone-950">{gate.category}</p>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-stone-600">
                        {gate.regulator}
                      </span>
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-950">
                        {gate.refreshCadence.replaceAll("_", " ")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{gate.trigger}</p>
                    <ul className="mt-3 grid gap-2 text-sm text-stone-700 sm:grid-cols-2">
                      {gate.requiredEvidence.slice(0, 4).map((item) => (
                        <li key={item} className="rounded-xl bg-white px-3 py-2">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Panel>

            {benchmark ? (
              <Panel title="NZ pricing benchmark">
                <div className="grid gap-3 sm:grid-cols-3">
                  <Metric label="Entry" value={formatCurrency(benchmark.lowPriceNzd)} />
                  <Metric label="Core" value={formatCurrency(benchmark.corePriceNzd)} />
                  <Metric label="Premium" value={formatCurrency(benchmark.premiumPriceNzd)} />
                </div>
                <p className="mt-4 text-sm leading-6 text-stone-600">{benchmark.repricingRule}</p>
                <div className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">
                  {benchmark.marginImplication}
                </div>
              </Panel>
            ) : null}

            {product.analysis ? (
              <Panel title="Robustness overlay">
                <p className="text-sm leading-6 text-stone-600">
                  Freight sensitivity is{" "}
                  <strong className="text-stone-900">{product.analysis.freightSensitivity}</strong>, rules
                  of origin complexity{" "}
                  <strong className="text-stone-900">
                    {product.analysis.rulesOfOriginComplexity}
                  </strong>
                  , and typical India → NZ production plus ocean/air band is{" "}
                  <strong className="text-stone-900">
                    {product.analysis.typicalLeadTimeDays.low}–
                    {product.analysis.typicalLeadTimeDays.high} days
                  </strong>{" "}
                  before local delivery.
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                  Key risks
                </p>
                <ul className="mt-2 grid list-disc gap-2 pl-4 text-sm text-stone-700">
                  {product.analysis.keyRisks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-4 rounded-2xl bg-stone-50 p-4 text-sm leading-6 text-stone-600">
                  {product.analysis.scenarioStressHints.slice(0, 3).map((hint) => (
                    <p key={hint} className="mt-2 first:mt-0">
                      {hint}
                    </p>
                  ))}
                </div>
              </Panel>
            ) : null}

            <Panel title="Source evidence">
              <div className="space-y-3">
                {sources.map((source) => (
                  <a
                    key={source.id}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-2xl bg-stone-50 p-4 transition hover:bg-amber-50 focus:outline-none focus:ring-4 focus:ring-amber-700/15"
                  >
                    <span className="font-medium text-stone-950">{source.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-stone-600">
                      {source.claim}
                    </span>
                    <span className="mt-2 block text-xs uppercase tracking-[0.18em] text-stone-500">
                      Verified {source.lastVerified}
                    </span>
                  </a>
                ))}
              </div>
            </Panel>
          </div>

          <aside className="space-y-5">
            <Panel title="Scenario comparison">
              <div className="space-y-4">
                <ScenarioCard
                  label="Current applied duty"
                  landedUnit={currentScenario.landedUnitNzd}
                  margin={currentScenario.grossMarginPct}
                  duty={currentScenario.dutyNzd}
                  gst={currentScenario.gstNzd}
                />
                <ScenarioCard
                  label="Future FTA assumption"
                  landedUnit={futureScenario.landedUnitNzd}
                  margin={futureScenario.grossMarginPct}
                  duty={futureScenario.dutyNzd}
                  gst={futureScenario.gstNzd}
                />
              </div>
            </Panel>

            <Panel title="Landed unit shocks (baseline scenario)">
              <p className="text-xs leading-5 text-stone-500">
                Matches the “current applied duty” inputs: 120 units, air, brokered import. Shocks are
                fixed deltas for screening — not a distribution.
              </p>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[260px] text-left text-xs text-stone-700">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-500">
                      <th className="py-2 pr-2 font-medium">Scenario</th>
                      <th className="py-2 pr-2 font-medium">Landed unit</th>
                      <th className="py-2 font-medium">Δ vs base</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-stone-100">
                      <td className="py-2 pr-2 font-medium text-stone-900">Base</td>
                      <td className="py-2 pr-2">
                        {formatCurrency(landedSensitivity.base.landedUnitNzd)}
                      </td>
                      <td className="py-2">—</td>
                    </tr>
                    {landedSensitivity.rows.map((row) => (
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
            </Panel>

            <Panel title="Risk shape">
              <ScoreBar label="Compliance simplicity" value={6 - product.complianceRisk} />
              <ScoreBar label="Biosecurity simplicity" value={6 - product.biosecurityRisk} />
              <ScoreBar label="Shipping robustness" value={product.shippingScore} />
              <ScoreBar label="Sustainability moat" value={product.sustainabilityScore} />
              <ScoreBar label="Marketing fit" value={product.marketingFitScore} />
            </Panel>

            <Panel title="Business viability snapshot">
              <div className="grid gap-3">
                <Metric
                  label="Contribution margin"
                  value={formatCurrency(unitEconomics.contributionMarginNzd)}
                />
                <Metric label="Max CAC" value={formatCurrency(unitEconomics.maxCacNzd)} />
                <Metric
                  label="Break-even ROAS"
                  value={
                    Number.isFinite(unitEconomics.breakEvenRoas)
                      ? `${unitEconomics.breakEvenRoas.toFixed(1)}x`
                      : "No break-even"
                  }
                />
                <Metric
                  label="Launch cash"
                  value={formatCurrency(launchBudget.totalLaunchCashNzd)}
                />
                <Metric
                  label="Fixed-cost break-even"
                  value={
                    Number.isFinite(moqBreakEven.breakEvenUnits)
                      ? `${moqBreakEven.breakEvenUnits} units`
                      : "No break-even"
                  }
                />
              </div>
            </Panel>

            <Panel title="Brand plays">
              <div className="space-y-4">
                {brandPlays.slice(0, 3).map((play) => (
                  <div key={play.id} className="rounded-2xl bg-stone-50 p-4">
                    <p className="font-semibold text-stone-950">{play.title}</p>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{play.jobToBeDone}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                      Packaging
                    </p>
                    <p className="mt-1 text-sm text-stone-700">{play.packagingIdea}</p>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel title="Sustainability proof fields">
              <div className="flex flex-wrap gap-2">
                {sustainabilityProofFields.slice(0, 12).map((field) => (
                  <span key={field} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700">
                    {field}
                  </span>
                ))}
              </div>
            </Panel>
          </aside>
        </section>
      </div>
    </main>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-ink/10 bg-surface p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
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

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">{label}</dt>
      <dd className="mt-1 font-medium text-stone-950">{value}</dd>
    </div>
  );
}

function TagList({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-700">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ScenarioCard({
  label,
  landedUnit,
  margin,
  duty,
  gst,
}: {
  label: string;
  landedUnit: number;
  margin: number;
  duty: number;
  gst: number;
}) {
  return (
    <div className="rounded-[1.5rem] bg-stone-50 p-4">
      <p className="text-sm font-medium text-stone-600">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-emerald-900">{formatCurrency(landedUnit)}</p>
      <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
        <Detail label="Margin ex GST" value={formatPercent(margin)} />
        <Detail label="Duty" value={formatCurrency(duty)} />
        <Detail label="Import GST cash" value={formatCurrency(gst)} />
      </div>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-stone-700">{label}</span>
        <span className="text-stone-500">{value}/5</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-stone-100">
        <div
          className="h-2 rounded-full bg-emerald-800"
          style={{ width: `${Math.max(0, Math.min(100, value * 20))}%` }}
        />
      </div>
    </div>
  );
}
