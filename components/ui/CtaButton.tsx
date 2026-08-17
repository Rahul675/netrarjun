import { type ReactNode } from "react";

type Variant = "solid" | "outline-dark" | "outline-light" | "link";

const base =
  "inline-flex items-center justify-center gap-2 font-sans text-[0.95rem] font-medium tracking-tight transition-colors duration-300 ease-editorial focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  // The one accent-filled action — used sparingly for the primary CTA.
  solid:
    "rounded-full bg-navy px-7 py-3.5 text-paper-raised hover:bg-navy-light",
  // Quiet secondary action on dark surfaces.
  "outline-dark":
    "rounded-full border border-cream/25 px-7 py-3.5 text-cream hover:border-cream/60 hover:bg-cream/[0.04]",
  // Quiet secondary action on light surfaces.
  "outline-light":
    "rounded-full border border-ink-text/20 px-7 py-3.5 text-ink-text hover:border-ink-text/50 hover:bg-ink-text/[0.03]",
  // Inline text link with a moving underline.
  link: "group/link gap-1.5 text-navy-light hover:text-navy",
};

/**
 * The site's single button vocabulary. An anchor by default (most CTAs are
 * in-page or future-route links); pass `type` to render a real button.
 */
export function CtaButton({
  children,
  href,
  variant = "solid",
  className = "",
  type,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const arrow =
    variant === "link" ? (
      <span
        aria-hidden
        className="transition-transform duration-300 ease-editorial group-hover/link:translate-x-0.5"
      >
        →
      </span>
    ) : null;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        {arrow}
      </a>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} {...rest}>
      {children}
      {arrow}
    </button>
  );
}
