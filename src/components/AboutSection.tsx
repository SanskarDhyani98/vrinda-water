import Image from "next/image";

/**
 * Brand story with imagery.
 */
export function AboutSection(): React.ReactElement {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-black/[0.06] py-16 sm:py-24"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl ring-1 ring-black/5">
          <Image
            src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop&q=80"
            alt="Calm water surface"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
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
