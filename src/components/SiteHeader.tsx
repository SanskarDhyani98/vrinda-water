import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const nav = [
  { href: "#about", label: "About" },
  { href: "#range", label: "Product" },
  { href: "#quality", label: "Quality" },
  { href: "#contact", label: "Contact" },
] as const;

/**
 * Sticky site header with VRINDA logo and anchor navigation.
 */
export function SiteHeader(): React.ReactElement {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[var(--surface)]/85 backdrop-blur-md">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[4.75rem] items-center justify-between py-2 sm:min-h-[5.75rem] sm:py-2.5">
          <Link
            href="/"
            className="flex shrink-0 items-center py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            aria-label="Vrinda home"
          >
            <BrandLogo
              className="h-[3.35rem] w-auto py-1 sm:h-[4.1rem] md:h-[4.6rem] lg:h-20"
              priority
            />
          </Link>
          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex"
            aria-label="Primary"
          >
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
        <nav
          className="flex flex-wrap justify-center gap-x-4 gap-y-1 border-t border-black/5 py-2.5 md:hidden"
          aria-label="Mobile section links"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent-deep)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
