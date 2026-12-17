import { siteConfig } from "@/lib/site-config";
import type { TeamName } from "@/lib/supabase/types";
import { TEAM_NOTIFY_ENV } from "./routing";
import type { LeadInput } from "./schema";

const TEAM_LABELS: Record<TeamName, string> = {
  software_ai: "Software & AI",
  design: "Graphic Design",
  video: "Video Editing",
  marketing: "Digital Marketing",
};

const SERVICE_LABELS: Record<LeadInput["service_need"], string> = {
  ai_chatbot: "AI agent / chatbot",
  automation: "Workflow automation",
  web_saas: "Web / SaaS",
  design: "Graphic design",
  video: "Video editing",
  marketing: "Digital marketing",
  other: "Other",
};

const CAL_LINKS: Record<TeamName, string> = {
  software_ai: siteConfig.cal.softwareAi,
  design: siteConfig.cal.design,
  video: siteConfig.cal.video,
  marketing: siteConfig.cal.marketing,
};

async function sendEmail(message: {
  to: string[];
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || message.to.length === 0) return;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL ?? "SE GrowthX <hello@mail.segrowthx.com>",
      to: message.to,
      subject: message.subject,
      text: message.text,
      reply_to: message.replyTo,
    }),
  });

  if (!response.ok) {
    console.error(`Email send failed with status ${response.status}`);
  }
}

function splitList(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
}

export async function notifyNewLead(lead: LeadInput, team: TeamName) {
  const teamLabel = TEAM_LABELS[team];
  const lines = [
    `New lead for ${teamLabel}`,
    "",
    `Name: ${lead.full_name}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company ?? "-"}`,
    `Need: ${SERVICE_LABELS[lead.service_need]}`,
    `Budget: ${lead.budget_range ?? "-"}`,
    `Source: ${lead.utm_source ?? "direct"} / ${lead.utm_campaign ?? "-"}`,
    `Landing page: ${lead.landing_page ?? "-"}`,
    "",
    "Details:",
    lead.details,
    "",
    "Open the leads inbox in the admin dashboard to respond.",
  ];

  await sendEmail({
    to: splitList(TEAM_NOTIFY_ENV[team]),
    subject: `New ${teamLabel} lead: ${lead.full_name}`,
    text: lines.join("\n"),
    replyTo: lead.email,
  });
}

export async function sendAutoReply(lead: LeadInput, team: TeamName) {
  const calLink = CAL_LINKS[team];
  const lines = [
    `Hi ${lead.full_name},`,
    "",
    "Thanks for reaching out to SE GrowthX. We got your message and will reply within one business day.",
    "",
    calLink
      ? `If you want to talk sooner, you can book a free strategy call here: ${calLink}`
      : "If you want to talk sooner, reply to this email and we will send times.",
    "",
    "SE GrowthX",
    "Chattogram, Bangladesh (US-hours availability)",
  ];

  await sendEmail({
    to: [lead.email],
    subject: "Thanks for reaching out to SE GrowthX",
    text: lines.join("\n"),
  });
}
