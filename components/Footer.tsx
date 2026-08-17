import { footer, brand, nav, contact } from "@/lib/content";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";

/**
 * Footer. Carries the firm name, the one-line positioning, and the site map —
 * including the architected-but-unbuilt future routes, so the information
 * architecture is already complete when those pages land.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cream/10 bg-ink py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <a
              href="#top"
              aria-label={`${brand.full} — home`}
              className="inline-block text-cream"
            >
              <Logo variant="full" className="h-16 w-auto" />
            </a>
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-cream-muted">
              {footer.note}
            </p>

            {/* Contact details */}
            <address className="mt-7 space-y-4 not-italic">
              <div className="text-[0.95rem] leading-relaxed text-cream-muted">
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-1.5 text-[0.95rem]">
                <a
                  href={contact.phoneHref}
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  {contact.phone}
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-cream/80 transition-colors hover:text-cream"
                >
                  {contact.email}
                </a>
              </div>
            </address>
          </div>

          <nav
            aria-label="Sections"
            className="md:col-span-3"
          >
            <p className="font-label text-eyebrow uppercase text-cream-muted">
              Sections
            </p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.98rem] text-cream/80 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pages" className="md:col-span-3">
            <p className="font-label text-eyebrow uppercase text-cream-muted">
              Pages
            </p>
            <ul className="mt-4 space-y-2.5">
              {footer.routes.map((route) => (
                <li key={route.href}>
                  <a
                    href={route.href}
                    className="text-[0.98rem] text-cream/80 transition-colors hover:text-cream"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label text-[0.7rem] uppercase tracking-[0.16em] text-cream-muted">
            © {year} {footer.rights}
          </p>
          <p className="font-label text-[0.7rem] uppercase tracking-[0.16em] text-cream-muted">
            {brand.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}
