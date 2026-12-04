"use client";

import { track } from "@vercel/analytics";
import { CheckCircle2Icon, LoaderCircleIcon, SendIcon } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendInquiry } from "@/app/[lang]/contact/actions";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { type FormState, type InquiryField, budgetOptions, serviceOptions, timelineOptions } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

type FormText = Dictionary["contact"]["form"];

export function InquiryForm({
  locale,
  text,
  services,
  privacyHref,
}: {
  locale: Locale;
  text: FormText;
  /** Service names in the visitor's language, by slug. */
  services: Record<string, string>;
  privacyHref: string;
}) {
  // A new key gives a fresh, empty form after "Send another message".
  const [round, setRound] = useState(0);
  return <FormBody key={round} locale={locale} text={text} services={services} privacyHref={privacyHref} onAgain={() => setRound((r) => r + 1)} />;
}

function FormBody({
  locale,
  text,
  services,
  privacyHref,
  onAgain,
}: {
  locale: Locale;
  text: FormText;
  services: Record<string, string>;
  privacyHref: string;
  onAgain: () => void;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(sendInquiry, { status: "idle" });
  const startedAt = useRef<HTMLInputElement>(null);
  const service = useRef<HTMLSelectElement>(null);
  const alert = useRef<HTMLDivElement>(null);

  // When the form appeared (spam check), and the service chosen on a service page (?service=…).
  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (service.current && wanted && (serviceOptions as readonly string[]).includes(wanted) && !service.current.value) {
      service.current.value = wanted;
    }
  }, []);

  // Move attention to the message after sending, for screen readers and keyboard users.
  useEffect(() => {
    if (state.status !== "idle") alert.current?.focus();
    // Counted in the visit statistics (no personal details).
    if (state.status === "success") track("Inquiry sent", { language: locale });
  }, [state, locale]);

  if (state.status === "success") {
    return (
      <div ref={alert} tabIndex={-1} role="status" className="rounded-2xl border border-sage/30 bg-sage-light/40 p-8 text-center outline-none">
        <CheckCircle2Icon className="mx-auto size-12 text-forest" aria-hidden />
        <h2 className="mt-4 text-2xl">{text.successTitle}</h2>
        <p className="mt-2 text-muted">{text.successText}</p>
        <button type="button" onClick={onAgain} className="mt-6 font-semibold text-forest underline-offset-4 hover:underline">
          {text.sendAnother}
        </button>
      </div>
    );
  }

  const errors = state.status === "error" ? (state.errors ?? {}) : {};
  const values = state.status === "error" ? (state.values ?? {}) : {};
  const message =
    state.status === "error"
      ? { fields: text.checkFields, spam: text.spam, tooMany: text.tooMany, failed: text.failed }[state.reason]
      : null;

  const field = (name: InquiryField) => ({
    id: name,
    name,
    defaultValue: values[name] ?? "",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: cn(
      "mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-charcoal transition-colors placeholder:text-charcoal/40 focus:border-forest focus:ring-2 focus:ring-forest/20 focus:outline-none",
      errors[name] ? "border-red-600" : "border-charcoal/20",
    ),
  });

  const label = (name: InquiryField, title: string, optional = false) => (
    <label htmlFor={name} className="text-sm font-semibold text-charcoal">
      {title}
      {optional && <span className="font-normal text-muted"> ({text.optional})</span>}
    </label>
  );

  const error = (name: InquiryField) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm font-medium text-red-700">
        {text.errors[errors[name]]}
      </p>
    );

  return (
    <form action={action} noValidate className="space-y-5">
      {message && (
        <div ref={alert} tabIndex={-1} role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 outline-none">
          {message}
        </div>
      )}

      <input type="hidden" name="lang" value={locale} />
      <input type="hidden" name="startedAt" ref={startedAt} defaultValue="" />
      {/* Hidden from people; bots fill it in (spam check). */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Redrawn after each try: browsers reset a form after sending, and a redraw is the
          reliable way to show the visitor's answers again, dropdowns included. */}
      <div key={state.status === "error" ? state.attempt : "new"} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("fullName", text.fullName)}
          <input {...field("fullName")} type="text" autoComplete="name" required maxLength={100} />
          {error("fullName")}
        </div>
        <div>
          {label("email", text.email)}
          <input {...field("email")} type="email" autoComplete="email" required maxLength={200} />
          {error("email")}
        </div>
        <div>
          {label("businessName", text.businessName, true)}
          <input {...field("businessName")} type="text" autoComplete="organization" maxLength={150} />
          {error("businessName")}
        </div>
        <div>
          {label("websiteUrl", text.websiteUrl, true)}
          <input {...field("websiteUrl")} type="text" inputMode="url" autoComplete="url" placeholder={text.websiteHint} maxLength={200} />
          {error("websiteUrl")}
        </div>
      </div>

      <div>
        {label("service", text.service)}
        <select {...field("service")} ref={service} required>
          <option value="">{text.choose}</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s === "other" ? text.other : services[s]}
            </option>
          ))}
        </select>
        {error("service")}
      </div>

      <div>
        {label("projectDescription", text.projectDescription)}
        <textarea {...field("projectDescription")} rows={5} required maxLength={4000} placeholder={text.descriptionHint} />
        {error("projectDescription")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("budget", text.budget, true)}
          <select {...field("budget")}>
            <option value="">{text.choose}</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {text.budgets[b]}
              </option>
            ))}
          </select>
          {error("budget")}
        </div>
        <div>
          {label("timeline", text.timeline, true)}
          <select {...field("timeline")}>
            <option value="">{text.choose}</option>
            {timelineOptions.map((t) => (
              <option key={t} value={t}>
                {text.timelines[t]}
              </option>
            ))}
          </select>
          {error("timeline")}
        </div>
      </div>
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {text.privacyNote}{" "}
          <Link href={privacyHref} className="font-semibold text-forest underline-offset-4 hover:underline">
            {text.privacyLink}
          </Link>
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-forest px-6 font-semibold text-white transition-colors hover:bg-forest-dark disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <LoaderCircleIcon className="size-4 animate-spin" aria-hidden /> {text.sending}
            </>
          ) : (
            <>
              {text.send} <SendIcon className="size-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
