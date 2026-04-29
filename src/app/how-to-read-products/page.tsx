import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "How to read scores, decisions & calculators",
  description:
    "What overall scores mean, decoding pursue vs sample_only vs needs_mpi_check, risk levels, calculators, and evidence tiers — purpose and limits.",
};

export default function HowToReadProductsPage() {
  return (
    <DocPage
      kicker="Interpretation"
      title="How to read product scores, decisions, and calculators"
      description="The dashboard uses shorthand labels so you can sort quickly. Each label encodes assumed evidence strength and procedural difficulty — not a promise of approval or profitability. Use this page to interpret what you see without over-reading a single decimal."
    >
      <PurposeSection
        title="Overall score (weighted screening rank)"
        purpose={
          <>
            Behind each SKU is a scoring model that folds in margin space, compliance load,
            sourcing realism, positioning, and comparable demand proxies. Implementation lives in code
            as a transparent rubric — it is optimised for comparative ranking inside this dataset, not
            for forecasting GMV or EBITDA.
          </>
        }
        value={
          <>
            You can trust relative ordering more than absolute levels — e.g. &ldquo;these six float
            above the median for story + procedural fit.&rdquo; Re-run sensitivities whenever INR,
            freight, or shelf price assumptions move materially.
          </>
        }
      />

      <PurposeSection
        title="Decision labels — pursue / sample_only / needs_mpi_check / rejects"
        purpose={
          <>
            These encode the tool’s pragmatic posture after blending risk and upside: full pursuit,
            constrained trial, regulatory path-first, pause, or escalate to specialist review. Food,
            botanicals, and wood-heavy SKUs disproportionately trigger MPI or expert gates because NZ
            import reality is gated there more often than on generic HS duty alone.
          </>
        }
        value={
          <>
            You instantly see operating mode per SKU instead of burying judgement in prose. Labels
            are not approvals — MPI and customs outcomes remain case-specific — but they steer your
            next phone call correctly.
          </>
        }
      />

      <PurposeSection
        title="Risk level badge (low / medium / high)"
        purpose={
          <>
            Operational and compliance volatility: variability in tariff treatment, spoilage /
            rework risk, biosafety sensitivities, or category enforcement exposure. Higher risk SKUs
            often warrant smaller first orders — not automatic rejection.
          </>
        }
        value={
          <>
            Pair risk with landed cost sliders: fragile margin + high procedural risk compounds cash
            risk; low risk + workable margin warrants faster sampling loops.
          </>
        }
      />

      <PurposeSection
        title="Landed cost, contribution margin & business calculators"
        purpose={
          <>
            Landed-cost blocks translate unit economics from India supplier basis through freight,
            insurance, indicative duty, GST treatment assumptions, into an approximate contribution
            margin versus a benchmark NZ sell price band. Separate sections extend to viability,
            reorder, cash conversion stress — textbook models with editable inputs reflecting your lane.
          </>
        }
        value={
          <>
            You quantify whether a SKU dies on freight-heavy economics before brand work begins, and
            whether working capital timelines fit your treasury. Negative margin under baseline
            inputs is informative — tighten supplier term, freight mode, bundle, or price before
            dismissing outright.
          </>
        }
      />

      <PurposeSection
        title="Evidence & gaps overlays"
        purpose={
          <>
            Per-product overlays list what is modelled assumption versus what must become broker /
            invoice truth: HS fidelity, NZ retail pricing bands, competitor depth, FX stress points.
          </>
        }
        value={
          <>
            You arrive at third-party validators with crisp questions (“confirm HS subdivision for
            this composition”) instead of exploratory threads that burn billable hours.
          </>
        }
      />

      <p className="text-center">
        <Link href="/guide" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
          ← Start here overview
        </Link>
      </p>
    </DocPage>
  );
}
