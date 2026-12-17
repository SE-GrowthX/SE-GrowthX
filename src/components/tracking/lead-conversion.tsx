"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/tracking/events";

export function LeadConversion() {
  useEffect(() => {
    trackEvent("generate_lead", { form: "contact" });
  }, []);
  return null;
}
