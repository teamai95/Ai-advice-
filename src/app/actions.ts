"use server";

import { Resend } from "resend";
import { enquirySchema, type EnquiryInput } from "@/lib/schema";
import { site } from "@/lib/site";

export type EnquiryResult = { ok: true } | { ok: false; error: string };

async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // No secret configured (local dev): skip verification.
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function sendEmail(d: EnquiryInput) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info("[enquiry] RESEND_API_KEY not set, skipping email", d.email);
    return;
  }
  const resend = new Resend(key);
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Aii Advice <onboarding@resend.dev>";
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: d.email,
    subject: `New enquiry: ${d.subject} (${d.name})`,
    html: `<h2>New website enquiry</h2>
<p><b>Name:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Phone:</b> ${esc(d.phone || "-")}<br><b>Company:</b> ${esc(d.company || "-")}<br><b>Service:</b> ${esc(d.subject)}<br><b>Goal / focus:</b> ${esc(d.goal || "-")}</p>
<p style="white-space:pre-wrap">${esc(d.message)}</p>`,
  });
  if (error) throw new Error(error.message);
}

async function sendWebhook(d: EnquiryInput) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return;
  const { website: _h, turnstileToken: _t, ...payload } = d;
  void _h;
  void _t;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_WEBHOOK_SECRET
        ? { "x-webhook-secret": process.env.LEAD_WEBHOOK_SECRET }
        : {}),
    },
    body: JSON.stringify({
      ...payload,
      source: "aiiadvice.com",
      submittedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
}

export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    // Honeypot filled: pretend success so bots learn nothing.
    const honey = (input as { website?: string } | null)?.website;
    if (honey) return { ok: true };
    return { ok: false, error: "Please check the highlighted fields." };
  }
  const data = parsed.data;
  if (data.website) return { ok: true };

  if (!(await verifyTurnstile(data.turnstileToken))) {
    return { ok: false, error: "Spam check failed. Please refresh and try again." };
  }

  // Email and CRM/n8n run independently so one failure doesn't lose the lead.
  const results = await Promise.allSettled([sendEmail(data), sendWebhook(data)]);
  results.forEach((r) => {
    if (r.status === "rejected") console.error("[enquiry] delivery error:", r.reason);
  });
  const configured = Boolean(process.env.RESEND_API_KEY || process.env.LEAD_WEBHOOK_URL);
  if (configured && results.every((r) => r.status === "rejected")) {
    return { ok: false, error: "Something went wrong. Please try again or email us." };
  }
  return { ok: true };
}
