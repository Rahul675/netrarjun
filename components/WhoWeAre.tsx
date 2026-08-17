import { Fragment } from "react";
import { company } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { CountUp } from "./ui/CountUp";

/**
 * Who we are — firm-level credibility on the dark base. Capability is
 * attributed to the team, never an individual: no names, no photos, no
 * clients. The metrics animate up on scroll; the numbers are concrete and
 * defensible, not vapor.
 */

/** Italicize only the given whole words within a string. */
function emphasizeWords(text: string, words: string[]) {
  const pattern = new RegExp(`(\\b(?:${words.join("|")})\\b)`, "g");
  return text.split(pattern).map((part, i) =>
    words.includes(part) ? (
      <em key={i} className="italic">
        {part}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function WhoWeAre() {
  return (
    <section
      id="company"
      className="relative border-t border-cream/10 bg-ink py-section"
    >
      <Container>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index={company.index} tone="dark">
                {company.eyebrow}
              </Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-10 font-display text-display-l font-[450] text-cream">
                {company.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-24">
            <Reveal delay={0.12}>
              <p className="text-body-lg text-cream-muted">{company.lede}</p>
            </Reveal>
          </div>
        </div>

        {/* Metrics — count-up on view */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-cream/10 bg-cream/10 sm:grid-cols-3">
          {company.metrics.map((metric, i) => (
            <Reveal
              key={metric.label}
              delay={0.06 * i}
              className="bg-ink-soft p-8 sm:p-10"
            >
              <p className="font-display text-[3.5rem] font-[450] leading-none tracking-tight text-cream">
                <CountUp
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </p>
              <p className="mt-4 font-sans text-[1.05rem] font-semibold tracking-tight text-cream">
                {metric.label}
              </p>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-cream-muted">
                {metric.detail}
              </p>
            </Reveal>
          ))}
        </div>

        {/* The name / origin passage — a distinct, reflective beat. Only the
            two words "Netra" and "Arjun" are italicized. */}
        <Reveal delay={0.08}>
          <p className="mt-16 max-w-3xl border-l-2 border-navy-light pl-6 font-display text-[1.5rem] font-[450] leading-relaxed text-cream/90">
            {emphasizeWords(company.statement, ["Netra", "Arjun"])}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
