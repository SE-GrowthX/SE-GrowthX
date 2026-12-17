"use client";

import { useEffect, useState } from "react";
import {
  OPEN_CONSENT_EVENT,
  applyConsent,
  gpcEnabled,
  readConsentCookie,
  writeConsentCookie,
} from "@/lib/consent/consent";

type Choice = { analytics: boolean; marketing: boolean };

const BUTTON =
  "inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors";

export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [choice, setChoice] = useState<Choice>({ analytics: false, marketing: false });
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    const isGpc = gpcEnabled();
    setGpc(isGpc);
    const saved = readConsentCookie();
    if (saved) {
      setChoice({ analytics: saved.analytics, marketing: saved.marketing && !isGpc });
    } else {
      setOpen(true);
    }

    function openSettings() {
      setEditing(true);
      setOpen(true);
    }
    window.addEventListener(OPEN_CONSENT_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, openSettings);
  }, []);

  function save(next: Choice) {
    const final = { analytics: next.analytics, marketing: next.marketing && !gpc };
    writeConsentCookie(final);
    applyConsent(final);
    setChoice(final);
    setOpen(false);
    setEditing(false);
  }

  if (!open) return null;

  return (
    <div
      role="region"
      aria-labelledby="consent-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white p-4 shadow-2xl sm:p-6"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="consent-title" className="text-base font-semibold text-charcoal">
          Your privacy choices
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          We use necessary cookies to run this site. With your permission we also use analytics
          cookies to understand how the site is used, and marketing cookies to measure our ads.
          We do not sell your personal information.
        </p>
        {gpc && (
          <p className="mt-2 text-sm text-gray-600">
            Your browser sends a Global Privacy Control signal. We treat it as an opt-out of
            marketing cookies and sharing.
          </p>
        )}

        {editing && (
          <fieldset className="mt-4 space-y-3">
            <legend className="sr-only">Choose which optional cookies to allow</legend>
            <label className="flex items-start gap-3 text-sm text-charcoal">
              <input
                type="checkbox"
                checked={choice.analytics}
                onChange={(e) => setChoice({ ...choice, analytics: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-orange focus:ring-orange"
              />
              <span>
                <span className="font-medium">Analytics</span>
                <span className="block text-gray-500">Measures page visits and how people use the site.</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm text-charcoal">
              <input
                type="checkbox"
                checked={choice.marketing && !gpc}
                disabled={gpc}
                onChange={(e) => setChoice({ ...choice, marketing: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-orange focus:ring-orange disabled:opacity-50"
              />
              <span>
                <span className="font-medium">Marketing</span>
                <span className="block text-gray-500">Measures our ad campaigns and LinkedIn activity.</span>
              </span>
            </label>
          </fieldset>
        )}

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => save({ analytics: true, marketing: true })}
            className={`${BUTTON} bg-charcoal text-white hover:bg-gray-700`}
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => save({ analytics: false, marketing: false })}
            className={`${BUTTON} border border-charcoal text-charcoal hover:bg-gray-50`}
          >
            Reject non-essential
          </button>
          {editing ? (
            <button
              type="button"
              onClick={() => save(choice)}
              className={`${BUTTON} bg-orange text-white hover:bg-orange-hover`}
            >
              Save my choices
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className={`${BUTTON} text-charcoal underline underline-offset-4 hover:text-orange`}
            >
              Manage choices
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
