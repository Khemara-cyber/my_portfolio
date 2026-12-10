import { z } from "zod";

/**
 * Contact form schema — shared by the form (client validation) and the
 * server function (re-validates; never trust the client).
 */
export const CONTACT_REASONS = ["Job opportunity", "Freelance project", "Collaboration", "Just saying hi"] as const;

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 2000;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "That name is a bit long — 80 characters max."),
  email: z.email("Please enter a valid email address, like name@example.com."),
  reason: z.enum(CONTACT_REASONS, "Please choose what this is about."),
  message: z
    .string()
    .trim()
    .min(MESSAGE_MIN, `A little more detail, please — at least ${MESSAGE_MIN} characters.`)
    .max(MESSAGE_MAX, `Please keep it under ${MESSAGE_MAX} characters.`),
  /** Honeypot: hidden from people, filled in by naive bots. */
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult =
  | { status: "sent" }
  /** No delivery service connected yet — the UI offers an email fallback. */
  | { status: "unconfigured" }
  | { status: "invalid"; fieldErrors: Partial<Record<keyof ContactInput, string>> }
  | { status: "error" };
