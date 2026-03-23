import Link from "next/link";

const nav = [
  { href: "#about", label: "About" },
  { href: "#range", label: "Our Range" },
  { href: "#quality", label: "Quality" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Sticky site header with anchor navigation.
 */
export function SiteHeader(): React.ReactElement {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[var(--surface)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-2xl font-semibold tracking-tight text-[var(--foreground)]"
        >
          Vedyam
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent-deep)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#contact"
          className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--accent-deep)]"
        >
          Enquire
        </Link>
      </div>
    </header>
  );
}
