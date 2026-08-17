import { proof } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";

/**
 * Proof — specific engagements, anonymized at the end-customer level. The
 * precision of the description is the credibility; no end customer is named.
 * This section deliberately carries no client names, logos, or watermark — it
 * describes work, it is not an "authored by us" product section.
 */
export function Proof() {
  return (
    <section
      id="proof"
      className="border-t border-ink-text/10 bg-paper py-section text-ink-text"
    >
      <Container>
        <Reveal>
          <Eyebrow index={proof.index} tone="light">
            {proof.eyebrow}
          </Eyebrow>
        </Reveal>

        <div className="mt-10 max-w-3xl">
          <Reveal delay={0.05}>
            <h2 className="font-display text-display-l font-[450] text-ink-text">
              {proof.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-body-lg text-ink-muted">
              {proof.lede}
            </p>
          </Reveal>
        </div>

        {/* Engagements — numbered, evidentiary. */}
        <ol className="mt-14 border-t border-ink-text/10">
          {proof.engagements.map((item, i) => (
            <Reveal
              as="li"
              key={item.headline}
              delay={0.04 * i}
              className="grid gap-x-12 gap-y-3 border-b border-ink-text/10 py-8 md:grid-cols-12"
            >
              <span className="font-label text-eyebrow text-navy md:col-span-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-display-m font-[450] leading-snug text-ink-text md:col-span-7">
                {item.headline}
              </h3>
              <p className="text-[1.02rem] leading-relaxed text-ink-muted md:col-span-4 md:pt-1.5">
                {item.note}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
