/**
 * Mono, tracked section label. Opens with a short navy rule and carries an
 * optional section index (01 / 02 …) plus a small aim-dot — a quiet echo of
 * the hero reticle, the only place the focus motif is allowed to repeat.
 */
export function Eyebrow({
  children,
  index,
  tone = "dark",
}: {
  children: React.ReactNode;
  index?: string;
  tone?: "dark" | "light";
}) {
  const text = tone === "dark" ? "text-cream-muted" : "text-ink-muted";

  return (
    <div className="flex items-center gap-4">
      <span className="accent-rule" aria-hidden />
      {index && (
        <span className={`font-label text-eyebrow ${text}`}>{index}</span>
      )}
      <span className="inline-flex items-center gap-2">
        <span
          className="h-1 w-1 rounded-full bg-navy-light"
          aria-hidden
        />
        <span className={`font-label text-eyebrow uppercase ${text}`}>
          {children}
        </span>
      </span>
    </div>
  );
}
