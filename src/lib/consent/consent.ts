declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const CONSENT_COOKIE = "sg_consent";

export const CONSENT_VERSION = 1;
export const OPEN_CONSENT_EVENT = "sg:open-consent";

const ONE_HUNDRED_EIGHTY_DAYS = 60 * 60 * 24 * 180;

export interface ConsentChoice {
  v: number;
  analytics: boolean;
  marketing: boolean;
}

export interface ConsentSignals {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
}

export function gpcEnabled(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export const CONSENT_CHANGED_EVENT = "sg:consent-changed";

export function parseConsentCookie(cookieString: string): ConsentChoice | null {
  const match = cookieString.match(/(?:^|; )sg_consent=([^;]*)/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(match[1])) as ConsentChoice;
    return parsed.v === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

export function readConsentCookie(): ConsentChoice | null {
  return parseConsentCookie(document.cookie);
}

export function writeConsentCookie(choice: { analytics: boolean; marketing: boolean }) {
  const value = encodeURIComponent(
    JSON.stringify({ v: CONSENT_VERSION, analytics: choice.analytics, marketing: choice.marketing })
  );
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${ONE_HUNDRED_EIGHTY_DAYS}; SameSite=Lax; Secure`;
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
}

export function consentSignals(choice: { analytics: boolean; marketing: boolean }): ConsentSignals {
  const marketing = choice.marketing && !gpcEnabled();
  return {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: marketing ? "granted" : "denied",
    ad_user_data: marketing ? "granted" : "denied",
    ad_personalization: marketing ? "granted" : "denied",
  };
}

export function applyConsent(choice: { analytics: boolean; marketing: boolean }) {
  window.gtag?.("consent", "update", consentSignals(choice));
}
