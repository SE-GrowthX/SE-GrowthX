export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landing_page?: string;
  referrer?: string;
}

export const STORAGE_KEY = "sg_attribution";

export function parseAttribution(raw: string | null): Attribution {
  if (!raw) return {};
  try {
    return JSON.parse(raw) as Attribution;
  } catch {
    return {};
  }
}

export function readAttribution(): Attribution {
  try {
    return parseAttribution(window.sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return {};
  }
}

export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const utm: Attribution = {
    utm_source: params.get("utm_source") ?? undefined,
    utm_medium: params.get("utm_medium") ?? undefined,
    utm_campaign: params.get("utm_campaign") ?? undefined,
  };
  const hasCampaign = Boolean(utm.utm_source || utm.utm_campaign);

  if (!hasCampaign && Object.keys(readAttribution()).length > 0) return;

  const next: Attribution = {
    ...utm,
    landing_page: window.location.pathname,
    referrer: document.referrer || undefined,
  };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
}
