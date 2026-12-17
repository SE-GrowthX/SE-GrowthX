import type { EntityConfig, FieldDef } from "./config";

export type Row = Record<string, unknown>;
export type FormValues = Record<string, string>;

type ParseResult = { row: Row } | { error: string };

// Form field name for the file picker of an image field, e.g. cover_image_url__file.
export const IMAGE_FILE_SUFFIX = "__file";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_PATTERN = /^(https:\/\/|\/)[^\s]*$/;

function readText(formData: FormData, name: string): string {
  const raw = formData.get(name);
  return typeof raw === "string" ? raw.trim() : "";
}

function parseField(field: FieldDef, formData: FormData): { value: unknown; error?: string } {
  const text = readText(formData, field.name);

  if (field.type === "checkbox") {
    return { value: formData.get(field.name) === "on" };
  }

  if (field.type === "lines") {
    return {
      value: text
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    };
  }

  if (field.type === "json") {
    if (!text) return { value: [] };
    try {
      const parsed: unknown = JSON.parse(text);
      if (!Array.isArray(parsed)) {
        return { value: null, error: `${field.label} must be a JSON array.` };
      }
      return { value: parsed };
    } catch {
      return { value: null, error: `${field.label} is not valid JSON.` };
    }
  }

  if (field.type === "image") {
    // The file itself is uploaded before parsing; this field carries the stored URL.
    if (!text) return { value: null };
    if (!URL_PATTERN.test(text)) return { value: null, error: `${field.label} has an invalid image address.` };
    return { value: text };
  }

  if (field.type === "number") {
    if (!text) {
      return field.required
        ? { value: null, error: `${field.label} is required.` }
        : { value: null };
    }
    const n = Number(text);
    if (!Number.isInteger(n) || n < field.min || n > field.max) {
      return {
        value: null,
        error: `${field.label} must be a whole number from ${field.min} to ${field.max}.`,
      };
    }
    return { value: n };
  }

  if (field.type === "select") {
    if (!text) {
      return field.required
        ? { value: null, error: `${field.label} is required.` }
        : { value: null };
    }
    if (!field.options.includes(text)) {
      return { value: null, error: `${field.label} has an invalid value.` };
    }
    return { value: text };
  }

  if (!text) {
    return field.required
      ? { value: null, error: `${field.label} is required.` }
      : { value: null };
  }

  if (field.type === "email" && !EMAIL_PATTERN.test(text)) {
    return { value: null, error: `${field.label} must be a valid email.` };
  }

  if (field.type === "url" && !URL_PATTERN.test(text)) {
    return { value: null, error: `${field.label} must start with https:// or /.` };
  }

  if (field.type === "text" && field.name === "slug" && !SLUG_PATTERN.test(text)) {
    return {
      value: null,
      error: "Slug can only contain lowercase letters, numbers and hyphens.",
    };
  }

  return { value: text };
}

export function parseEntityForm(config: EntityConfig, formData: FormData): ParseResult {
  const row: Row = {};

  for (const field of config.fields) {
    const { value, error } = parseField(field, formData);
    if (error) return { error };
    row[field.name] = value;
  }

  for (const field of config.fields) {
    if (field.type === "text" && field.altFor) {
      const image = row[field.altFor];
      if (image && !row[field.name]) {
        return { error: `${field.label} is required when an image is set.` };
      }
    }
  }

  return { row };
}

export function toFormValues(config: EntityConfig, row: Row | null): FormValues {
  const values: FormValues = {};

  for (const field of config.fields) {
    const value = row?.[field.name];

    if (field.type === "checkbox") {
      values[field.name] = value === true ? "on" : "";
    } else if (field.type === "lines") {
      values[field.name] = Array.isArray(value) ? value.join("\n") : "";
    } else if (field.type === "json") {
      values[field.name] =
        value === null || value === undefined ? "" : JSON.stringify(value, null, 2);
    } else {
      values[field.name] = value === null || value === undefined ? "" : String(value);
    }
  }

  return values;
}

export function formDataToValues(formData: FormData): FormValues {
  const values: FormValues = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}
