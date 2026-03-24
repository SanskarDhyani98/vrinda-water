const steps = [
  "Source monitoring & intake standards",
  "Sedimentation, filtration, and disinfection",
  "Quality checks before filling",
  "Sealed caps and batch traceability",
] as const;

/**
 * Process and quality narrative section.
 */
export function QualitySection(): React.ReactElement {
  return (
    <section
      id="quality"
      className="scroll-mt-20 border-b border-black/[0.06] bg-[#142a12] py-16 text-white sm:py-24"
      aria-labelledby="quality-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              id="quality-heading"
              className="font-serif text-3xl font-semibold sm:text-4xl"
            >
              Purity you can trace
            </h2>
            <p className="mt-4 text-lg text-white/70">
              We treat water with discipline — not shortcuts. Every stage is built around
              consistency, compliance, and the expectation that your family drinks what we
              would serve our own.
            </p>
          </div>
          <ol className="space-y-4">
            {steps.map((step, i) => (
              <li
                key={step}
                className="flex gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-1 text-white/90">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
