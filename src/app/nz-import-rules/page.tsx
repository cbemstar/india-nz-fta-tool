import Link from "next/link";
import type { Metadata } from "next";
import { DocPage, PurposeSection } from "@/components/doc-page";

export const metadata: Metadata = {
  title: "NZ compliance, tariffs & trade context",
  description:
    "Why MPI biosecurity, Food Act importer steps, indicative duties and FTA placeholders appear beside products importing from India into New Zealand.",
};

export default function NzImportRulesPage() {
  return (
    <DocPage
      kicker="New Zealand rules & trade"
      title="Why compliance and tariff cues sit next to every product"
      description="NZ imports are lawful only inside specific pathways: tariff classification determines duty timing; biosecurity and food law determine whether goods may enter intact and be sold through your intended channel. Those topics appear prominently because they—not brand narrative alone—most often disqualify naive India-origin trials."
    >
      <PurposeSection
        title="MPI, biosecurity, and regulated primary products"
        purpose={
          <>
            Many India-origin artisan or natural SKUs intersect plant fibres, wooden components,
            untreated substrates, untreated packaging, botanical inclusions or food formulations.
            MPI publishes pathway rules alongside border inspection reality — non-compliance destroys
            margin even when HS duty looks attractive.
          </>
        }
        value={
          <>
            Early visibility lets you bifurcate SKUs worth MPI registration / label spend versus those
            to park until you have sanitary / species documentation credible for NZ inspectors.
          </>
        }
      />

      <PurposeSection
        title="Tariffs: current vs future FTA-style assumptions"
        purpose={
          <>
            The calculator surfaces illustrative duty percentages under today’s classifications and an
            alternative lower rate slot consistent with phased NZ policy dialogue — each explicitly
            marked as hypothetical until mirrored in tariff schedules tied to commercially ratifiable
            rules-of-origin for your SKU.
          </>
        }
        value={
          <>
            You quantify economic sensitivity (“If preferential emerges, margin shifts by approximate
            $X/unit”) enabling strategic patience vs immediacy debates before political certainty
            exists.
          </>
        }
      />

      <PurposeSection
        title="GST registration & import VAT mechanics"
        purpose={
          <>
            Low-volume personal experiments differ from repeatable retail through NZ Ltd structures.
            Import GST reclaim, threshold timing, deferred vs immediate cash cost affect whether a
            borderline SKU can sustain realistic replenishment cycles.
          </>
        }
        value={
          <>
            You model cash timing honestly: GST on imports and thresholds affect working capital before
            your first resale, not only margin on paper.
          </>
        }
      />

      <PurposeSection
        title="Safety, electrical conformity, cosmetics & therapeutic boundaries"
        purpose={
          <>
            Certain categories (LED strings, formulations implied as therapeutic, electrically
            powered items) collide with regimes beyond MPI — Electricity / Radio, Cosmetics Group
            Standard paths, Supplementary classifications. The screening labels surface escalation
            need before marketing spend attaches.
          </>
        }
        value={
          <>
            You prevent avoidable rebrands caused by realising regulatory class too late versus
            building listing strategy from first principles.
          </>
        }
      />

      <p className="rounded-2xl bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950 ring-1 ring-amber-200">
        Regulatory text changes. Anchor live decisions against{" "}
        <strong>NZ Customs &amp; Excise rulings relevant to exact composition</strong>, MPI / Food Act
        requirements for packaged goods placement, manufacturer attestations aligned to NZ shelf
        marketing claims — never screenshots from this exploratory workspace alone.
      </p>

      <p className="text-center">
        <Link href="/sources" className="text-sm font-medium text-forest underline-offset-4 hover:underline">
          Official sources catalogue →
        </Link>
      </p>
    </DocPage>
  );
}
