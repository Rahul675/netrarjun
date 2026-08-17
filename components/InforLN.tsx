import { inforLn } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { LifecycleSection } from "./LifecycleSection";

/**
 * The pinnacle. Presented on the dark base with the most weight and the most
 * air — establishing that Netrarjun operates at the top tier. Everything below
 * inherits the authority set here (the Rolls-Royce move: lead with the summit).
 */
export function InforLN() {
  return (
    <section
      id="infor-ln"
      className="relative border-t border-cream/10 bg-ink py-section"
    >
      <Container>
        <Reveal>
          <Eyebrow index={inforLn.index} tone="dark">
            {inforLn.eyebrow}
          </Eyebrow>
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="font-display text-display-l font-[450] text-cream">
                {inforLn.title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-3">
            <Reveal delay={0.12}>
              <p className="text-body-lg text-cream-muted">{inforLn.lede}</p>
            </Reveal>
          </div>
        </div>

        {/* Pinned scene — the industries grid (frozen content) and the
            lifecycle timeline are held together in view while the five phases
            reveal on scroll, then the pin releases to the next section. */}
        <LifecycleSection
          eyebrow="What end to end means"
          phases={inforLn.lifecycle}
          linkHref={inforLn.servicesHref}
          linkLabel={inforLn.servicesLink}
        >
          {/* Industries — the operational range, given equal weight in a grid. */}
          <div className="grid gap-px overflow-hidden rounded-xl border border-cream/10 bg-cream/10 sm:grid-cols-2">
            {inforLn.industries.map((industry, i) => (
              <Reveal
                key={industry.name}
                delay={0.05 * i}
                className="group bg-ink-soft p-8 transition-colors duration-500 hover:bg-ink-raised sm:p-10"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-label text-eyebrow text-navy-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-display-m font-[450] text-cream">
                    {industry.name}
                  </h3>
                </div>
                <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-cream-muted">
                  {industry.note}
                </p>
              </Reveal>
            ))}
          </div>
        </LifecycleSection>
      </Container>
    </section>
  );
}
