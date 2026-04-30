import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, InlineList, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Start here: India–NZ import screening workspace",
  description:
    "What this tool does: narrow India-origin SKUs for New Zealand before brokers or MOQs. How the dashboard, product pages, guides, and sources connect.",
};

export default function GuidePage() {
  return (
    <DocPage
      kicker="Start here"
      title="What this tool is for, and how the pieces fit together"
      description="Use it to shorten a list of India-sourced SKUs you might sample for New Zealand, before heavy spend on brokers, freight, or minimum orders. Everything supports three checks: Does the wedge hold? Do unit economics tolerate stress? Which official steps must you prove next?"
    >
      <PurposeSection
        id="overall-purpose"
        title="The headline purpose of the whole product"
        purpose={
          <>
            Imports into NZ stack several lenses at once: tariff lines and possible future FTA rates,
            GST and landed cost, MPI and biosecurity on many naturals and foods, supermarket-style
            price pressure (often China-heavy channels), plus your positioning. This workspace holds
            those lenses in parallel so SKUs compare the same way. It ranks and screens; it does not
            forecast revenue or certify clearance.
          </>
        }
        value={
          <>
            You shrink the gap between broad ideas and a shortlist your broker and forwarder conversations
            can respect, with fewer surprises about which SKU needs MPI work or a different HS branch
            first.
          </>
        }
      />

      <PurposeSection
        id="zones"
        title="Where each major area belongs — and why it is on screen"
        purpose={
          <>
            Cards on the dashboard carry decision intent and badges at a glance. The product detail
            route carries landed cost and margin maths, NZ compliance cues, benchmarks, competitor
            search hooks, and India versus China framing. Sidebar-style blocks on the dashboard (FTA
            snapshots, freight bands, diaspora sizing) orient strategy; they stay illustrative until you
            replace them with quotes and rulings for your SKU.
          </>
        }
        value={
          <>
            You open the calculators and narratives that fit today’s SKU class (foods lean MPI-heavy),
            rather than reinventing tabs for each idea.
          </>
        }
      >
        <InlineList
          items={[
            "Dashboard: filters, scores, risks, badges, compare shortlist.",
            "Product pages: landed cost, business maths, evidence gaps tied to one SKU.",
            "Guides (this site section): terminology and NZ context in plain English.",
          ]}
        />
      </PurposeSection>

      <PurposeSection
        id="flow"
        title="Recommended workflow (why this order)"
        purpose={
          <>
            Scan the dashboard, filter to a workable set, then open finalists. Slide INR/NZD, freight
            mode, and sell price assumptions. Circle back to Sources for official portals before samples
            or large freight commits.
          </>
        }
        value={
          <>
            Order of work mirrors common failure modes: fewer orders placed before HS or MPI pathways
            are credible.
          </>
        }
      >
        <ol className="mt-4 list-inside list-decimal space-y-3 text-sm leading-7 text-ink marker:font-semibold">
          <li>
            Shortlist on the Dashboard using decisions, risk tier, and India vs China cues.
          </li>
          <li>
            Open each finalist — walk landed cost sensitivity and viability blocks.
          </li>
          <li>
            Read NZ rules for your category — then confirm with brokers / MPI — before scaling.
          </li>
        </ol>
      </PurposeSection>

      <section className="rounded-2xl border border-forest/25 bg-forest/5 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-forest md:text-xl">Next pages to read</h2>
        <p className="mt-2 text-sm leading-7 text-ink">
          Each link explains language or NZ policy points you keep seeing beside products and calculators.
        </p>
        <ul className="mt-6 space-y-3 text-sm font-medium">
          <li>
            <Link href="/how-to-read-products" className="text-forest underline-offset-4 hover:underline">
              How to read scores, decisions, and calculators
            </Link>
            <span className="mt-1 block font-normal leading-7 text-ink-muted">
              What badges mean and what numbers do — and do not — prove.
            </span>
          </li>
          <li>
            <Link href="/nz-import-rules" className="text-forest underline-offset-4 hover:underline">
              NZ compliance, tariffs, and trade framing
            </Link>
            <span className="mt-1 block font-normal leading-7 text-ink-muted">
              Why MPI/Food Act mentions and indicative duties appear beside each product.
            </span>
          </li>
          <li>
            <Link href="/india-vs-china" className="text-forest underline-offset-4 hover:underline">
              India versus China shelf competition
            </Link>
            <span className="mt-1 block font-normal leading-7 text-ink-muted">
              How to interpret India vs China pressure and resilience badges.
            </span>
          </li>
          <li>
            <Link href="/sources" className="text-forest underline-offset-4 hover:underline">
              Sources & disclaimers
            </Link>
            <span className="mt-1 block font-normal leading-7 text-ink-muted">
              Where citations come from and limits of this workspace.
            </span>
          </li>
        </ul>
        <p className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-white transition hover:bg-forest-hover"
          >
            Back to dashboard
          </Link>
        </p>
      </section>
    </DocPage>
  );
}
