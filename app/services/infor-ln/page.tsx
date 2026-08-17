import type { Metadata } from "next";
import { inforLnPage, brand } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CtaButton } from "@/components/ui/CtaButton";
import { Logo } from "@/components/Logo";
import { PhaseBlock } from "@/components/PhaseBlock";

/**
 * The Infor LN engagement page — the deeper page for the firm's flagship
 * service, reached from "Inside an Infor LN engagement →" on the home page.
 *
 * Its single job is to prove command of the implementation lifecycle so
 * thoroughly a qualified buyer stops shopping. Credibility comes entirely from
 * the work: no client logos, no named customers, no invented metrics. Kept
 * consistent with the site — dark ink base, navy accent, editorial serif
 * headings, restrained motion (the per-phase reveal lives in PhaseBlock).
 */
export const metadata: Metadata = {
  title: "Infor LN implementation services",
  description:
    "How Netrarjun runs a full Infor LN implementation end to end — process design, configuration, data migration, integration, and go-live — and where the real risks live.",
};

export default function InforLnServicesPage() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-ink">
      {/* Slim sub-page header — wordmark home link + primary CTA. */}
      <header className="sticky top-0 z-50 border-b border-cream/10 bg-ink/85 backdrop-blur-md">
        <Container>
          <div className="flex h-[4.5rem] items-center justify-between">
            <a
              href="/"
              aria-label={`${brand.full} — home`}
              className="text-cream"
            >
              <Logo variant="wordmark" className="h-[1.15rem] w-auto" />
            </a>
            <CtaButton
              href={inforLnPage.cta.primary.href}
              variant="solid"
              className="!px-5 !py-2.5 !text-[0.88rem]"
            >
              {inforLnPage.cta.primary.label}
            </CtaButton>
          </div>
        </Container>
      </header>

      <main>
        {/* 1 — Header */}
        <section className="pb-14 pt-20 lg:pb-20 lg:pt-28">
          <Container>
            <Reveal>
              <Eyebrow tone="dark">{inforLnPage.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-8 max-w-4xl font-display text-display-l font-[450] text-cream">
                {inforLnPage.headline}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-body-lg text-cream/80">
                {inforLnPage.standfirst}
              </p>
            </Reveal>
          </Container>
        </section>

        {/* 2 — The lifecycle, expanded into substantial phase blocks */}
        <section>
          <Container>
            {inforLnPage.phases.map((phase) => (
              <PhaseBlock key={phase.number} phase={phase} />
            ))}
          </Container>
        </section>

        {/* Right-sized, honestly (quieter bridge down the cascade) */}
        <section className="pb-section pt-section">
          <Container>
            <Reveal>
              <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-12">
                <div className="max-w-2xl border-l-2 border-navy-light pl-6 lg:col-span-7">
                  <p className="font-label text-eyebrow uppercase text-cream-muted">
                    {inforLnPage.rightSized.label}
                  </p>
                  <p className="mt-4 text-body-lg text-cream/80">
                    {inforLnPage.rightSized.statement}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
                    <CtaButton href="/#capabilities" variant="link">
                      Custom development
                    </CtaButton>
                    <CtaButton href="/#products" variant="link">
                      Our products
                    </CtaButton>
                  </div>
                </div>

                {/* Full Netra logo (white), filling the right side. Decorative —
                    the wordmark already names the firm in the header. */}
                <div className="hidden justify-center lg:col-span-5 lg:flex lg:justify-end">
                  <Logo
                    variant="full"
                    decorative
                    className="h-auto w-[clamp(14rem,26vw,30rem)] text-white opacity-30"
                  />
                </div>
              </div>
            </Reveal>
          </Container>
        </section>

        {/* 5 — CTA row */}
        <section className="border-t border-cream/10 py-section">
          <Container>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <CtaButton href={inforLnPage.cta.primary.href} variant="solid">
                  {inforLnPage.cta.primary.label}
                </CtaButton>
                <CtaButton href={inforLnPage.cta.secondary.href} variant="link">
                  {inforLnPage.cta.secondary.label}
                </CtaButton>
              </div>
            </Reveal>
          </Container>
        </section>
      </main>

      {/* Slim footer — self-contained, no broken in-page anchors. */}
      <footer className="border-t border-cream/10 py-10">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <a href="/" aria-label={`${brand.full} — home`} className="text-cream">
              <Logo variant="wordmark" className="h-4 w-auto" />
            </a>
            <p className="font-label text-[0.7rem] uppercase tracking-[0.16em] text-cream-muted">
              © {year} {brand.full}
            </p>
          </div>
        </Container>
      </footer>
    </div>
  );
}
