import { Resend } from "resend";
import { site } from "@/content/site";
import type { ContactData } from "./contact-schema";

/**
 * Sends a validated enquiry through Resend.
 *
 * Requires RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.
 * CONTACT_FROM_EMAIL must be on a domain verified in Resend. A bare address
 * is sent as "Callum Colley <address>".
 */
export async function sendEnquiry(data: ContactData): Promise<void> {
  const resend = new Resend(requiredEnv("RESEND_API_KEY"));
  const { error } = await resend.emails.send({
    from: fromAddress(requiredEnv("CONTACT_FROM_EMAIL")),
    to: requiredEnv("CONTACT_TO_EMAIL"),
    replyTo: data.email,
    subject: `Enquiry from ${oneLine(data.name)} — ${data.projectType}`,
    text: enquiryText(data),
  });

  if (error) {
    throw new Error(error.message);
  }
}

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing ${name}. Add it to .env.local and to the Vercel project.`);
  }
  return value;
}

/** Resend accepts "Name <email@domain>" or a bare address. */
function fromAddress(raw: string): string {
  return raw.includes("<") ? raw : `${site.name} <${raw}>`;
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function enquiryText(data: ContactData): string {
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company?.trim() ? `Company: ${data.company.trim()}` : null,
    data.website?.trim() ? `Website: ${data.website.trim()}` : null,
    `Project: ${data.projectType}`,
    data.budget?.trim() ? `Budget: ${data.budget.trim()}` : null,
    data.timeline?.trim() ? `Timeline: ${data.timeline.trim()}` : null,
    "",
    data.message.trim(),
  ];

  return lines.filter((line) => line !== null).join("\n");
}
