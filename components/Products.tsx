import { products, productsSection } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { EarlyAccessForm } from "./EarlyAccessForm";

/**
 * Products — Netram and Build Brain, in active development.
 *
 * Two equal-weight cards (neither subordinate), each with an honest status,
 * a name, a one-line hook, a description, a 3-step roadmap, and its own
 * independent early-access form so leads are attributable per product. Honesty
 * is the strategy: the "in active development" status stays visible, never
 * implying the products ship today. Marked as authored-by-us with the faint
 * Netra watermark.
 */
export function Products() {
  return (
    <section
      id="products"
      className="relative border-t border-ink-text/10 bg-paper-sunken py-section text-ink-text"
    >
      <Container>
        {/* Section intro */}
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index={productsSection.index} tone="light">
                {productsSection.eyebrow}
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-10 font-display text-display-l font-[450] text-ink-text">
                {productsSection.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-24">
            <Reveal delay={0.12}>
              <p className="text-body-lg text-ink-muted">
                {productsSection.lede}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Two equal product cards */}
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          {products.map((product, i) => (
            <Reveal
              key={product.slug}
              delay={0.06 * i}
              className="flex h-full flex-col rounded-2xl border border-ink-text/10 bg-paper-raised p-8 sm:p-10"
            >
              {/* Status line + honest "in active development" tag */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-label text-eyebrow uppercase text-ink-muted">
                  {product.kind}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-navy/[0.06] px-3 py-1">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-navy"
                    aria-hidden
                  />
                  <span className="font-label text-[0.68rem] uppercase tracking-[0.16em] text-navy">
                    {product.statusLabel}
                  </span>
                </span>
              </div>

              {/* Name + hook */}
              <h3 className="mt-6 font-display text-[2.4rem] font-[450] leading-none tracking-tight text-ink-text">
                {product.name}
              </h3>
              <p className="mt-3 text-[1.1rem] font-medium leading-snug text-navy">
                {product.hook}
              </p>

              {/* Description */}
              <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-muted">
                {product.summary}
              </p>

              {/* Roadmap — two capability phases → early-access pilots */}
              <div className="mt-8">
                <p className="font-label text-[0.7rem] uppercase tracking-[0.18em] text-ink-muted">
                  Roadmap
                </p>
                <ol className="mt-4 space-y-3">
                  {product.roadmap.map((stage, idx) => (
                    <li
                      key={stage}
                      className="flex items-center gap-3 text-[0.98rem] text-ink-text"
                    >
                      <span className="font-label text-[0.78rem] text-navy">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-5 bg-navy/40" aria-hidden />
                      {stage}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Independent early-access form, tagged to this product */}
              <div className="mt-auto border-t border-ink-text/10 pt-6">
                <p className="mb-3 text-[0.95rem] font-medium text-ink-text">
                  Get early access to {product.name}
                </p>
                <EarlyAccessForm productLabel={product.name} />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
