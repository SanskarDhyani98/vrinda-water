import Image from "next/image";

const product = {
  name: "Vrinda Pure",
  tag: "Packaged drinking water",
  description:
    "Crisp, neutral-tasting drinking water — ideal for daily hydration at home, at work, and for the whole family.",
  image: "/vrinda-bottle.png",
} as const;

/**
 * Featured product card for packaged drinking water.
 */
export function ProductRange(): React.ReactElement {
  return (
    <section
      id="range"
      className="scroll-mt-20 border-b border-black/[0.06] py-16 sm:py-24"
      aria-labelledby="range-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="range-heading"
              className="font-serif text-3xl font-semibold text-[var(--foreground)] sm:text-4xl"
            >
              Our product
            </h2>
            <p className="mt-3 max-w-xl text-[var(--muted)]">
              One dependable line of packaged drinking water — pure taste, trusted process.
            </p>
          </div>
        </div>

        <div className="mt-12 mx-auto max-w-2xl">
          <article className="group overflow-hidden rounded-3xl border border-black/[0.06] bg-[var(--surface)] shadow-sm transition hover:shadow-lg">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-white sm:aspect-[3/4]">
              <Image
                src={product.image}
                alt="Vrinda packaged drinking water, 1 litre bottle"
                fill
                className="object-contain object-center p-6 transition duration-500 group-hover:scale-[1.02] sm:p-10"
                sizes="(max-width: 672px) 100vw, 42rem"
              />
            </div>
            <div className="p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-deep)]">
                {product.tag}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--foreground)]">
                {product.name}
              </h3>
              <p className="mt-3 text-[var(--muted)]">{product.description}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
