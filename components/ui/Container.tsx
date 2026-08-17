import { type ReactNode } from "react";

/**
 * Centered content column with consistent horizontal gutters.
 * Used by every section so the vertical edge is unbroken down the page.
 *
 * On large monitors (>= 1800px, i.e. 24"/27") the column widens so content
 * fills the screen instead of stranding it in a narrow band; combined with the
 * root font-size scaling in globals.css, the whole design grows proportionally.
 * Laptops and smaller are unaffected.
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-container px-6 sm:px-8 min-[1800px]:max-w-[92rem] min-[1800px]:px-12 min-[2400px]:max-w-[104rem] ${className}`}
    >
      {children}
    </div>
  );
}
