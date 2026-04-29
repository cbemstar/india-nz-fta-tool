import Link from "next/link";
import { ProductDashboard } from "@/components/product-dashboard";
import { getProducts, getSources } from "@/lib/db";

const guideTiles = [
  {
    href: "/guide",
    title: "Start here",
    blurb:
      "Why this workspace exists and how dashboards, calculators, and guides fit together.",
  },
  {
    href: "/how-to-read-products",
    title: "Scores & calculators",
    blurb:
      "What decisions, overall score, risk, and viability blocks mean — and what they do not promise.",
  },
  {
    href: "/nz-import-rules",
    title: "NZ rules & trade",
    blurb:
      "MPI, tariffs, GST: why regulatory and duty hints sit beside every SKU before you rely on margin.",
  },
  {
    href: "/india-vs-china",
    title: "India vs China",
    blurb:
      "How to read structural pressure vs resilience badges and competitor search responsibly.",
  },
  {
    href: "/sources",
    title: "Sources",
    blurb:
      "Citation discipline, modelling limits, and when to escalate to brokers and officials.",
  },
] as const;

export default function Home() {
  const products = getProducts();
  const sources = getSources();

  return (
    <main className="min-h-screen bg-canvas px-4 py-8 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 grid gap-8 rounded-[2rem] bg-parchment p-6 shadow-sm ring-1 ring-ink/5 md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] md:gap-10 md:p-10 md:pb-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest">
              India to New Zealand
            </p>
            <h1 className="mt-5 max-w-[18ch] text-4xl font-semibold tracking-[-0.035em] text-ink md:text-6xl lg:text-7xl">
              Import opportunity intelligence for low-risk, high-story niches.
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-7 text-ink-muted">
              Compare Indian goods through NZ tariffs, future FTA assumptions, MPI and biosecurity
              checks, landed cost, margins, China-scale competition framing, and brand fit. Built for fast
              sampling decisions, not legal certainty.
            </p>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-ink/10 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="text-sm leading-relaxed text-ink-muted">
              Use this as a living workspace: shortlist products, stress-test freight and duties,
              then refresh official sources before ordering samples or committing MOQ.
            </p>
            <div className="space-y-2 border-t border-forest/25 pt-5">
              <p className="text-lg font-semibold leading-snug text-forest">
                Verify before you buy.
              </p>
              <p className="text-xs leading-5 text-ink-muted">
                Treat every tariff line and HS candidate as a hypothesis until a broker or ruling
                matches your exact SKU.
              </p>
            </div>
          </div>
        </header>

        <section
          aria-labelledby="guide-quick-links-heading"
          className="mb-10 rounded-[1.75rem] border border-ink/10 bg-surface p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="guide-quick-links-heading" className="text-lg font-semibold tracking-tight text-ink">
                Read before you optimise a SKU
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                Each guide page states its job in plain language: why that information is in the tool,
                and what decision it helps you make. Jump in where you feel least certain — usually
                compliance, score meaning, or China shelf realism.
              </p>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {guideTiles.map((tile) => (
              <li key={tile.href}>
                <Link
                  href={tile.href}
                  className="flex h-full flex-col rounded-2xl border border-ink/10 bg-canvas p-4 transition hover:border-forest/40 hover:shadow-md"
                >
                  <span className="font-semibold text-forest">{tile.title}</span>
                  <span className="mt-2 flex-1 text-xs leading-snug text-ink-muted">{tile.blurb}</span>
                  <span className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-forest">
                    Open →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ProductDashboard products={products} sources={sources} />
      </div>
    </main>
  );
}
