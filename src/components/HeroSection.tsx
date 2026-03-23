import Image from "next/image";

/**
 * Full-width hero with headline and product visual.
 */
export function HeroSection(): React.ReactElement {
  return (
    <section
      className="relative overflow-hidden border-b border-black/[0.06] bg-gradient-to-b from-[#e8f6fa] via-[var(--background)] to-[var(--background)]"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[var(--accent)]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-28">
        <div className="order-2 lg:order-1">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-deep)]">
            Premium hydration
          </p>
          <h1
            id="hero-heading"
            className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.25rem]"
          >
            Packaged drinking water, elevated for clarity and balance.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
            Vedyam brings you rigorously treated, great-tasting water — including an
            alkaline line crafted for those who want mineral-aware hydration every day.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#range"
              className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Explore the range
            </a>
            <a
              href="#quality"
              className="inline-flex items-center justify-center rounded-full border border-[var(--foreground)]/15 bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]/40"
            >
              How we purify
            </a>
          </div>
        </div>

        <div className="relative order-1 flex justify-center lg:order-2">
          <div className="relative aspect-[4/5] w-full max-w-sm">
            <div
              className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-white to-cyan-50/80 shadow-[0_25px_80px_-20px_rgba(6,90,111,0.35)] ring-1 ring-black/5"
              aria-hidden
            />
            <div className="relative flex h-full items-center justify-center p-8">
              <Image
                src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=750&fit=crop&q=80"
                alt="Premium bottled drinking water"
                width={400}
                height={500}
                className="relative z-10 max-h-[min(420px,70vh)] w-auto object-contain drop-shadow-2xl"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
