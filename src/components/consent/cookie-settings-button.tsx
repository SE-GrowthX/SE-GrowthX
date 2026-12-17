"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/consent/consent";

export function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className="text-left text-sm text-gray-400 transition-colors hover:text-white"
    >
      {label}
    </button>
  );
}
