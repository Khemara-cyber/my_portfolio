"use server";

import { contactSchema, type ContactInput, type ContactResult } from "@/lib/contact-schema";

/**
 * Contact form handler — a STUB until a backend is chosen.
 *
 * [TODO: backend] Connect a delivery service (e.g. an email API, or insert
 * into a `messages` table with Drizzle + Neon/Supabase), then set
 * CONTACT_DELIVERY=on. Until then this returns "unconfigured" and the form
 * honestly offers to open the visitor's email app instead — it never claims
 * a message was sent when it wasn't.
 */
export async function sendContact(input: ContactInput): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "invalid", fieldErrors };
  }

  // Bots fill the hidden field: pretend success, deliver nothing.
  if (parsed.data.company) return { status: "sent" };

  if (process.env.CONTACT_DELIVERY !== "on") return { status: "unconfigured" };

  try {
    // [TODO: backend] deliver `parsed.data` here.
    return { status: "error" };
  } catch {
    return { status: "error" };
  }
}
