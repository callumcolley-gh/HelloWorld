import { z } from "zod";

/**
 * Contact form schema, shared by the client (inline validation) and the
 * route handler (server validation). Fields follow Docs/content.md §9.
 */

export const projectTypes = [
  "Shopify",
  "E-commerce",
  "Business website",
  "Landing page",
  "Website improvements",
  "Something else",
] as const;

export const budgets = [
  "Under £500",
  "£500–£1,000",
  "£1,000–£2,500",
  "£2,500–£5,000",
  "£5,000+",
] as const;

export const timelines = [
  "As soon as possible",
  "In the next 1–3 months",
  "3+ months",
  "Not sure yet",
] as const;

const optionalText = (max: number) => z.string().trim().max(max).optional().or(z.literal(""));

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address."),
  company: optionalText(120),
  website: optionalText(200),
  projectType: z.enum(projectTypes, { error: "Please choose a project type." }),
  budget: z.enum(budgets).or(z.literal("")).optional(),
  timeline: z.enum(timelines).or(z.literal("")).optional(),
  message: z
    .string()
    .trim()
    .min(20, "A little more detail helps. What are you trying to achieve?")
    .max(5000, "Please keep it under 5,000 characters."),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactField = keyof ContactData;
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

/** Collapse zod issues to one message per field. */
export function fieldErrors(error: z.ZodError<ContactData>): ContactFieldErrors {
  const flat = z.flattenError(error);
  const result: ContactFieldErrors = {};
  for (const [field, messages] of Object.entries(flat.fieldErrors)) {
    if (messages?.[0]) result[field as ContactField] = messages[0];
  }
  return result;
}

/** Shape of the JSON body posted to /api/contact. */
export type ContactRequestBody = ContactInput & {
  /** Honeypot. Must be empty. */
  fax?: string;
  /** Epoch ms when the form mounted. Used to reject instant submissions. */
  startedAt?: number;
  /** Cloudflare Turnstile token. Checked once on the server, then discarded. */
  turnstileToken?: string;
};

export type ContactResponse =
  | { ok: true }
  | { ok: false; errors?: ContactFieldErrors; message?: string };
