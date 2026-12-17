export type TrackingEventName = "generate_lead" | "cta_click" | "contact_click";

export function trackEvent(name: TrackingEventName, params: Record<string, string | undefined> = {}) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
}
