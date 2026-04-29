import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "India vs China positioning on NZ shelves",
  description:
    "Purpose of structural China pressure badges, resilience strength, can-win-despite-china flags, and how to use competitor search without overstating rivalry.",
};

export default function IndiaVsChinaPage() {
  return (
    <DocPage
      kicker="Shelf competition"
      title="Understanding the India versus China framing"
      description="NZ retail and marketplace shelves already carry vast China-origin generics at aggressive price tiers. Parallel India-origin plays must articulate a credible wedge that survives next to — or routed around — those SKUs: craft credibility, diaspora rituals, biodegradability story, fibres China cannot imitate cheaply without losing claim integrity, bundles, or temporal festival windows."
    >
      <PurposeSection
        title="Structural pressure from China — what ‘high / medium / low’ signals"
        purpose={
          <>
            This dimension captures how fiercely China-style supply baselines saturate the SKU class
            (commodity cookware, ubiquitous mesh bags, stamping stainless). It is not nationalist
            rhetoric — an economic lens acknowledging pricing gravity from mainstream import routes.
          </>
        }
        value={
          <>
            You classify whether your fight is mostly price-floor defence (heavy pressure) versus
            mostly narrative differentiation (lighter pressure categories with distinct artefacts).
          </>
        }
      />

      <PurposeSection
        title="Resilience strength — whether India differentiation plausibly holds"
        purpose={
          <>
            Even under pressure, some categories retain India-specific proof points: GI-backed
            fibres, handcraft batch variation mandated by artisan process, religious calendar SKUs tied
            to authentic assortments nobody ships from Shenzhen parity moulds cleanly.
          </>
        }
        value={
          <>
            You avoid mistaking patriotic intention for sourcing moat — &ldquo;strong&rdquo; means:
            articulate this clearly on-pack and in procurement specs or you slide back toward
            interchangeable import house goods.
          </>
        }
      />

      <PurposeSection
        title="Can win despite China shelf overlap — actionable nuance"
        purpose={
          <>
            Some pressured categories still merit pursuit if positional bundling succeeds (spice tin
            + curated refill arcs, festival assortments gated by calendar, corporate gifting with
            defensible batch identity). Conversely, some pursuits fail unless you exit pure commodity —
            flagged explicitly on certain metallics where China OEM floors dominate indefinitely.
          </>
        }
        value={
          <>
            You reconcile optimism with SKU-level qualifiers: reposition, bundle vertically, defer,
            or walk away consciously — avoiding hidden fatal flaws six months deep.
          </>
        }
      />

      <PurposeSection
        title="Competitor discovery (live search tooling)"
        purpose={
          <>
            Optional integrations fire structured NZ-market search queries illustrating where
            analogous SKUs merchandise digitally — illustrative depth, not census-level mapping.
          </>
        }
        value={
          <>
            Faster landscape orientation before retailer meetings or brand pitch decks referencing
            visible substitute pricing bands — still supplemented by field checks where category
            distribution skews offline.
          </>
        }
      />

      <p className="text-center">
        <Link href="/guide" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
          ← Workflow overview
        </Link>
      </p>
    </DocPage>
  );
}
