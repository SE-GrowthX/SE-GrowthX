import type { ServiceNeedType, TeamName } from "@/lib/supabase/types";

const TEAM_BY_NEED: Record<ServiceNeedType, TeamName> = {
  ai_chatbot: "software_ai",
  automation: "software_ai",
  web_saas: "software_ai",
  design: "design",
  video: "video",
  marketing: "marketing",
  other: "software_ai",
};

export function teamForServiceNeed(need: ServiceNeedType): TeamName {
  return TEAM_BY_NEED[need];
}

export const TEAM_NOTIFY_ENV: Record<TeamName, string | undefined> = {
  software_ai: process.env.LEAD_NOTIFY_EMAILS_SOFTWARE_AI,
  design: process.env.LEAD_NOTIFY_EMAILS_DESIGN,
  video: process.env.LEAD_NOTIFY_EMAILS_VIDEO,
  marketing: process.env.LEAD_NOTIFY_EMAILS_MARKETING,
};
