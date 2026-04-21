import Image from "next/image";

/**
 * Brand story with product imagery (packaged drinking water).
 */
export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-black/[0.06] py-16 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-[var(--background)] shadow-xl ring-1 ring-black/5">
          <div className="absolute inset-0 flex items-center justify-center p-8 sm:p-12">
            <Image
              src="/vrinda-bottle.png"
              alt="Vrinda packaged drinking water bottle"
              width={520}
              height={780}
              className="h-full max-h-[min(100%,28rem)] w-auto object-contain object-center drop-shadow-lg"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
        <div>
          <h2
            id="about-heading"
            className="font-serif text-3xl font-semibold text-[var(--foreground)] sm:text-4xl"
          >
            Born from a simple promise
          </h2>
          <p className="mt-6 text-[var(--muted)] leading-relaxed">
            Vrinda exists to make premium hydration approachable — water that looks and
            tastes as clean as the standards behind it, with the same care in sourcing,
            treatment, and packaging in every bottle.
          </p>
          <p className="mt-4 text-[var(--muted)] leading-relaxed">
            We partner with distributors and retailers who share that promise, so more
            households can stay confidently hydrated.
          </p>
        </div>
      </div>
    </section>
  );
}
