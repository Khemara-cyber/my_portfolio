"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { site } from "@/content/site";
import { contactSchema, type ContactInput, type ContactResult } from "@/features/contact/contact-schema";

/**
 * Contact form → email, via Resend.
 *
 * Runs only on the server: RESEND_API_KEY (from .env.local, or the host's
 * environment settings) never reaches the browser. The message goes to
 * site.email, with Reply-To set to the visitor so a reply goes straight back.
 *
 * Spam protection: a hidden honeypot field, plus at most RATE_LIMIT messages
 * per IP per RATE_WINDOW_MS. The rate limit lives in this server's memory, so
 * on a serverless host each instance counts separately and a cold start
 * resets it: fine for a portfolio, not a hard guarantee.
 */

const FROM = "Portfolio <onboarding@resend.dev>";
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const sentAt = new Map<string, number[]>();

/** True if this IP may send now; records the attempt when it may. */
function allow(ip: string, now = Date.now()) {
  const recent = (sentAt.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    sentAt.set(ip, recent);
    return false;
  }
  recent.push(now);
  sentAt.set(ip, recent);
  // Keep the map small: drop IPs with nothing in the window.
  if (sentAt.size > 5000) {
    for (const [key, times] of sentAt) if (times.every((t) => now - t >= RATE_WINDOW_MS)) sentAt.delete(key);
  }
  return true;
}

async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip")?.trim() || "unknown";
}

/** One line, no control characters: safe for an email subject. */
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();

export async function sendContact(input: ContactInput): Promise<ContactResult> {
  // Bots fill the hidden field: pretend success, deliver nothing.
  if (typeof input?.company === "string" && input.company.length > 0) return { status: "sent" };

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; message not sent.");
    return { status: "error" };
  }

  if (!allow(await clientIp())) return { status: "rate_limited" };

  const { name, email, reason, message } = parsed.data;
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: site.email,
      replyTo: email,
      subject: oneLine(`${reason} — from ${name}`),
      text: `${message}\n\n—\n${name}\n${email}\nTopic: ${reason}\n\nSent from the contact form on ${site.url}. Reply to this email to answer ${name} directly.`,
    });
    if (error) {
      console.error("[contact] Resend refused the message:", error.name, error.message);
      return { status: "error" };
    }
    return { status: "sent" };
  } catch (err) {
    console.error("[contact] Sending failed:", err);
    return { status: "error" };
  }
}
