import Image from "next/image";

/**
 * Full-width hero with headline and product visual.
 */
export function HeroSection(): React.ReactElement {
  return (
    <section
      className="relative overflow-hidden border-b border-black/[0.06] bg-gradient-to-b from-[#e8f2e6] via-[var(--background)] to-[var(--background)]"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[var(--accent)]/12 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl"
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
            Vrinda brings you rigorously treated, great-tasting packaged drinking water for
            your home, workplace, and everywhere in between.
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
              className="inline-flex items-center justify-center rounded-full border border-[var(--foreground)]/15 bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]/45"
            >
              How we purify
            </a>
          </div>
        </div>

        <div className="relative order-1 flex justify-center lg:order-2">
          <div className="flex w-full max-w-sm items-center justify-center rounded-[2rem] bg-white px-6 py-10 shadow-[0_25px_80px_-20px_rgba(31,61,27,0.28)] ring-1 ring-black/[0.06] sm:px-8 sm:py-12">
            <Image
              src="/vrinda-bottle.png"
              alt="Vrinda one litre packaged drinking water bottle"
              width={640}
              height={960}
              className="h-auto max-h-[min(26rem,62vh)] w-auto max-w-[85%] object-contain drop-shadow-md"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
