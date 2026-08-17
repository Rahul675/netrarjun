"use client";

import { useState, useId, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Early-access / "notify me" capture.
 *
 * Each instance is an independent capture tagged with `productLabel`, so leads
 * for different products are distinguishable. It validates the email, then
 * POSTs to /api/early-access — which is structured for Resend and logs the
 * lead until that's wired (so nothing is silently discarded). Shows accessible
 * success and error states.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "submitting" | "success" | "error";

export function EarlyAccessForm({
  tone = "light",
  productLabel,
  compact = false,
}: {
  tone?: "light" | "dark";
  /** Tags the lead so we know which product it's for, e.g. "Netram". */
  productLabel?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const fieldId = useId();
  const errorId = `${fieldId}-error`;

  const dark = tone === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), product: productLabel }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't submit just now — please try again.",
      );
    }
  }

  const fieldBase =
    "w-full rounded-full px-5 py-3 text-[0.95rem] outline-none transition-colors duration-300 placeholder:text-current/50";
  const fieldTone = dark
    ? "border border-cream/20 bg-cream/[0.04] text-cream focus:border-cream/50"
    : "border border-ink-text/15 bg-paper-raised text-ink-text focus:border-ink-text/40";
  const fieldError = "!border-red-500/70";
  const labelTone = dark ? "text-cream-muted" : "text-ink-muted";
  const errorTone = dark ? "text-red-300" : "text-red-700";

  return (
    <div className={compact ? "" : "w-full"}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`flex items-start gap-2.5 text-[0.98rem] ${
              dark ? "text-cream" : "text-ink-text"
            }`}
            role="status"
          >
            <span
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[0.7rem] text-paper-raised"
              aria-hidden
            >
              ✓
            </span>
            You&apos;re on the list
            {productLabel ? ` for ${productLabel}` : ""} — we&apos;ll be in touch
            as pilots open.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            noValidate
            className="flex flex-col gap-3 sm:flex-row"
          >
            <label className="sr-only" htmlFor={fieldId}>
              Work email{productLabel ? ` for ${productLabel} early access` : ""}
            </label>
            <input
              id={fieldId}
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Work email"
              autoComplete="email"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? errorId : undefined}
              className={`${fieldBase} ${fieldTone} ${
                status === "error" ? fieldError : ""
              }`}
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="shrink-0 rounded-full bg-navy px-6 py-3 text-[0.92rem] font-medium text-paper-raised transition-colors duration-300 hover:bg-navy-light disabled:opacity-60"
            >
              {status === "submitting" ? "Sending…" : "Notify me"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {status === "error" && (
        <p id={errorId} role="alert" className={`mt-2 text-[0.85rem] ${errorTone}`}>
          {error}
        </p>
      )}

      {status !== "success" && status !== "error" && !compact && (
        <p
          className={`mt-3 font-label text-[0.7rem] uppercase tracking-[0.15em] ${labelTone}`}
        >
          No spam. Product updates only.
        </p>
      )}
    </div>
  );
}
