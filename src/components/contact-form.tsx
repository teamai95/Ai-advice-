"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile } from "@marsidev/react-turnstile";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { submitEnquiry } from "@/app/actions";
import { enquirySchema, type EnquiryInput } from "@/lib/schema";
import { serviceOptions, site } from "@/lib/site";
import type { ContactConfig } from "@/content/types";
import { CalendlyDialog } from "./calendly-dialog";

type Status = { type: "idle" } | { type: "ok" | "error"; text: string };

export function ContactForm({
  form,
  defaultService,
}: {
  form: ContactConfig["form"];
  defaultService?: string;
}) {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [pending, start] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      company: "",
      subject: (serviceOptions as readonly string[]).includes(defaultService ?? "")
        ? (defaultService as EnquiryInput["subject"])
        : form.serviceLabel
          ? undefined
          : "Not sure yet",
      goal: "",
      consent: false,
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(
    (data) => {
      if (form.consent && !data.consent) {
        setError("consent", { message: "Please tick the box to continue" });
        setStatus({ type: "error", text: "Please complete the highlighted fields." });
        return;
      }
      setStatus({ type: "idle" });
      start(async () => {
        try {
          const res = await submitEnquiry(data);
          if (res.ok) {
            setStatus({ type: "ok", text: "Thanks! We’ll be in touch within one business day." });
            reset();
          } else {
            setStatus({ type: "error", text: res.error });
          }
        } catch {
          setStatus({ type: "error", text: "Something went wrong. Please try again or email us." });
        }
      });
    },
    () => setStatus({ type: "error", text: "Please complete the highlighted fields." }),
  );

  const err = (k: keyof EnquiryInput) => (errors[k] ? "err" : undefined);
  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.7, ease: "easeOut" as const, delay: 0.08 },
      };

  return (
    <motion.form id="form" noValidate onSubmit={onSubmit} {...motionProps}>
      <div className="fic">
        <svg
          width="38"
          height="38"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
          <path d="M15 3a6 6 0 0 1 6 6M15 6.5a2.5 2.5 0 0 1 2.5 2.5" />
        </svg>
      </div>
      <h3 className="ft">{form.title}</h3>
      {form.sub ? <p className="fs">{form.sub}</p> : null}

      <div className="fld">
        <label htmlFor="n">Name</label>
        <input
          id="n"
          autoComplete="name"
          className={err("name")}
          aria-invalid={!!errors.name}
          {...register("name")}
        />
      </div>
      {form.phoneLabel ? (
        <>
          <div className="f2">
            <div className="fld">
              <label htmlFor="ph">{form.phoneLabel}</label>
              <input id="ph" type="tel" autoComplete="tel" {...register("phone")} />
            </div>
            <div className="fld">
              <label htmlFor="e">{form.emailLabel}</label>
              <input
                id="e"
                type="email"
                autoComplete="email"
                className={err("email")}
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </div>
          </div>
          <div className="f2">
            <div className="fld">
              <label htmlFor="c">{form.companyLabel}</label>
              <input id="c" autoComplete="organization" {...register("company")} />
            </div>
            <div className="fld">
              <label htmlFor="s">{form.serviceLabel}</label>
              <select
                id="s"
                className={err("subject")}
                aria-invalid={!!errors.subject}
                {...register("subject")}
              >
                <option value="">Select</option>
                {serviceOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="f2">
            <div className="fld">
              <label htmlFor="e">{form.emailLabel}</label>
              <input
                id="e"
                type="email"
                autoComplete="email"
                className={err("email")}
                aria-invalid={!!errors.email}
                {...register("email")}
              />
            </div>
            <div className="fld">
              <label htmlFor="c">{form.companyLabel}</label>
              <input id="c" autoComplete="organization" {...register("company")} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="g">{form.goalLabel}</label>
            <input id="g" {...register("goal")} />
          </div>
        </>
      )}
      <div className="fld">
        <label htmlFor="m">{form.messageLabel}</label>
        <textarea
          id="m"
          rows={4}
          placeholder={form.messagePlaceholder}
          className={err("message")}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
      </div>
      {form.consent ? (
        <label className={`consent ${errors.consent ? "err" : ""}`}>
          <input type="checkbox" {...register("consent")} />
          <span>{form.consent}</span>
        </label>
      ) : null}

      {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {site.turnstileSiteKey ? (
        <Turnstile
          siteKey={site.turnstileSiteKey}
          options={{ size: "flexible", theme: "light" }}
          onSuccess={(token) => setValue("turnstileToken", token)}
          onExpire={() => setValue("turnstileToken", "")}
        />
      ) : null}

      <p className="small">
        We only use your details to reply to your enquiry. See our{" "}
        <Link href="/privacy" style={{ textDecoration: "underline" }}>
          Privacy Policy
        </Link>
        .
      </p>
      <button className="btn btn-p" type="submit" id="sb" disabled={pending}>
        {pending ? "Sending…" : form.submit}
      </button>
      <div
        id="fmsg"
        role="status"
        aria-live="polite"
        style={{ color: status.type === "ok" ? "#1a9b5b" : "#e5484d" }}
      >
        {status.type === "idle" ? "" : status.text}
      </div>
      <CalendlyDialog />
    </motion.form>
  );
}
