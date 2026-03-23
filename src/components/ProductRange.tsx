import Image from "next/image";

const products = [
  {
    name: "Vedyam Pure",
    tag: "Drinking water",
    description:
      "Crisp, neutral-tasting packaged drinking water — ideal for daily hydration and family use.",
    image:
      "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500&h=600&fit=crop&q=80",
  },
  {
    name: "Vedyam Alkaline",
    tag: "Balanced minerals",
    description:
      "Our alkaline line is crafted for those who want water with a mindful approach to pH and taste.",
    image:
      "https://images.unsplash.com/photo-1610878180933-123728745d03?w=500&h=600&fit=crop&q=80",
  },
] as const;

/**
 * Product cards for main SKUs.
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
              Our range
            </h2>
            <p className="mt-3 max-w-xl text-[var(--muted)]">
              From everyday purity to alkaline wellness — pick the bottle that fits your
              routine.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {products.map((p) => (
            <article
              key={p.name}
              className="group overflow-hidden rounded-3xl border border-black/[0.06] bg-[var(--surface)] shadow-sm transition hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-cyan-50 to-slate-100">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                />
              </div>
              <div className="p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-deep)]">
                  {p.tag}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[var(--foreground)]">
                  {p.name}
                </h3>
                <p className="mt-3 text-[var(--muted)]">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
