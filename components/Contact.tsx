import { contact } from "@/lib/content";
import { Container } from "./ui/Container";
import { Eyebrow } from "./ui/Eyebrow";
import { Reveal } from "./ui/Reveal";
import { CtaButton } from "./ui/CtaButton";
import { EarlyAccessForm } from "./EarlyAccessForm";

/**
 * Contact — the close, on the dark base to bookend the hero's authority.
 * One primary action (book a discovery call) sits alongside the secondary
 * early-access capture, kept clearly distinct so the call is the focus.
 */
export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-cream/10 bg-ink py-section"
    >
      <Container>
        <Reveal>
          <Eyebrow index={contact.index} tone="dark">
            {contact.eyebrow}
          </Eyebrow>
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-12">
          {/* Primary: discovery call */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h2 className="max-w-2xl font-display text-display-l font-[450] text-cream">
                {contact.title}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-body-lg text-cream-muted">
                {contact.lede}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <CtaButton href={`mailto:${contact.email}`} variant="solid">
                  {contact.cta.label}
                </CtaButton>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-eyebrow uppercase text-cream-muted">
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-cream"
                  >
                    {contact.email}
                  </a>
                  <a
                    href={contact.phoneHref}
                    className="transition-colors hover:text-cream"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Secondary: early access */}
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-cream/10 bg-ink-soft p-8">
                <h3 className="font-sans text-[1.1rem] font-semibold tracking-tight text-cream">
                  {contact.earlyAccess.title}
                </h3>
                <p className="mt-2 text-[0.98rem] leading-relaxed text-cream-muted">
                  {contact.earlyAccess.note}
                </p>
                <div className="mt-6">
                  <EarlyAccessForm tone="dark" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
