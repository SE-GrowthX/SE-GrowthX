"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FieldDef } from "@/lib/admin/config";
import type { EntityFormState } from "@/lib/admin/entity-actions";
import type { FormValues } from "@/lib/admin/form";
import { Notice } from "./notice";
import { IMAGE_FILE_SUFFIX } from "@/lib/admin/form";

const INPUT =
  "mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-charcoal focus:border-orange focus:ring-1 focus:ring-orange";

interface EntityFormProps {
  fields: readonly FieldDef[];
  initial: FormValues;
  action: (state: EntityFormState, formData: FormData) => Promise<EntityFormState>;
  readOnly: boolean;
  savedNotice: boolean;
}

export function EntityForm({ fields, initial, action, readOnly, savedNotice }: EntityFormProps) {
  const [state, formAction] = useActionState(action, { status: "idle" });
  const values = state.values ?? initial;

  return (
    <form action={formAction} className="space-y-6">
      {readOnly && (
        <Notice tone="info">You can view this content but not change it.</Notice>
      )}
      {state.status === "error" && state.message && (
        <Notice tone="error">{state.message}</Notice>
      )}
      {state.status === "saved" && <Notice tone="success">Saved.</Notice>}
      {savedNotice && state.status === "idle" && (
        <Notice tone="success">Saved.</Notice>
      )}

      <fieldset disabled={readOnly} className="space-y-6">
        {fields.map((field) => (
          <FieldInput key={field.name} field={field} value={values[field.name] ?? ""} />
        ))}
      </fieldset>

      {!readOnly && <SubmitButton />}
    </form>
  );
}

function FieldInput({ field, value }: { field: FieldDef; value: string }) {
  const id = `field-${field.name}`;
  const label = (
    <label htmlFor={id} className="block text-sm font-medium text-charcoal">
      {field.label}
      {"required" in field && field.required && (
        <span className="text-red-600"> *</span>
      )}
    </label>
  );
  const help = "help" in field && field.help ? (
    <p className="mt-1 text-xs text-gray-500">{field.help}</p>
  ) : null;

  if (field.type === "checkbox") {
    return (
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={field.name}
          type="checkbox"
          defaultChecked={value === "on"}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-dark focus:ring-orange"
        />
        <div>
          <label htmlFor={id} className="text-sm font-medium text-charcoal">
            {field.label}
          </label>
          {help}
        </div>
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <div>
        {label}
        <select id={id} name={field.name} defaultValue={value} className={INPUT}>
          <option value="">Select…</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {help}
      </div>
    );
  }

  if (field.type === "image") {
    return (
      <div>
        {label}
        {value && (
          <div className="mt-2 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- preview of a stored R2 image */}
            <img src={value} alt="" className="h-20 w-32 rounded-md border border-gray-200 object-cover" />
            <p className="break-all text-xs text-gray-500">Current image: {value}</p>
          </div>
        )}
        <input type="hidden" name={field.name} value={value} />
        <input
          id={id}
          name={field.name + IMAGE_FILE_SUFFIX}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="mt-2 block w-full text-sm text-charcoal file:mr-4 file:rounded-lg file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-medium hover:file:bg-gray-200"
        />
        {help}
      </div>
    );
  }

  if (field.type === "textarea" || field.type === "lines" || field.type === "json") {
    const mono = field.type === "json" ? "font-mono text-xs" : "";
    return (
      <div>
        {label}
        <textarea
          id={id}
          name={field.name}
          defaultValue={value}
          rows={field.type === "textarea" ? 4 : 6}
          className={`${INPUT} ${mono}`}
        />
        {help}
      </div>
    );
  }

  if (field.type === "number") {
    return (
      <div>
        {label}
        <input
          id={id}
          name={field.name}
          type="number"
          inputMode="numeric"
          min={field.min}
          max={field.max}
          defaultValue={value}
          className={INPUT}
        />
        {help}
      </div>
    );
  }

  return (
    <div>
      {label}
      <input
        id={id}
        name={field.name}
        type={field.type}
        defaultValue={value}
        className={INPUT}
      />
      {help}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover disabled:opacity-60"
    >
      {pending ? "Saving…" : "Save changes"}
    </button>
  );
}
