import Link from "next/link";
import { ProductDashboard } from "@/components/product-dashboard";
import { getProducts, getSources } from "@/lib/db";

const guideTiles = [
  {
    href: "/guide",
    title: "Start here",
    blurb:
      "What this site is for, and how dashboards, calculators, and guides fit together.",
  },
  {
    href: "/how-to-read-products",
    title: "Scores & calculators",
    blurb:
      "How to read decisions, scores, risk, and shelf viability, and limits of the numbers.",
  },
  {
    href: "/nz-import-rules",
    title: "NZ rules & trade",
    blurb:
      "MPI, tariffs, and GST notes next to products: sanity checks before you trust margin.",
  },
  {
    href: "/india-vs-china",
    title: "India vs China",
    blurb:
      "Pressure and resilience badges, plus how to run competitor searches without fooling yourself.",
  },
  {
    href: "/sources",
    title: "Sources",
    blurb:
      "References, modelling limits, and when to involve brokers or government channels.",
  },
] as const;

export default function Home() {
  const products = getProducts();
  const sources = getSources();

  return (
    <main className="min-h-screen min-w-0 bg-canvas px-4 py-8 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl min-w-0">
        <header className="mb-10 grid min-w-0 gap-8 rounded-[2rem] bg-parchment p-6 shadow-sm ring-1 ring-ink/5 md:p-10 xl:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] xl:gap-10">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest">India to New Zealand</p>
            <h1 className="mt-5 max-w-[18ch] break-words text-3xl font-semibold tracking-[-0.035em] text-ink xl:text-6xl 2xl:text-7xl">
              Screen India-to-NZ imports: tariff, landed cost, shelf, compliance.
            </h1>
            <p className="mt-6 max-w-[65ch] text-base leading-7 text-ink-muted">
              Sample products, tariffs, future FTA settings, MPI and biosecurity notes, landed cost,
              margin, Chinese competition, and fit for your brand. For quick screening, not rulings or
              legal advice.
            </p>
          </div>
          <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-ink/10 pt-6 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-8">
            <p className="text-sm leading-relaxed text-ink-muted">
              Shortlist here, stress-test freight and duty, then re-check official guidance before samples or
              minimum orders.
            </p>
            <div className="space-y-2 border-t border-forest/25 pt-5">
              <p className="text-lg font-semibold leading-snug text-forest">Confirm before you buy.</p>
              <p className="text-xs leading-5 text-ink-muted">
                Duty lines and HS codes here are guesses until Customs or your broker signs off on your exact
                SKU.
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
                Guides worth reading before you tune a SKU
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                Same five beats as serious importer homework: orientation, how to read numbers, NZ rules,
                shelf competition versus China origin, then citations and disclaimers.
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
