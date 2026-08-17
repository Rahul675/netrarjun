import { cascade, customDev } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { Watermark } from "./Watermark";
import { AaMark } from "./AaMark";

/**
 * The descent from the dark summit into warm paper. The colour shift is the
 * narrative: the same discipline, now right-sized — framed as fit, never as
 * "cheaper". Custom Product Development is the first step down the cascade.
 */
export function Cascade() {
  return (
    <section
      id="capabilities"
      className="relative isolate bg-paper py-section text-ink-text"
    >
      {/* A short tapered seam carries the eye from dark into light. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px z-10 h-24 bg-gradient-to-b from-ink/[0.06] to-transparent"
      />

      {/* Authored-by-us watermark — Netrarjun builds this. */}
      <Watermark side="right" />

      <Container className="relative z-10">
        <Reveal>
          <Eyebrow index={cascade.index} tone="light">
            {cascade.eyebrow}
          </Eyebrow>
        </Reveal>

        <div className="mt-10 max-w-3xl">
          <Reveal delay={0.05}>
            <h2 className="font-display text-display-l font-[450] text-ink-text">
              {cascade.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-body-lg text-ink-muted">
              {cascade.lede}
            </p>
          </Reveal>
        </div>

        {/* Custom Product Development */}
        <div className="mt-16 grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="font-display text-display-m font-[450] text-ink-text">
                {customDev.title}
              </h3>
              <p className="mt-5 max-w-md text-[1.08rem] leading-relaxed text-ink-muted">
                {customDev.summary}
              </p>
            </Reveal>

            {/* Authored-by-us seal — the Netra AA symbol, a visible navy brand
                mark anchoring the left column below the paragraph. Decorative. */}
            <Reveal delay={0.1} className="mt-14">
              <AaMark className="block h-auto w-[clamp(18rem,42vw,28rem)] text-navy opacity-10" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-px overflow-hidden rounded-xl border border-ink-text/10 bg-ink-text/10">
              {customDev.points.map((point, i) => (
                <Reveal
                  as="li"
                  key={point.title}
                  delay={0.05 * i}
                  className="bg-paper-raised p-7 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 font-label text-eyebrow text-navy">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-sans text-[1.1rem] font-semibold tracking-tight text-ink-text">
                        {point.title}
                      </h4>
                      <p className="mt-1.5 text-[1.02rem] leading-relaxed text-ink-muted">
                        {point.note}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
