import { Container } from "./ui/Container";
import { CtaButton } from "./ui/CtaButton";
import { Logo } from "./Logo";
import { brand } from "@/lib/content";

/**
 * Shared shell for the architected-but-not-yet-built future routes
 * (the deeper Infor LN services page and the individual product pages).
 *
 * These routes exist now so the information architecture and internal links
 * are complete; the full page content is intentionally deferred. When a real
 * page is built, it replaces the body here without changing the route.
 */
export function ScaffoldPage({
  eyebrow,
  title,
  blurb,
}: {
  eyebrow: string;
  title: string;
  blurb: string;
}) {
  return (
    <main className="flex min-h-screen flex-col justify-center bg-ink py-24">
      <Container>
        <a href="/" aria-label={`${brand.full} — home`} className="text-cream">
          <Logo variant="wordmark" className="h-[1.15rem] w-auto" />
        </a>

        <div className="mt-20 max-w-2xl">
          <p className="font-label text-eyebrow uppercase text-cream-muted">
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-display-l font-[450] text-cream">
            {title}
          </h1>
          <p className="mt-6 text-body-lg text-cream-muted">{blurb}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CtaButton href="/#contact" variant="solid">
              Book a discovery call
            </CtaButton>
            <CtaButton href="/" variant="link">
              Back to overview
            </CtaButton>
          </div>
        </div>
      </Container>
    </main>
  );
}
