import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Sources and disclaimers | India–NZ import tool",
  description:
    "Citation layers, assumed versus verified data, competitor search limits, legal boundaries. How to refresh official NZ and India references while using this screening workspace.",
};

export default function SourcesPage() {
  return (
    <DocPage
      kicker="Integrity & citations"
      title="Sources, assumptions, and what we promise"
      description="Embedded links and citations are deliberate: you should always see whether a figure comes from an official portal snapshot, a model default, or supplier-style guesswork. Automated refresh only happens where a live API is wired; the rest is disciplined manual hygiene mirrored in copy, not magic sync on every keystroke."
    >
      <PurposeSection
        title="Where primary references show up"
        purpose={
          <>
            The seeded catalogue and dashboard point to MFAT trade notes, NZ Customs tariff lookups,
            Stats NZ directional trade, MPI biosecurity explainers, INR/NZD spot context, and similar
            anchors. They are signposts for orientation, surfaced as links in reference tables and panels
            wherever the seed data includes them.
          </>
        }
        value={
          <>
            You can trace a figure or claim back toward primary material instead of carrying orphan
            numbers between spreadsheets.
          </>
        }
      />

      <PurposeSection
        title="What stays explicitly modelled until you replace it"
        purpose={
          <>
            India ex-works ranges, prototype HS branches, category-level retail heuristics, and score
            weights are assumptions. They carry the same status as internal working notes until a PO,
            ruling, or live listing backs them.
          </>
        }
        value={
          <>
            You see staging clearly: replace assumptions with quotes and filings as you firm a SKU, rather
            than mistaking screening inputs for audited books.
          </>
        }
      />

      <PurposeSection
        title="Competitor search and SERP snapshots"
        purpose={
          <>
            When live search runs via an API, rankings and snippets change by query, device, and date.
            They show how digital shelves look for rough analogues, not proof of nationwide exclusivity
            or a single competitor set.
          </>
        }
        value={
          <>
            Faster prep before retailer or marketplace conversations; still spot-check bricks-and-mortar and
            catalogues where the category mostly moves offline.
          </>
        }
      />

      <PurposeSection
        title="Legal and professional boundaries (not exhaustive)"
        purpose={
          <>
            This interface does not issue binding tariff rulings, MPI approvals, Food Act conformity
            decisions tailored to your label, bespoke tax opinions, or investment advice for your entity
            structure. It is briefing material ahead of advisers who hold the pen on filings tied to your
            legal name and exact SKU composition.
          </>
        }
        value={
          <>
            Limits stay visible: screening and education, not a substitute for regulated sign-off paths.
          </>
        }
      />

      <section className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm md:p-8">
        <h2 className="text-xl font-semibold tracking-tight">Practical verification cadence</h2>
        <p className="mt-3 text-sm leading-7 text-ink-muted">
          Before larger orders or new SKUs: match HS headings to current tariff schedules; skim MPI notices
          and import health standards for your materials and packaging; revisit FX assumptions if spot
          moved beyond your stress band; request updated specs from the maker if formulation, coatings, or
          marketing claims changed since any anecdotal clearance you heard about elsewhere.
        </p>
      </section>

      <p className="text-center">
        <Link href="/" className="inline-flex rounded-full border border-forest/40 px-5 py-2.5 text-sm font-medium text-forest transition hover:bg-forest hover:text-white">
          Return to dashboard
        </Link>
      </p>
    </DocPage>
  );
}
