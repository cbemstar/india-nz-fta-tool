import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "India vs China shelf competition for NZ imports",
  description:
    "Structural pressure, resilience badges, plausible win flags, competitor search etiquette on the India–NZ import screening dashboard.",
};

export default function IndiaVsChinaPage() {
  return (
    <DocPage
      kicker="Shelf competition"
      title="How India-origin SKUs relate to China-heavy shelves"
      description="Retail and marketplace shelves across New Zealand carry large volumes of China-origin generics priced aggressively thanks to mainstream import routes including the NZ-China pathway. Successful India-origin plays usually state a wedge that survives next to those prices: credible craft batches, diaspora ritual demand, biodegradable fibres that stay truthful at small volumes, gifting bundles with clear provenance, or festival windows timed on real calendars rather than Shenzhen mould cycles alone."
    >
      <PurposeSection
        title="Structural pressure badges: high, medium, low"
        purpose={
          <>
            This axis measures how fiercely China-backed supply tiers compress the SKU class (cheap stamped
            metal, ubiquitous mesh textiles, ubiquitous LED trims). Economic framing only: where pricing gravity
            from mainstream import routes dominates the shelf.
          </>
        }
        value={
          <>
            You classify whether the fight requires price-floor defence versus mostly narrative differentiation
            on categories that still tolerate distinct artefacts.
          </>
        }
      />

      <PurposeSection
        title="Resilience: when India differentiation can persist"
        purpose={
          <>
            Some categories preserve India-only proof cues: GI-tied fibres, artisan batch variability from
            process, culturally locked assortments calendars expect, gifting identity that survives basic
            China replicas only by losing claim integrity customers care about.
          </>
        }
        value={
          <>
            Patriotism alone is thin moat; strong badges mean procurement and packaging can prove the wedge on
            every shipment, otherwise you relapse toward interchangeable importer goods.
          </>
        }
      />

      <PurposeSection
        title="Winning overlap despite shelves loaded with cheap China SKUs"
        purpose={
          <>
            Certain pressured categories survive when bundles, timing (seasonal kits), or corporate gifting
            demand defensible batches. Conversely some metallics and stamped goods stay dominated by China OEM
            floors; flagged SKUs acknowledge that plainly.
          </>
        }
        value={
          <>
            You reposition, vertically bundle, delay, or walk away consciously instead of uncovering fatal
            mismatches halfway through a launch runway.
          </>
        }
      />

      <PurposeSection
        title="Live competitor snapshots"
        purpose={
          <>
            Optional integrations emit structured NZ-oriented queries illustrating where analogous SKUs show
            online. Outputs are illustrative depth snapshots, never full channel census.
          </>
        }
        value={
          <>
            Faster briefing before retailer or marketplace meetings; augment with field visits where catalogue
            and shelf mix skew offline.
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
