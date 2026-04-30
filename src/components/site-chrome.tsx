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
    <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 px-4 py-3 lg:px-8 xl:flex-row xl:items-center xl:justify-between">
          <Link
            href="/"
            className="max-w-48 text-sm font-semibold leading-tight tracking-tight text-forest transition hover:text-forest-hover xl:max-w-none"
          >
            India–NZ import screening
          </Link>
          <nav
            className="flex w-full flex-wrap gap-1 text-xs font-medium sm:text-sm xl:w-auto xl:justify-end"
            aria-label="Main"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-full px-3 py-2 text-ink-muted transition hover:bg-stone-200/80 hover:text-ink"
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
            For screening only. Not legal, tax, customs, MPI, or investment advice.{` `}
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
