"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { sendContact } from "@/features/contact/contact-action";
import {
  CONTACT_REASONS,
  REASON_KEYS,
  MESSAGE_MAX,
  contactSchema,
  type ContactInput,
  type ContactResult,
} from "@/features/contact/contact-schema";
import { DUR, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Boxed fields, same 2px corner and border as the topic chips. Focus: the
// border turns accent and doubles (inset shadow, so nothing shifts).
const fieldCls =
  "mt-2 block w-full min-h-12 rounded-2xl border border-border-strong bg-surface/60 px-4.5 py-3 text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-(--dur-micro) hover:border-muted focus:border-accent-text focus:shadow-[inset_0_0_0_1px_var(--accent-text)] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-danger";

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
    <div className="group/field">
      <div className="flex items-baseline justify-between gap-4">
        {/* Focus: the label lifts 2px and takes the accent tint */}
        <label
          htmlFor={id}
          className="text-ui inline-block font-medium transition-[translate,color] duration-(--dur-small) ease-out group-focus-within/field:-translate-y-0.5 group-focus-within/field:text-accent-text"
        >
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

type Phase = "idle" | "loading" | "success" | "error";

/** The check draws itself (a path, pathLength 0 → 1) */
function DrawnCheck() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round">
      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: DUR.medium, ease: EASE.out, delay: 0.05 }} />
    </svg>
  );
}

/**
 * Send button (Motion): idle → loading (spinner) → success (a drawn check,
 * "Message sent") → error (a short horizontal shake, twice). Every label
 * sits in the same grid cell, so the width never changes.
 */
function SendButton({ phase, shakes, labels }: { phase: Phase; shakes: number; labels: Record<"idle" | "loading" | "success", string> }) {
  const [scope, animate] = useAnimate<HTMLButtonElement>();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!shakes || reduced || !scope.current) return;
    void animate(scope.current, { x: [0, -6, 6, -6, 6, 0] }, { duration: DUR.small + DUR.micro / 3, ease: "linear" });
  }, [shakes, reduced, animate, scope]);

  const show = phase === "error" ? "idle" : phase;
  const states = [
    { key: "idle", text: labels.idle, icon: <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-4 transition-transform duration-(--dur-micro) ease-out group-hover/send:translate-x-[3px] group-hover/send:-translate-y-[3px]" /> },
    { key: "loading", text: labels.loading, icon: <LoaderCircle aria-hidden strokeWidth={1.5} className="size-4 animate-spin motion-reduce:animate-none" /> },
    { key: "success", text: labels.success, icon: show === "success" ? <DrawnCheck /> : <span className="size-4" /> },
  ] as const;

  return (
    <button
      ref={scope}
      type="submit"
      disabled={phase === "loading" || phase === "success"}
      className={cn(
        "btn group/send grid bg-accent text-on-accent hover:bg-accent-hover hover:shadow-[0_10px_32px_-8px_var(--glow)] disabled:opacity-100",
        phase === "success" && "bg-success text-bg hover:bg-success",
      )}
    >
      {states.map((st) => (
        <motion.span
          key={st.key}
          aria-hidden={st.key !== show}
          initial={false}
          animate={st.key === show ? { opacity: 1, y: 0 } : { opacity: 0, y: st.key === "idle" ? -6 : 6 }}
          transition={reduced ? { duration: 0 } : st.key === show ? { duration: DUR.small, ease: EASE.out } : { duration: DUR.micro, ease: EASE.exit }}
          className={cn("col-start-1 row-start-1 inline-flex items-center justify-center gap-3", st.key !== show && "pointer-events-none")}
        >
          {st.text}
          {st.icon}
        </motion.span>
      ))}
    </button>
  );
}

/**
 * Contact form: React Hook Form + Zod on the client, re-validated on the
 * server (features/contact/contact-action.ts sends it with Resend). Errors appear after a field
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
  const [phase, setPhase] = useState<Phase>("idle");
  const [shakes, setShakes] = useState(0);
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

  const fail = (res: ContactResult) => {
    setPhase("error");
    setShakes((n) => n + 1);
    setResult(res);
  };

  const onSubmit = async (values: ContactInput) => {
    setResult(null);
    setPhase("loading");
    try {
      const res = await sendContact(values);
      if (res.status === "invalid") {
        for (const [key, message] of Object.entries(res.fieldErrors)) {
          setError(key as keyof ContactInput, { message }, { shouldFocus: true });
        }
        return fail(res);
      }
      if (res.status !== "sent") return fail(res);
      // The button shows "Message sent" for a moment, then the thank-you
      setPhase("success");
      await new Promise((r) => setTimeout(r, 1100));
      setResult(res);
    } catch {
      fail({ status: "error" });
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
      <motion.div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.medium, ease: EASE.out }}
        className={cn("rounded-[var(--radius-card)] bg-surface p-8 focus:outline-none", className)}
      >
        <p className="text-label text-muted">{t("sentLabel")}</p>
        <p className="text-h3 mt-3">{t("sentTitle")}</p>
        <button
          type="button"
          onClick={() => {
            reset();
            setResult(null);
            setPhase("idle");
          }}
          className="link-draw mt-6 inline-flex min-h-11 items-center"
        >
          {t("sendAnother")}
        </button>
      </motion.div>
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
                  "inline-flex min-h-11 items-center rounded-full border border-border-strong px-4 text-ui transition-colors duration-(--dur-micro)",
                  "peer-hover:border-muted peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-text",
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
        <SendButton phase={phase === "success" ? phase : isSubmitting ? "loading" : phase} shakes={shakes} labels={{ idle: t("send"), loading: t("sending"), success: t("sentLabel") }} />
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
            transition={{ duration: DUR.medium, ease: EASE.out }}
            className="rounded-[var(--radius-card)] bg-surface p-6 focus:outline-none"
          >
            <p className="text-h3">
              {result.status === "rate_limited" ? t("limitTitle") : t("errorTitle")}
            </p>
            <p className="mt-2 text-muted">
              {result.status === "rate_limited" ? t("limitBody") : t("errorBody")}{" "}
              <a href={`mailto:${email}`} lang="en" className="link-draw text-fg">
                {email}
              </a>
              .
            </p>
            <a
              href={`mailto:${email}`}
              onClick={(e) => {
                e.currentTarget.href = mailto();
              }}
              className="link-draw mt-4 inline-flex min-h-11 items-center gap-2"
            >
              {t("openInApp")}
              <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-accent-text" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
