import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

const CONTACT = {
  company: "Vrinda Industries",
  phoneDisplay: "+91 89798 31524",
  phoneTel: "+918979831524",
  /** Digits only, country code included (India), for wa.me */
  whatsappWaMe: "918979831524",
  email: "vrindaa101@gmail.com",
  lines: [
    "B-101, Shri Madhva Industrial Estate",
    "Village Jahangirpur, Mahalaksmi Mandir Road",
    "Vrindavan 281121",
    "Dist. Mathura",
  ],
} as const;

function whatsappChatUrl(waMeDigits: string): string {
  const text = encodeURIComponent(
    "Hello, I'd like to know more about Vrinda packaged drinking water.",
  );
  return `https://wa.me/${waMeDigits}?text=${text}`;
}

/**
 * Contact strip and footer links.
 */
export function SiteFooter(): React.ReactElement {
  const whatsappUrl = whatsappChatUrl(CONTACT.whatsappWaMe);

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
                <li>
                  <a
                    href={`tel:${CONTACT.phoneTel}`}
                    className="font-medium underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
                  >
                    WhatsApp ({CONTACT.phoneDisplay})
                  </a>
                </li>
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
              href={`tel:${CONTACT.phoneTel}`}
              className="inline-flex w-fit items-center justify-center rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Call us
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20BD5A]"
            >
              <svg
                className="h-5 w-5 shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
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
