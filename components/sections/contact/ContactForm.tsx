"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { sendContact } from "@/lib/contact";
import {
  CONTACT_REASONS,
  MESSAGE_MAX,
  contactSchema,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact-schema";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Boxed fields, same 2px corner and border as the topic chips. Focus: the
// border turns accent and doubles (inset shadow, so nothing shifts).
const fieldCls =
  "mt-2 block w-full min-h-12 rounded-xs border border-muted bg-transparent px-3.5 py-3 text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-150 hover:border-fg focus:border-accent-ink focus:shadow-[inset_0_0_0_1px_var(--accent-ink)] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-accent-ink";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: FieldError;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[0.9375rem] font-medium">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {/* Reserved line height: errors appearing never shift the layout */}
      <p id={`${id}-error`} className="mt-1.5 min-h-[1.25rem] text-sm leading-5 text-accent-ink">
        {error?.message}
      </p>
    </div>
  );
}

/**
 * Contact form: React Hook Form + Zod on the client, re-validated on the
 * server. Errors appear after a field is left (not while typing) and focus
 * jumps to the first invalid field on submit.
 */
export function ContactForm({
  email,
  deliveryReady,
  className,
}: {
  /** null = no public address yet; the email-app fallbacks are then hidden */
  email: string | null;
  deliveryReady: boolean;
  className?: string;
}) {
  const uid = useId();
  const ids = { name: `${uid}-name`, email: `${uid}-email`, reason: `${uid}-reason`, message: `${uid}-message` };
  const [result, setResult] = useState<ContactResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", message: "", company: "" },
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  // Move focus to the outcome so screen-reader and keyboard users land on it.
  useEffect(() => {
    if (result && result.status !== "invalid") resultRef.current?.focus();
  }, [result]);

  const onSubmit = async (values: ContactInput) => {
    // No delivery service yet: say so up front (see the note by the button)
    // and hand the validated message to the visitor's email app.
    if (!deliveryReady) {
      if (email) window.location.href = mailto();
      return;
    }
    try {
      const res = await sendContact(values);
      if (res.status === "invalid") {
        for (const [key, message] of Object.entries(res.fieldErrors)) {
          setError(key as keyof ContactInput, { message }, { shouldFocus: true });
        }
      }
      setResult(res);
    } catch {
      setResult({ status: "error" });
    }
  };

  // Built at click time so it always carries the current message.
  function mailto() {
    const v = getValues();
    const subject = `${v.reason ?? "Hello"} — from ${v.name}`;
    const body = `${v.message}\n\n— ${v.name} (${v.email})`;
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (result?.status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className={cn("border-t border-line pt-8 focus:outline-none", className)}>
        <p className="text-label text-muted">Message sent</p>
        <p className="text-h3 mt-3">Thank you. I&rsquo;ll reply as soon as I can.</p>
        <button
          type="button"
          onClick={() => {
            reset();
            setResult(null);
          }}
          className="u-link mt-6 inline-flex min-h-11 items-center"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby={`${uid}-note`} className={cn("flex flex-col gap-4", className)}>
      <p id={`${uid}-note`} className="text-sm text-muted">
        All fields are required.
      </p>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <Field id={ids.name} label="Your name" error={errors.name}>
          <input
            id={ids.name}
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={`${ids.name}-error`}
            className={fieldCls}
            {...register("name")}
          />
        </Field>
        <Field id={ids.email} label="Email" error={errors.email}>
          <input
            id={ids.email}
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={`${ids.email}-error`}
            className={fieldCls}
            {...register("email")}
          />
        </Field>
      </div>

      {/* Reason: chips (radio group) */}
      <fieldset aria-describedby={`${ids.reason}-error`}>
        <legend className="text-[0.9375rem] font-medium">What&rsquo;s this about?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {CONTACT_REASONS.map((r) => (
            <label key={r} className="relative">
              <input
                type="radio"
                value={r}
                className="peer absolute inset-0 cursor-pointer opacity-0"
                {...register("reason")}
              />
              <span
                className={cn(
                  "inline-flex min-h-11 items-center rounded-xs border border-muted px-4 text-[0.9375rem] transition-colors duration-150",
                  "peer-hover:border-fg peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink",
                  errors.reason && "border-accent-ink",
                )}
              >
                {r}
              </span>
            </label>
          ))}
        </div>
        <p id={`${ids.reason}-error`} className="mt-1.5 min-h-[1.25rem] text-sm leading-5 text-accent-ink">
          {errors.reason?.message}
        </p>
      </fieldset>

      <Field
        id={ids.message}
        label="Message"
        error={errors.message}
        hint={
          <span
            className={cn("text-xs tabular-nums", messageLength > MESSAGE_MAX ? "text-accent-ink" : "text-muted")}
            aria-hidden
          >
            {messageLength} / {MESSAGE_MAX}
          </span>
        }
      >
        <textarea
          id={ids.message}
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={`${ids.message}-error`}
          placeholder="A few lines about the role, project or idea."
          className={cn(fieldCls, "resize-y leading-relaxed")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot — off-screen, skipped by keyboard and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-company`}>Company</label>
        <input id={`${uid}-company`} type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 items-center gap-3 rounded-xs bg-accent px-6 text-label text-on-accent transition-colors duration-150 hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg disabled:opacity-70"
        >
          {isSubmitting ? "Sending…" : deliveryReady ? "Send message" : "Write in email app"}
          {isSubmitting ? (
            <LoaderCircle aria-hidden strokeWidth={1.25} className="size-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.25}
              className="size-4"
            />
          )}
        </button>
        <p className="max-w-[38ch] text-sm text-muted">
          {deliveryReady
            ? "Sends the message straight to me."
            : "Opens your email app with this message filled in. Nothing is sent until you press send there."}
        </p>
      </div>

      {/* Outcome when the message couldn't be delivered by the site */}
      <AnimatePresence>
        {(result?.status === "unconfigured" || result?.status === "error") && (
          <motion.div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="border border-line bg-surface p-6 focus:outline-none"
          >
            <p className="text-h3">
              {result.status === "unconfigured"
                ? "The form can’t send messages yet."
                : "Something went wrong — your message wasn’t sent."}
            </p>
            <p className="mt-2 text-muted">
              {email
                ? "Your message is still here. Open it in your email app and send it from there instead."
                : "Your message is still here. Please try again in a moment."}
            </p>
            {email && (
              <a
                href={`mailto:${email}`}
                onClick={(e) => {
                  e.currentTarget.href = mailto();
                }}
                className="u-link mt-4 inline-flex min-h-11 items-center gap-2"
              >
                Open in email app
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-accent-ink" />
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
