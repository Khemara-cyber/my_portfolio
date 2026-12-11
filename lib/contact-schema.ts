import { z } from "zod";

/**
 * Contact form schema — shared by the form (client validation) and the
 * server function (re-validates; never trust the client).
 */
export const CONTACT_REASONS = ["Job opportunity", "Freelance project", "Collaboration", "Just saying hi"] as const;
/** Label key for each reason in messages/*.json (form.reasons.*); the email keeps the English value. */
export const REASON_KEYS = { "Job opportunity": "job", "Freelance project": "freelance", Collaboration: "collab", "Just saying hi": "hi" } as const;

/**
 * Error messages are keys (form.errors.* in messages/*.json), so the form
 * shows them in the visitor's language, whether they come from the client
 * or from the server's re-check.
 */

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "nameShort").max(80, "nameLong"),
  email: z.email("email"),
  reason: z.enum(CONTACT_REASONS, "reason"),
  message: z
    .string()
    .trim()
    .min(MESSAGE_MIN, "messageShort")
    .max(MESSAGE_MAX, "messageLong"),
  /** Honeypot: hidden from people, filled in by naive bots. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { status: "sent" }
  /** Over the limit of 3 messages per 10 minutes from one IP. */
  | { status: "rate_limited" }
  | { status: "invalid"; fieldErrors: Partial<Record<keyof ContactInput, string>> }
  | { status: "error" };
