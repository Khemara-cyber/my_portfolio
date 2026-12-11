"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { sendContact } from "@/lib/contact";
import {
  CONTACT_REASONS,
  REASON_KEYS,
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
  "mt-2 block w-full min-h-12 rounded-xl border border-line-strong bg-surface px-4 py-3 text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-150 hover:border-muted focus:border-accent-ink focus:shadow-[inset_0_0_0_1px_var(--accent-ink)] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-danger";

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
  const t = useTranslations("form");
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-ui font-medium">
          {label}
        </label>
        {hint}
      </div>
      {children}
      {/* Reserved line height: errors appearing never shift the layout */}
      <p id={`${id}-error`} className="mt-2 min-h-[1.25rem] text-sm leading-5 text-danger">
        {error?.message && t(`errors.${error.message}` as "errors.email")}
      </p>
    </div>
  );
}

/**
 * Contact form: React Hook Form + Zod on the client, re-validated on the
 * server (lib/contact.ts sends it with Resend). Errors appear after a field
 * is left (not while typing) and focus jumps to the first invalid field on
 * submit. The outcome is announced: success as a status, failure as an alert
 * with the email address as a fallback.
 */
export function ContactForm({
  email,
  className,
}: {
  /** Shown as the fallback when sending fails */
  email: string;
  className?: string;
}) {
  const t = useTranslations("form");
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
    setResult(null);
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
    const subject = t("subject", { reason: v.reason ? t(`reasons.${REASON_KEYS[v.reason]}`) : t("hello"), name: v.name });
    const body = `${v.message}\n\n— ${v.name} (${v.email})`;
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  if (result?.status === "sent") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className={cn("border-t border-line pt-8 focus:outline-none", className)}>
        <p className="text-label text-muted">{t("sentLabel")}</p>
        <p className="text-h3 mt-3">{t("sentTitle")}</p>
        <button
          type="button"
          onClick={() => {
            reset();
            setResult(null);
          }}
          className="u-link mt-6 inline-flex min-h-11 items-center"
        >
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-describedby={`${uid}-note`} className={cn("flex flex-col gap-4", className)}>
      <p id={`${uid}-note`} className="text-sm text-muted">
        {t("required")}
      </p>

      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <Field id={ids.name} label={t("name")} error={errors.name}>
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
        <Field id={ids.email} label={t("email")} error={errors.email}>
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
        <legend className="text-ui font-medium">{t("topic")}</legend>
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
                  "inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-ui transition-colors duration-150",
                  "peer-hover:border-muted peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-ink",
                  errors.reason && "border-danger",
                )}
              >
                {t(`reasons.${REASON_KEYS[r]}`)}
              </span>
            </label>
          ))}
        </div>
        <p id={`${ids.reason}-error`} className="mt-2 min-h-[1.25rem] text-sm leading-5 text-danger">
          {errors.reason?.message && t(`errors.${errors.reason.message}` as "errors.reason")}
        </p>
      </fieldset>

      <Field
        id={ids.message}
        label={t("message")}
        error={errors.message}
        hint={
          <span
            className={cn("text-xs tabular-nums", messageLength > MESSAGE_MAX ? "text-danger" : "text-muted")}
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
          placeholder={t("placeholder")}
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
          className="inline-flex min-h-12 items-center gap-3 btn bg-accent text-on-accent hover:bg-[color-mix(in_oklab,var(--accent)_82%,white)] focus-visible:bg-[color-mix(in_oklab,var(--accent)_82%,white)] disabled:opacity-70"
        >
          {isSubmitting ? t("sending") : t("send")}
          {isSubmitting ? (
            <LoaderCircle aria-hidden strokeWidth={1.5} className="size-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.5}
              className="size-4"
            />
          )}
        </button>
        <p className="max-w-[38ch] text-sm text-muted">{t("note")}</p>
        {/* Announces the wait to screen readers; the button text shows it visually */}
        <p role="status" className="sr-only">
          {isSubmitting ? t("sendingLive") : ""}
        </p>
      </div>

      {/* Outcome when the message couldn't be delivered by the site */}
      <AnimatePresence>
        {(result?.status === "rate_limited" || result?.status === "error") && (
          <motion.div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            className="card focus:outline-none"
          >
            <p className="text-h3">
              {result.status === "rate_limited" ? t("limitTitle") : t("errorTitle")}
            </p>
            <p className="mt-2 text-muted">
              {result.status === "rate_limited" ? t("limitBody") : t("errorBody")}{" "}
              <a href={`mailto:${email}`} lang="en" className="u-link text-fg">
                {email}
              </a>
              .
            </p>
            <a
              href={`mailto:${email}`}
              onClick={(e) => {
                e.currentTarget.href = mailto();
              }}
              className="u-link mt-4 inline-flex min-h-11 items-center gap-2"
            >
              {t("openInApp")}
              <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-accent-ink" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
