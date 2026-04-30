import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "NZ import rules: MPI, tariffs, GST for India-origin goods",
  description:
    "Why MPI, Food Act, indicative duties and FTA placeholders sit beside each product importing from India to New Zealand.",
};

export default function NzImportRulesPage() {
  return (
    <DocPage
      kicker="New Zealand rules & trade"
      title="Why compliance and tariff cues sit beside every product"
      description="Lawful NZ imports hinge on tariff classification timing, plus biosecurity and food regimes on many naturals and finished goods. Those layers usually kill naive trials before storytelling does, so the tool foregrounds MPI, indicative duties, and GST posture instead of burying them under brand copy."
    >
      <PurposeSection
        title="MPI, biosecurity, regulated naturals"
        purpose={
          <>
            Many artisan or botanical India-origin SKUs touch fibres, untreated wood, porous packaging,
            plant inclusions, or packaged foods. MPI publishes pathways and inspections that can erase
            margin even when tariff alone looks forgiving.
          </>
        }
        value={
          <>
            You split SKUs worth MPI-ready spend (registration, labeling, certs) early from parked ideas
            still missing sanitary or species documentation credible for inspectors.
          </>
        }
      />

      <PurposeSection
        title="Tariffs: current schedule versus future preferential modelling"
        purpose={
          <>
            Calculators expose illustrative percentages under today’s classification and optional lower-duty
            slots consistent with contemplated NZ dialogue. Anything preferential stays hypothetical until
            schedules and rules-of-origin language match your SKU and importer structure.
          </>
        }
        value={
          <>
            Scenario math supports conversations about patience versus speed (if concessions land, approximate
            margin lift per unit) before politics locks.
          </>
        }
      />

      <PurposeSection
        title="GST registration and cash timing around imports"
        purpose={
          <>
            Casual tests differ structurally from repeatable retail inside an NZ Ltd. Recoverable import GST,
            registration thresholds, and cash timing reshape whether a SKU can replenish without choking cash.
          </>
        }
        value={
          <>
            You model treasury alongside margin: thresholds and border GST behave before resale, not only on a
            pro-forma P&amp;L.
          </>
        }
      />

      <PurposeSection
        title="Safety, electricity, cosmetics, therapeutic edges"
        purpose={
          <>
            Powered goods, implied therapeutic claims, and certain formulations pull regimes beyond MPI
            (electricity safety, Cosmetics Group Standards, supplementary classifications). Screening labels aim
            to flag escalation timing before irreversible branding or channel spend anchors.
          </>
        }
        value={
          <>
            Fewer abrupt pivots driven by realising regulatory class after launch narratives harden.
          </>
        }
      />

      <p className="rounded-2xl bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950 ring-1 ring-amber-200">
        Guidance changes. Tie live decisions to{" "}
        <strong>NZ Customs classifications for exact composition</strong>, MPI Food Act placements for packaged
        goods headed to your channel, manufacturers’ attestations that match NZ marketing claims on-pack. Use
        this workspace alongside those sources, never as screenshots standing alone at the border.
      </p>

      <p className="text-center">
        <Link href="/sources" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
          Official sources catalogue →
        </Link>
      </p>
    </DocPage>
  );
}
