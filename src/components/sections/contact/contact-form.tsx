"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { ArrowRight, Check, CircleAlert, LoaderCircle } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useId, useState, type ReactNode } from "react";
import { useForm, useWatch, type FieldError } from "react-hook-form";
import { Connection } from "@/components/sections/contact/connection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { CONTACT_FIELD_LIMITS, contactSchema, type ContactValues } from "@/lib/contact";
import { submitContact } from "@/lib/contact-api";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

interface FieldProps {
  id: string;
  label: string;
  error?: FieldError;
  /** Shows a tick once the field is filled in correctly. */
  valid?: boolean;
  hint?: ReactNode;
  children: ReactNode;
}

function Field({ id, label, error, valid, hint, children }: FieldProps) {
  return (
    <div className="group/field">
      <div className="flex min-h-6 items-center justify-between gap-3">
        <Label
          htmlFor={id}
          className="text-sm font-medium text-foreground/85 transition-colors duration-300 group-focus-within/field:text-primary"
        >
          {label}
        </Label>
        {hint}
        {valid ? <Check aria-hidden className="size-4 text-primary" /> : null}
      </div>
      <div className="relative mt-1">
        {/* Light that rises from the line while the field is in use */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 origin-bottom scale-y-50 bg-linear-to-t from-primary/10 to-transparent opacity-0 transition-[scale,opacity] duration-500 ease-[var(--ease-premium)] group-focus-within/field:scale-y-100 group-focus-within/field:opacity-100"
        />
        {children}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-premium)] group-focus-within/field:scale-x-100",
            error ? "bg-destructive" : "bg-primary"
          )}
        />
      </div>
      {/* Always takes up its line, so an error never moves the form */}
      <div id={`${id}-error`} role={error ? "alert" : undefined} className="min-h-8 pt-1.5 text-sm text-destructive">
        <AnimatePresence initial={false} mode="wait">
          {error?.message ? (
            <m.p
              key={error.message}
              className="flex items-start gap-2"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
              {error.message}
            </m.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

const fieldClass =
  "relative block h-14 rounded-none border-0 border-b border-line-strong bg-transparent px-0 font-display text-xl font-light shadow-none transition-[border-color,padding] duration-500 ease-[var(--ease-premium)] placeholder:text-muted-foreground/80 hover:border-foreground/40 focus-visible:border-line-strong focus-visible:ring-0 motion-safe:focus-visible:px-3 aria-invalid:border-destructive aria-invalid:ring-0 md:text-xl dark:bg-transparent";

const FIELDS = ["name", "email", "message"] as const;
/** Whether one field passes the shared rules, without showing an error for it. */
const passes = (field: keyof ContactValues, value: string | undefined) =>
  contactSchema.pick([field]).isValidSync({ [field]: value });

export function ContactForm({ email, owner }: { email: string | null; owner: string }) {
  const uid = useId();
  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message` };
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: yupResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", message: "" },
  });

  const values = useWatch({ control });
  const messageLength = values.message?.length ?? 0;
  const valid = {
    name: passes("name", values.name),
    email: passes("email", values.email),
    message: passes("message", values.message),
  };

  const completed = FIELDS.filter((field) => valid[field]).length;
  const sent = status.state === "success" && completed === 0;

  const onSubmit = async (values: ContactValues) => {
    setStatus({ state: "idle" });
    const result = await submitContact(values);
    if (result.success) {
      reset();
      setStatus({ state: "success", message: result.message });
      trackEvent("contact_form_submit");
      return;
    }
    for (const field of ["message", "email", "name"] as const) {
      const message = result.errors?.[field];
      // Last call wins the focus, so the topmost invalid field ends up focused.
      if (message) setError(field, { type: "server", message }, { shouldFocus: true });
    }
    setStatus({ state: "error", message: result.message });
  };

  const describedBy = (key: keyof typeof ids, extra?: string) =>
    [errors[key] ? `${ids[key]}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form onSubmit={handleSubmit(onSubmit, () => setStatus({ state: "idle" }))} noValidate aria-busy={isSubmitting}>
      <Connection visitor={values.name} owner={owner} completed={completed} sending={isSubmitting} sent={sent} />

      <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        <Field id={ids.name} label="Name" error={errors.name} valid={valid.name}>
          <Input
            id={ids.name}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={fieldClass}
            {...register("name")}
          />
        </Field>
        <Field id={ids.email} label="Email" error={errors.email} valid={valid.email}>
          <Input
            id={ids.email}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={fieldClass}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="mt-2">
        <Field
          id={ids.message}
          label="Message"
          error={errors.message}
          hint={
            <span
              id={`${ids.message}-count`}
              className={cn(
                "text-sm text-muted-foreground tabular-nums transition-colors",
                messageLength > CONTACT_FIELD_LIMITS.message && "text-destructive"
              )}
            >
              {messageLength}/{CONTACT_FIELD_LIMITS.message}
            </span>
          }
        >
          <Textarea
            id={ids.message}
            rows={6}
            placeholder="Tell me about your project, timeline and goals…"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message", `${ids.message}-count`)}
            className={cn(fieldClass, "h-auto min-h-40 resize-none py-4 leading-relaxed")}
            {...register("message")}
          />
        </Field>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="group mt-2 h-16 w-full justify-between rounded-sm bg-primary px-7 text-lg font-medium text-primary-foreground transition-colors duration-500 hover:bg-accent disabled:opacity-70 sm:w-72"
      >
        {isSubmitting ? "Sending…" : "Send message"}
        {isSubmitting ? (
          <LoaderCircle aria-hidden className="size-5 animate-spin" />
        ) : (
          // One arrow leaves to the right as the next arrives from the left
          <span aria-hidden className="relative block size-5 overflow-hidden">
            <ArrowRight className="absolute inset-0 size-5 transition-transform duration-500 ease-[var(--ease-premium)] motion-safe:group-hover:translate-x-full" />
            <ArrowRight className="absolute inset-0 size-5 -translate-x-full transition-transform duration-500 ease-[var(--ease-premium)] motion-safe:group-hover:translate-x-0" />
          </span>
        )}
      </Button>

      <div aria-live="polite" className="mt-6">
        <AnimatePresence initial={false} mode="wait">
          {status.state === "idle" ? null : (
            <m.div
              key={status.state}
              role={status.state === "error" ? "alert" : undefined}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_PREMIUM }}
              className="flex items-start gap-4 border-t border-line pt-6"
            >
              {status.state === "success" ? (
                <>
                  <svg viewBox="0 0 40 40" fill="none" aria-hidden className="size-10 shrink-0 stroke-primary" strokeWidth={1.5}>
                    <circle cx={20} cy={20} r={19} className="fill-primary/10" />
                    <m.path
                      d="M12 20.5l5.5 5.5L28.5 15"
                      strokeWidth={2}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2, ease: EASE_PREMIUM }}
                    />
                  </svg>
                  <p className="pt-1.5 text-lg leading-snug">{status.message}</p>
                </>
              ) : (
                <>
                  <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-destructive" />
                  <p className="leading-relaxed text-foreground/90">
                    {status.message}
                    {email ? (
                      <>
                        {" "}
                        You can also write to{" "}
                        <a href={`mailto:${email}`} className="text-primary underline underline-offset-4 [overflow-wrap:anywhere]">
                          {email}
                        </a>
                        .
                      </>
                    ) : null}
                  </p>
                </>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
