"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CONSENT_CHANGED_EVENT,
  OPEN_CONSENT_EVENT,
  applyConsent,
  gpcEnabled,
  parseConsentCookie,
  writeConsentCookie,
} from "@/lib/consent/consent";

type Choice = { analytics: boolean; marketing: boolean };

const NO_CHOICE: Choice = { analytics: false, marketing: false };
const BUTTON =
  "inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors";

// Subscribes to cookie changes and to the event the banner opens from.
// Used instead of effects so that no state is set during an effect.
function subscribeToConsent(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
}

function readCookies() {
  return document.cookie;
}

function serverCookies() {
  return "";
}

function subscribeNoop() {
  return () => {};
}

export function ConsentBanner() {
  const cookies = useSyncExternalStore(subscribeToConsent, readCookies, serverCookies);
  const gpc = useSyncExternalStore(subscribeNoop, gpcEnabled, () => false);
  const saved = parseConsentCookie(cookies);

  const [forceOpen, setForceOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Choice>(NO_CHOICE);

  // The footer's "Cookie settings" link reopens the banner in manage mode.
  useEffect(() => {
    function openSettings() {
      setDraft(parseConsentCookie(document.cookie) ?? NO_CHOICE);
      setEditing(true);
      setForceOpen(true);
    }
    window.addEventListener(OPEN_CONSENT_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, openSettings);
  }, []);

  const open = !saved || forceOpen;
  if (!open) return null;

  function save(next: Choice) {
    const final = { analytics: next.analytics, marketing: next.marketing && !gpc };
    writeConsentCookie(final);
    applyConsent(final);
    setForceOpen(false);
    setEditing(false);
  }

  function startManaging() {
    setDraft(saved ?? NO_CHOICE);
    setEditing(true);
  }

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
                checked={draft.analytics}
                onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-dark focus:ring-orange"
              />
              <span>
                <span className="font-medium">Analytics</span>
                <span className="block text-gray-500">Measures page visits and how people use the site.</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm text-charcoal">
              <input
                type="checkbox"
                checked={draft.marketing && !gpc}
                disabled={gpc}
                onChange={(e) => setDraft({ ...draft, marketing: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-gray-300 text-orange-dark focus:ring-orange disabled:opacity-50"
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
            onClick={() => save(NO_CHOICE)}
            className={`${BUTTON} border border-charcoal text-charcoal hover:bg-gray-50`}
          >
            Reject non-essential
          </button>
          {editing ? (
            <button
              type="button"
              onClick={() => save(draft)}
              className={`${BUTTON} bg-orange-dark text-white hover:bg-orange-hover`}
            >
              Save my choices
            </button>
          ) : (
            <button
              type="button"
              onClick={startManaging}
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
