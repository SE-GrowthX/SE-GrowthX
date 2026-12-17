"use client";

import Link from "next/link";
import { useActionState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type ContactFormState } from "@/app/(site)/contact/actions";
import {
  STORAGE_KEY,
  parseAttribution,
  type Attribution,
} from "@/lib/tracking/attribution";
import { TurnstileWidget } from "./turnstile-widget";

const SERVICE_OPTIONS = [
  { value: "ai_chatbot", label: "AI agent / chatbot" },
  { value: "automation", label: "Workflow automation" },
  { value: "web_saas", label: "Web / SaaS development" },
  { value: "design", label: "Graphic design" },
  { value: "video", label: "Video editing" },
  { value: "marketing", label: "Digital marketing" },
  { value: "other", label: "Something else" },
];

const BUDGET_OPTIONS = [
  { value: "under_2k", label: "Under $2,000" },
  { value: "2k_5k", label: "$2,000 – $5,000" },
  { value: "5k_15k", label: "$5,000 – $15,000" },
  { value: "15k_plus", label: "$15,000+" },
  { value: "not_sure", label: "Not sure yet" },
];

const INITIAL: ContactFormState = { status: "idle", attempt: 0 };

function noopSubscribe() {
  return () => {};
}

const INPUT =
  "mt-1 block w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-gray-400 focus:border-orange focus:ring-1 focus:ring-orange";

interface ContactFormProps {
  defaultService?: string;
  turnstileSiteKey: string;
}

export function ContactForm({ defaultService, turnstileSiteKey }: ContactFormProps) {
  const [state, formAction] = useActionState(submitContact, INITIAL);
  // Reads the saved attribution on the client only. The server snapshot is null,
  // so the hidden fields start empty and fill in after hydration.
  const storedAttribution = useSyncExternalStore(
    noopSubscribe,
    () => window.sessionStorage.getItem(STORAGE_KEY),
    () => null
  );
  const attribution: Attribution = parseAttribution(storedAttribution);

  const values = state.values ?? {};
  const errors = state.fieldErrors ?? {};
  const serviceDefault = values.service_need ?? defaultService ?? "";

  return (
    <form action={formAction} className="mt-8 space-y-6" noValidate>
      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.message}
        </p>
      )}

      <TextField id="full_name" label="Full name" required error={errors.full_name} defaultValue={values.full_name} autoComplete="name" />
      <TextField id="email" label="Work email" type="email" required error={errors.email} defaultValue={values.email} autoComplete="email" />
      <TextField id="company" label="Company or website" error={errors.company} defaultValue={values.company} autoComplete="organization" />

      <SelectField id="service_need" label="What do you need?" required options={SERVICE_OPTIONS} defaultValue={serviceDefault} error={errors.service_need} />
      <SelectField id="budget_range" label="Budget range" options={BUDGET_OPTIONS} defaultValue={values.budget_range ?? ""} placeholder="Prefer not to say" error={errors.budget_range} />

      <div>
        <label htmlFor="details" className="block text-sm font-medium text-charcoal">
          Project details <span className="text-red-600">*</span>
        </label>
        <textarea
          id="details"
          name="details"
          rows={5}
          required
          defaultValue={values.details}
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? "details-error" : undefined}
          placeholder="Tell us about your project, goals and timeline."
          className={`${INPUT} ${errors.details ? "border-red-500" : "border-gray-300"}`}
        />
        <FieldError id="details-error" message={errors.details} />
      </div>

      {/* Hidden from people, filled in only by bots. */}
      <div className="absolute -left-[9999px] h-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website_confirm">Leave this field empty</label>
        <input id="website_confirm" name="website_confirm" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <input type="hidden" name="utm_source" value={attribution.utm_source ?? ""} />
      <input type="hidden" name="utm_medium" value={attribution.utm_medium ?? ""} />
      <input type="hidden" name="utm_campaign" value={attribution.utm_campaign ?? ""} />
      <input type="hidden" name="landing_page" value={attribution.landing_page ?? ""} />
      <input type="hidden" name="referrer" value={attribution.referrer ?? ""} />

      <TurnstileWidget key={state.attempt} siteKey={turnstileSiteKey} resetKey={state.attempt} />

      <p className="text-xs text-gray-500">
        We use your details only to reply to your message. Read our{" "}
        <Link href="/privacy" className="font-medium text-orange-dark hover:text-orange-hover">
          Privacy Policy
        </Link>
        .
      </p>

      <SubmitButton />
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-700">
      {message}
    </p>
  );
}

function TextField({
  id,
  label,
  error,
  required,
  type = "text",
  defaultValue,
  autoComplete,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
  defaultValue?: string;
  autoComplete?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-charcoal">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        defaultValue={defaultValue}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${INPUT} ${error ? "border-red-500" : "border-gray-300"}`}
      />
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SelectField({
  id,
  label,
  options,
  defaultValue,
  required,
  placeholder,
  error,
}: {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-charcoal">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <select
        id={id}
        name={id}
        required={required}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`${INPUT} ${error ? "border-red-500" : "border-gray-300"}`}
      >
        <option value="">{placeholder ?? "Select one"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}
