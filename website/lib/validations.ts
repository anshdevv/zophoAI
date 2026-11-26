import { z } from "zod";

export const serviceValues = [
  "website-revamp",
  "apps",
  "ai-agents",
  "automation",
  "data-dashboards",
  "ai-photoshoots",
  "not-sure",
] as const;

export const budgetValues = ["under-2k", "2k-5k", "5k-15k", "15k-plus"] as const;

export type ServiceValue = (typeof serviceValues)[number];
export type BudgetValue = (typeof budgetValues)[number];

const optionalText = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters`).optional().or(z.literal(""));

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Please keep this under 100 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .email("That email doesn't look right. Check for typos.")
    .max(254, "Please keep this under 254 characters"),
  company: optionalText(150),
  website: optionalText(200),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s().-]{7,25}$/, "Please enter a valid phone number, e.g. +971 50 123 4567")
    .optional()
    .or(z.literal("")),
  service: z.enum(serviceValues, { errorMap: () => ({ message: "Please choose what you need" }) }),
  budget: z.enum(budgetValues).optional().or(z.literal("")),
  projectDetails: optionalText(2000),
  /** Honeypot. Real visitors never see or fill this field. */
  fax: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const serviceLabels: Record<ServiceValue, string> = {
  "website-revamp": "Website or platform revamp",
  apps: "Web or mobile app",
  "ai-agents": "AI agent or chatbot",
  automation: "Workflow automation",
  "data-dashboards": "Data and dashboards",
  "ai-photoshoots": "AI product photoshoot",
  "not-sure": "Not sure yet",
};

export const budgetLabels: Record<BudgetValue, string> = {
  "under-2k": "Under $2,000",
  "2k-5k": "$2,000 – $5,000",
  "5k-15k": "$5,000 – $15,000",
  "15k-plus": "$15,000+",
};

export function isServiceValue(v: unknown): v is ServiceValue {
  return typeof v === "string" && (serviceValues as readonly string[]).includes(v);
}
