import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, InlineList, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "Start here — Why this workspace exists",
  description:
    "Purpose of the India–NZ Import Opportunity Tool: screening, not certainty. How dashboards, guides, and sources fit together.",
};

export default function GuidePage() {
  return (
    <DocPage
      kicker="Start here"
      title="What this tool is for — and how the pieces fit together"
      description="This workspace helps you narrow India-origin products worth sampling for New Zealand, before you sink time into customs brokers or MOQs. Everything here answers one of three questions: Is the story plausible? Does the maths roughly work? Where must I prove it against official rules?"
    >
      <PurposeSection
        id="overall-purpose"
        title="The headline purpose of the whole product"
        purpose={
          <>
            Selling into NZ means overlapping layers: indicative duties and future FTA paths, GST and
            landed cost, MPI and biosecurity for many natural goods, shelf competition especially
            from low-cost majors, and your own positioning. The tool aggregates those lenses in one
            place so you can compare SKUs consistently — not predict market share or guarantee margin.
          </>
        }
        value={
          <>
            You move faster from &ldquo;hundreds of ideas&rdquo; to a defended shortlist, with fewer
            blind spots when you escalate to brokers, forwarders, and MPI. You also know{" "}
            <em>which</em>
            paperwork or quotes to chase first per product.
          </>
        }
      />

      <PurposeSection
        id="zones"
        title="Where each major area belongs — and why it is on screen"
        purpose={
          <>
            The dashboard is split on purpose: product cards summarise decision intent; opening a
            product dives into calculators, NZ compliance hints, benchmarks, competitor search, and
            India–China framing. Reference blocks (FTA backdrop, freight, diaspora cues) anchor
            strategy without replacing your own sourcing quotes.
          </>
        }
        value={
          <>
            You spend time in the calculators and narrative sections that match today’s decision
            (e.g. food → MPI-heavy), instead of rebuilding the same research tabs for every SKU.
          </>
        }
      >
        <InlineList
          items={[
            "Dashboard & cards: comparative screening — scores, risks, badges, filters.",
            "Product detail: landed cost + business maths + evidence gaps for that SKU.",
            "Separate guide pages (this section of the site): plain-language interpretation of terminology and NZ context.",
          ]}
        />
      </PurposeSection>

      <PurposeSection
        id="flow"
        title="Recommended workflow (why this order)"
        purpose={
          <>
            Start broad on the dashboard. Use scores and filters to cut noise. Drill into a handful
            of finalists. Stress-test INR/NZD, freight mode, and sell price assumptions. Pull official
            sources linked from Sources before samples or freight commits.
          </>
        }
        value={
          <>
            You avoid reversing expensive steps (ordering goods before confirming HS suitability or MPI
            path) because the sequencing mirrors how real imports fail in practice.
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
          Each link opens a focused explanation of terminology or policy context referenced in the
          product views.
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
            Back to Dashboard
          </Link>
        </p>
      </section>
    </DocPage>
  );
}
