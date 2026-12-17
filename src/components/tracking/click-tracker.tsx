"use client";

import { useEffect } from "react";
import { trackEvent, type TrackingEventName } from "@/lib/tracking/events";

const EVENTS: readonly TrackingEventName[] = ["cta_click", "contact_click"];

export function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const element = target?.closest<HTMLElement>("[data-track-event]");
      if (!element) return;

      const name = element.dataset.trackEvent as TrackingEventName | undefined;
      if (!name || !EVENTS.includes(name)) return;

      trackEvent(name, {
        location: element.dataset.trackLocation,
        link_text: element.textContent?.trim().slice(0, 80),
        link_url: element.getAttribute("href") ?? undefined,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
