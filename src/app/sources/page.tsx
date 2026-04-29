import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Sources & disclaimers — verification contract",
  description:
    "Where linked references originate, refresh discipline, independence of modelling assumptions — and boundaries of this India–NZ import screening workspace.",
};

export default function SourcesPage() {
  return (
    <DocPage
      kicker="Integrity & citations"
      title="Sources, refresh discipline, and what this workspace promises"
      description="The product catalogue embeds citations and external pointers so you never mistake embedded assumptions for statutes. Maintaining disciplined upgrade against official portals is part of importer hygiene — mirrored here rhetorically, not mechanically automated on every keystroke unless connected APIs exist."
    >
      <PurposeSection
        title="Primary reference layering"
        purpose={
          <>
            High-level dashboards surface MFAT-backed FTA status snapshots, Customs tariff lookup
            flows, Stats NZ directional trade aggregates, MPI biosecurity explainer arcs, INR/NZD FX
            baselines contextualised historically — distilled for orientation, mirrored as linked
            entries when present in seeded reference tables.
          </>
        }
        value={
          <>
            You escalate from narrative insight to verifying primary material with traceable paths,
            instead of orphaned figures floating in spreadsheets.
          </>
        }
      />

      <PurposeSection
        title="What remains explicitly modelled (not polled live globally)"
        purpose={
          <>
            Typical India ex-factory costing bands, placeholder HS tariff branches for prototypes,
            shelf price heuristics referencing category-level retail scans — flagged as calibrated
            assumptions pending PO-backed quotes replacing them.
          </>
        }
        value={
          <>
            Transparent scaffolding you replace rather than unknowingly trusting as audited financial
            statements.
          </>
        }
      />

      <PurposeSection
        title="Competitors & SERP-augmentation responsibilities"
        purpose={
          <>
            When competitor search runs (e.g. via API), results are a quick snapshot — ranking and
            results vary by query and may not match your pack size or channel. Treat as orientation,
            not proof of exclusivity or a clean market nationwide.
          </>
        }
        value={
          <>
            Faster framing before retailer conversations; still sanity-check bricks-and-mortar and
            catalogue pricing where channels differ from search results alone.
          </>
        }
      />

      <PurposeSection
        title="Legal & fiduciary boundaries — non exhaustive"
        purpose={
          <>
            This interface does not provide regulated legal classifications, tariff rulings binding
            Customs, MPI product authorisations or Food Act conformity decisions, taxation positions,
            or investment advice suited to jurisdictional structuring for your entity specifics.
          </>
        }
        value={
          <>
            Keeps boundaries obvious: briefing material for brokers and advisers who sign off on your
            real filings — not substitutes for signed advice tied to your entity and SKU.
          </>
        }
      />

      <section className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm md:p-8">
        <h2 className="text-xl font-semibold tracking-tight">Practical verification cadence</h2>
        <p className="mt-3 text-sm leading-7 text-ink-muted">
          Before scaling order size or SKU breadth: reconfirm HS lines with tariff schedule updates;
          rerun MPI directives / IHS notices pertinent to substrates; refresh FX midpoint sensibly;
          request manufacturer updates if chemistry or packaging materially shifts since prior border
          clearances precedent you relied upon informally anecdotal elsewhere.
        </p>
      </section>

      <p className="text-center">
        <Link href="/" className="inline-flex rounded-full border border-forest/40 px-5 py-2.5 text-sm font-medium text-forest transition hover:bg-forest hover:text-white">
          Return to Dashboard
        </Link>
      </p>
    </DocPage>
  );
}
