import type { ReactNode } from "react";

interface DocPageProps {
  kicker?: string;
  title: string;
  description: string;
  children: ReactNode;
}

/**
 * Static guide pages: generous spacing, predictable hierarchy, “purpose first” sections.
 */
export function DocPage({ kicker = "Guide", title, description, children }: DocPageProps) {
  return (
    <main className="grow bg-canvas px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <article className="mx-auto max-w-3xl">
        <header className="border-b border-ink/10 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forest">{kicker}</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted md:text-xl">{description}</p>
        </header>
        <div className="doc-page-content mt-12 space-y-14">{children}</div>
      </article>
    </main>
  );
}

export function PurposeSection({
  id,
  title,
  purpose,
  value,
  children,
}: {
  id?: string;
  title: string;
  purpose: ReactNode;
  value: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-xl font-semibold tracking-tight text-ink md:text-2xl">{title}</h2>
      <div className="mt-6 space-y-4 rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm md:p-6">
        <div className="grid gap-5 md:grid-cols-2 md:gap-8">
          <div className="rounded-xl bg-parchment/80 p-4 ring-1 ring-forest/15">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-forest">
              Purpose
            </p>
            <div className="mt-3 text-sm leading-7 text-ink">{purpose}</div>
          </div>
          <div className="rounded-xl bg-emerald-50/60 p-4 ring-1 ring-emerald-800/10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-900">
              What you gain
            </p>
            <div className="mt-3 text-sm leading-7 text-ink">{value}</div>
          </div>
        </div>
        {children ? <div className="mt-6 border-t border-ink/10 pt-6">{children}</div> : null}
      </div>
    </section>
  );
}

export function InlineList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-7 text-ink">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
