import { z } from "zod";

export const SERVICE_NEEDS = [
  "ai_chatbot",
  "automation",
  "web_saas",
  "design",
  "video",
  "marketing",
  "other",
] as const;

export const BUDGET_RANGES = ["under_2k", "2k_5k", "5k_15k", "15k_plus", "not_sure"] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => (value ? value : undefined));

export const leadSchema = z.object({
  full_name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.email("Enter a valid work email.").max(200),
  company: optionalText(200),
  service_need: z.enum(SERVICE_NEEDS, { error: "Choose what you need." }),
  budget_range: z
    .enum(BUDGET_RANGES)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  details: z.string().trim().min(10, "Tell us a little more about the project.").max(4000),
  utm_source: optionalText(200),
  utm_medium: optionalText(200),
  utm_campaign: optionalText(200),
  landing_page: optionalText(500),
  referrer: optionalText(500),
});

export type LeadInput = z.infer<typeof leadSchema>;
