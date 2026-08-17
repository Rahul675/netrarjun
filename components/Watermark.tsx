import { Logo } from "./Logo";

/**
 * "Authored-by-us" watermark.
 *
 * The standalone Netra mark, rendered large and very faint as a tonal
 * background on the sections that represent work Netrarjun *authors* — Custom
 * Product Development and Products (Netram / Build Brain). It is a deliberate
 * branding rule, not decoration: its presence signals "built by us." The Infor
 * LN sections (a product we implement, not author) stay clean, and that
 * absence is what gives the mark its meaning.
 *
 * It bleeds off one edge so it reads as architectural, sits behind the content
 * and clear of the reading column, and is kept at ~5% opacity so it never
 * touches the contrast of the copy. Decorative only: non-interactive and
 * hidden from assistive tech. Hidden on small screens, where stacked text
 * leaves no room for it to sit cleanly.
 *
 * Place as a direct child of a `relative isolate` section, with the section's
 * content lifted above it (e.g. the Container given `relative z-10`).
 */
export function Watermark({
  side = "right",
  className = "",
}: {
  side?: "left" | "right";
  className?: string;
}) {
  // Anchor to the chosen edge but keep a gap from it (no bleed). The mark is
  // never mirrored — it stays the correct brand glyph.
  const anchor = side === "right" ? "right-[5%]" : "left-[5%]";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Logo
        variant="mark"
        decorative
        className={`absolute top-[5.5rem] hidden h-auto w-[clamp(19rem,32vw,36rem)] text-navy opacity-[0.05] md:block ${anchor} ${className}`}
      />
    </div>
  );
}
