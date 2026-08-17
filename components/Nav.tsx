"use client";

import { useEffect, useState } from "react";
import { nav, brand, primaryCta } from "@/lib/content";
import { CtaButton } from "./ui/CtaButton";
import { Logo } from "./Logo";

/**
 * Slim top navigation. Transparent over the dark hero, then solidifies into an
 * inked, hairline-bordered bar once the user scrolls — quiet, never floating
 * heavy chrome over the content.
 */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-editorial ${
        scrolled
          ? "border-b border-cream/10 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[4.5rem] max-w-container items-center justify-between px-6 sm:px-8 min-[1800px]:max-w-[92rem] min-[1800px]:px-12 min-[2400px]:max-w-[104rem]"
      >
        {/* Mark + wordmark lockup */}
        <a
          href="#top"
          aria-label={`${brand.full} — home`}
          className="flex items-center gap-2.5 text-white"
        >
          <Logo variant="mark" decorative className="h-7 w-auto" />
          <Logo variant="wordmark" decorative className="h-[1.05rem] w-auto" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-sans text-[0.92rem] text-cream-muted transition-colors duration-300 hover:text-cream"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <CtaButton
            href={primaryCta.href}
            variant="solid"
            className="!px-5 !py-2.5 !text-[0.88rem]"
          >
            {primaryCta.label}
          </CtaButton>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex h-6 w-6 flex-col items-end justify-center gap-1.5">
            <span
              className={`h-px bg-cream transition-all duration-300 ${
                open ? "w-6 translate-y-[3.5px] rotate-45" : "w-6"
              }`}
            />
            <span
              className={`h-px bg-cream transition-all duration-300 ${
                open ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-cream/10 bg-ink/95 backdrop-blur-md transition-[max-height] duration-500 ease-editorial md:hidden ${
          open ? "max-h-96 border-t" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 font-sans text-cream-muted transition-colors hover:text-cream"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <CtaButton
              href={primaryCta.href}
              variant="solid"
              className="w-full"
            >
              {primaryCta.label}
            </CtaButton>
          </li>
        </ul>
      </div>
    </header>
  );
}
