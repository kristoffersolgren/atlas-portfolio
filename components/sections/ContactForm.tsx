"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { DUR, EASE_OUT_EXPO } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const reduced = usePrefersReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  async function onSubmit(values: ContactInput) {
    setServerError(null);
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Could not send the message.");
      }
      reset();
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <SuccessState key="success" reduced={reduced} onReset={() => setStatus("idle")} />
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: DUR.base, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-6"
          >
            {/* Honeypot — visually hidden, off the tab order, ignored by SRs. */}
            <div aria-hidden className="absolute left-[-9999px] top-0" tabIndex={-1}>
              <label>
                Company
                <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </label>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field
                label="Name"
                error={errors.name?.message}
                input={
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Cooper"
                    aria-invalid={!!errors.name}
                    className="field"
                    {...register("name")}
                  />
                }
              />
              <Field
                label="Email"
                error={errors.email?.message}
                input={
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="jane@studio.com"
                    aria-invalid={!!errors.email}
                    className="field"
                    {...register("email")}
                  />
                }
              />
            </div>

            <Field
              label="Message"
              error={errors.message?.message}
              input={
                <textarea
                  rows={5}
                  placeholder="Tell me about the project…"
                  aria-invalid={!!errors.message}
                  className="field"
                  {...register("message")}
                />
              }
            />

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send message"}
                <ArrowUpRight size={16} />
              </button>

              {status === "error" && serverError && (
                <p role="alert" className="label-mono text-signal">
                  {serverError}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Label + input + inline error, stacked. Keeps spacing consistent across fields. */
function Field({
  label,
  input,
  error,
}: {
  label: string;
  input: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="label-mono">{label}</span>
      {input}
      <AnimatePresence initial={false}>
        {error && (
          <motion.span
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DUR.fast, ease: EASE_OUT_EXPO }}
            className="label-mono text-signal"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

/** The smooth confirmation that replaces the form once a message goes through. */
function SuccessState({ reduced, onReset }: { reduced: boolean; onReset: () => void }) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO }}
      className="flex flex-col items-start gap-6 py-4"
    >
      <motion.span
        initial={reduced ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay: reduced ? 0 : 0.1 }}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-positive/40 text-positive"
      >
        <motion.span
          initial={reduced ? false : { scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: DUR.base, ease: EASE_OUT_EXPO, delay: reduced ? 0 : 0.3 }}
        >
          <Check size={22} />
        </motion.span>
      </motion.span>

      <div className={cn("flex flex-col gap-2")}>
        <p className="text-display text-2xl md:text-3xl">Message sent.</p>
        <p className="text-muted max-w-measure">
          Thanks for reaching out — I&apos;ll get back to you shortly.
        </p>
      </div>

      <button type="button" onClick={onReset} className="label-mono link-underline">
        Send another →
      </button>
    </motion.div>
  );
}
