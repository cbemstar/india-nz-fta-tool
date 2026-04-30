import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "How to read scores, decisions, and calculators",
  description:
    "Overall scores, pursuit labels, risk badges, calculators, evidence tiers on the India–NZ import tool: screening intent only, limits of each figure.",
};

export default function HowToReadProductsPage() {
  return (
    <DocPage
      kicker="Interpretation"
      title="How to read scores, decisions, and calculators"
      description="Dashboard labels keep sorting fast. They encode procedural difficulty and indicative evidence strength inside this workbook, not a promise of Customs approval or profit. Use this page to calibrate reads so a single decimal or badge does not do too much work."
    >
      <PurposeSection
        title="Overall score (comparative rank inside this catalogue)"
        purpose={
          <>
            Each SKU inherits a weighted score from margin space, compliance load, sourcing realism,
            positioning, and simple demand proxies. The rubric lives in source code so you can audit it:
            usefulness is comparative ranking inside this seeded set, not a GMV forecast.
          </>
        }
        value={
          <>
            Trust sorting more than absolute level. Example framing: roughly which six ideas sit above
            median story and procedural fit together. Refresh sensitivities whenever INR, freight mode, or
            shelf price drift meaningfully.
          </>
        }
      />

      <PurposeSection
        title="Decision labels: pursue, sample only, regulator gates, rejects"
        purpose={
          <>
            Labels merge upside and procedural drag into a pragmatic next step posture: pursue, constrain to
            trial, resolve MPI/broker pathways first, pause, or send to specialist review. Foods,
            botanicals, and woody goods hit MPI-heavy outcomes more often than generic HS-duty-only SKUs
            because that matches common NZ friction.
          </>
        }
        value={
          <>
            You infer operating stance per SKU without hunting through prose every time. They are never
            approvals; they aim your next broker or MPI conversation at the correct risk.
          </>
        }
      />

      <PurposeSection
        title="Risk badges: low / medium / high"
        purpose={
          <>
            Volatility envelope: indicative tariff drift, rework or spoil exposure, biosafety sensitivities,
            or category-enforcement glare. Higher risk often suggests smaller pilots, not automatic drop.
          </>
        }
        value={
          <>
            Stack risk beside landed-cost stress: brittle margin plus heavy procedure raises cash-at-risk.
            Comfortable margin plus low procedure supports faster sampling cycles.
          </>
        }
      />

      <PurposeSection
        title="Landed cost, contribution margin, and business calculators"
        purpose={
          <>
            Landed cost walks India supplier pricing through freight, insurance, illustrative duty paths,
            GST modelling assumptions to an approximate contribution margin against a seeded NZ shelf band.
            Later blocks extend to launch runway, reorder, conversion cycle stress. Textbook scaffolding with
            editable inputs pegged to your lane.
          </>
        }
        value={
          <>
            You spot freight-heavy SKU death early, and decide whether treasury timelines tolerate the model
            before brand spend. Negative margin under honest inputs signals tighten supplier term, freight
            mode, bundle shape, or price before discarding the idea outright.
          </>
        }
      />

      <PurposeSection
        title="Evidence overlays and gap lists"
        purpose={
          <>
            Per SKU overlays distinguish model guesses from facts you must chase: HS fidelity, NZ retail bands,
            competitor snapshots, FX stress breakpoints.
          </>
        }
        value={
          <>
            Third-party validators hear crisp asks (confirm HS subdivision for this composition batch) fewer
            than open-ended hunts that burn billables.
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
