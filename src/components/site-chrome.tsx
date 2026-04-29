import Link from "next/link";

const navLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/guide", label: "Start here" },
  { href: "/how-to-read-products", label: "Scores & tools" },
  { href: "/nz-import-rules", label: "NZ rules & trade" },
  { href: "/india-vs-china", label: "India vs China" },
  { href: "/sources", label: "Sources" },
] as const;

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-forest transition hover:text-forest-hover"
          >
            India–NZ Import Opportunity Tool
          </Link>
          <nav
            className="-mx-1 flex flex-wrap gap-x-1 gap-y-2 text-xs font-medium sm:text-sm"
            aria-label="Main"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-2.5 py-1 text-ink-muted transition hover:bg-stone-200/80 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t border-ink/10 bg-parchment">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm leading-relaxed text-ink-muted sm:px-6 lg:px-8">
          <p>
            This workspace supports screening decisions only. It is not legal, tax, customs, MPI, or
            investment advice.{` `}
            <Link href="/sources" className="font-medium text-forest underline-offset-4 hover:underline">
              Sources and disclaimers
            </Link>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
