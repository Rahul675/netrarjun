import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * Early-access capture endpoint.
 *
 * On each valid submission it sends TWO emails via Resend, both from
 * info@netrarjun.com:
 *   1. An internal notification to the team (rj@, mv@) — "someone wants in".
 *   2. A thank-you confirmation to the customer.
 *
 * The lead is always logged first, so a missing key or a transient send
 * failure never silently loses it. Without RESEND_API_KEY (e.g. local dev),
 * it logs and returns success so the flow still works end-to-end.
 *
 * Setup: set RESEND_API_KEY in the environment and verify the netrarjun.com
 * domain in Resend so it can send from info@netrarjun.com.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FROM = "Netrarjun <info@netrarjun.com>";
const TEAM = ["rj@netrarjun.com", "mv@netrarjun.com"];

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const { email, product } = (body ?? {}) as {
    email?: unknown;
    product?: unknown;
  };

  const customerEmail = typeof email === "string" ? email.trim() : "";
  const productName =
    typeof product === "string" && product.trim() ? product.trim() : "";
  const productLabel = productName || "our products";

  if (!EMAIL_RE.test(customerEmail)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // Always record the lead first — it must never be lost.
  console.log(
    `[early-access] product=${productLabel} email=${customerEmail} at=${new Date().toISOString()}`,
  );

  // No key configured (local dev): log-only fallback, still succeed.
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "[early-access] RESEND_API_KEY not set — emails not sent (lead logged only).",
    );
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    // 1 — Internal notification to the team. The Resend SDK returns
    // { data, error } rather than throwing, so we must inspect `error`.
    const internal = await resend.emails.send({
      from: FROM,
      to: TEAM,
      replyTo: customerEmail,
      subject: `Early-access signup — ${productLabel}`,
      text: [
        `New early-access signup.`,
        ``,
        `Product: ${productLabel}`,
        `Email:   ${customerEmail}`,
        `Time:    ${new Date().toISOString()}`,
        ``,
        `Reply directly to this email to reach the customer.`,
      ].join("\n"),
    });
    if (internal.error) {
      console.error("[early-access] internal email failed:", internal.error);
      return NextResponse.json(
        { ok: false, error: "Couldn't complete signup just now — please try again." },
        { status: 502 },
      );
    }

    // 2 — Thank-you confirmation to the customer.
    const customer = await resend.emails.send({
      from: FROM,
      to: customerEmail,
      subject: `You're on the list — ${productLabel}`,
      text: [
        `Thanks for your interest in ${productLabel}.`,
        ``,
        `You're on the early-access list. ${productName || "Netram and Build Brain"} ${
          productName ? "is" : "are"
        } in active development, and we'll be in touch as pilots open.`,
        ``,
        `— Netrarjun Infotech`,
        `info@netrarjun.com`,
      ].join("\n"),
      html: customerThankYouHtml(productName),
    });
    if (customer.error) {
      // The team was already notified; log but don't fail the user's signup.
      console.error("[early-access] customer email failed:", customer.error);
    } else {
      console.log(
        `[early-access] sent — internal=${internal.data?.id} customer=${customer.data?.id}`,
      );
    }
  } catch (err) {
    console.error("[early-access] email send threw", err);
    return NextResponse.json(
      { ok: false, error: "Couldn't complete signup just now — please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

/** Simple, on-brand confirmation email (inline styles for email clients). */
function customerThankYouHtml(productName: string): string {
  const subject = productName || "Netram & Build Brain";
  const verb = productName ? "is" : "are";
  return `
  <div style="margin:0;padding:32px;background:#15171B;font-family:Helvetica,Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#1E2127;border:1px solid rgba(232,228,220,0.10);border-radius:16px;padding:32px;">
      <p style="margin:0 0 20px;font-size:13px;letter-spacing:0.18em;text-transform:uppercase;color:#9A958C;">Netrarjun Infotech</p>
      <h1 style="margin:0 0 16px;font-size:24px;line-height:1.25;color:#E8E4DC;font-weight:500;">You're on the early-access list.</h1>
      <p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#C9C4BB;">
        Thanks for your interest in <strong style="color:#E8E4DC;">${subject}</strong>.
        ${subject} ${verb} in active development — we'll bring you in as pilots open.
      </p>
      <p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:#9A958C;">
        — Netrarjun Infotech<br/>
        <a href="mailto:info@netrarjun.com" style="color:#3D5F85;text-decoration:none;">info@netrarjun.com</a>
      </p>
    </div>
  </div>`;
}
