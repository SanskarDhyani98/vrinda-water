import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const CONTACT = {
  company: "Vrinda Industries",
  phones: [
    { display: "+91 81122 71895", tel: "+918112271895" },
    { display: "+91 89798 31524", tel: "+918979831524" },
  ],
  email: "vrindaa101@gmail.com",
  lines: [
    "B-101, Shri Madhva Industrial Estate",
    "Village Jahangirpur, Mahalaksmi Mandir Road",
    "Vrindavan 281121",
    "Dist. Mathura",
  ],
} as const;

/**
 * Contact strip and footer links.
 */
export function SiteFooter(): React.ReactElement {
  const primaryPhone = CONTACT.phones[0];

  return (
    <footer className="mt-auto bg-[var(--surface)]">
      <div
        id="contact"
        className="scroll-mt-20 border-b border-black/[0.06] bg-gradient-to-br from-[var(--accent)] to-[var(--accent-deep)] px-4 py-14 text-white sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
            Stockists & partnerships
          </h2>
          <p className="mt-4 max-w-2xl text-white/85">
            Interested in carrying Vrinda or ordering for your business? Reach out — we will
            get back to you.
          </p>

          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/95">
                {CONTACT.phones.map((p) => (
                  <li key={p.tel}>
                    <a
                      href={`tel:${p.tel}`}
                      className="font-medium underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
                    >
                      {p.display}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-medium break-all underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
                  >
                    {CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="sm:col-span-2 lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/70">
                Registered office
              </h3>
              <p className="mt-4 text-sm font-semibold text-white">{CONTACT.company}</p>
              <address className="mt-2 not-italic text-sm leading-relaxed text-white/90">
                {CONTACT.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex w-fit items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--accent-deep)] transition hover:bg-emerald-50"
            >
              Email us
            </a>
            <a
              href={`tel:${primaryPhone.tel}`}
              className="inline-flex w-fit items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Call us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          aria-label="Vrinda home"
        >
          <BrandLogo className="h-12 w-auto py-1 sm:h-14" />
        </Link>
        <p className="text-sm text-[var(--muted)]">
          © {new Date().getFullYear()} {CONTACT.company}. Premium packaged drinking water.
        </p>
        <nav className="flex gap-6 text-sm" aria-label="Footer">
          <Link href="#about" className="text-[var(--muted)] hover:text-[var(--accent-deep)]">
            About
          </Link>
          <Link href="#range" className="text-[var(--muted)] hover:text-[var(--accent-deep)]">
            Product
          </Link>
          <Link href="#contact" className="text-[var(--muted)] hover:text-[var(--accent-deep)]">
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
