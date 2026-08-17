/**
 * The Netra "AA" symbol — the standalone two-arrow brand mark (distinct from
 * the arrow-through-eye glyph in the full lockup). Inlined so it inherits
 * `currentColor`; set the colour with a Tailwind text utility (e.g. text-navy).
 *
 * The raw asset also lives at /public/logos/aa-dark.svg. Decorative by default
 * — it carries no information for assistive tech.
 */
export function AaMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 328.21 167.2"
      className={className}
      fill="currentColor"
      fillRule="nonzero"
      aria-hidden
      focusable={false}
    >
      <path d="M0.55 163.87l122.43 -159.59c2.05,-2.53 4.68,-3.81 7.86,-3.81l22.63 0c1.91,0 2.85,0.95 2.85,2.85l0 161.01c0,1.91 -0.95,2.86 -2.85,2.86l-22.63 0c-3.18,0 -5.8,-1.27 -7.86,-3.81l-41.21 -53.83 -41.45 53.83c-2.06,2.54 -4.68,3.81 -7.86,3.81l-30.25 0c-0.8,0 -1.43,-0.36 -1.91,-1.07 -0.47,-0.71 -0.4,-1.47 0.24,-2.26zm100.99 -80.03l0 0 24.53 31.92 0 -63.84 -24.53 31.92z" />
      <path d="M327.91 165.66c-0.48,0.71 -1.11,1.07 -1.91,1.07l-30.25 0c-3.17,0 -5.79,-1.27 -7.86,-3.81l-41.45 -53.83 -41.21 53.83c-2.05,2.54 -4.68,3.81 -7.86,3.81l-22.62 0c-1.91,0 -2.85,-0.95 -2.85,-2.86l0 -161.01c0,-1.9 0.95,-2.86 2.85,-2.86l22.62 0c3.18,0 5.8,1.27 7.86,3.81l122.43 159.58c0.64,0.79 0.71,1.55 0.24,2.26zm-125.77 -114.21l0 0 0 63.84 24.53 -31.92 -24.53 -31.92z" />
    </svg>
  );
}
