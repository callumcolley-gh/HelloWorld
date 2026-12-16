import type { ContactData } from "./contact-schema";

/**
 * Delivers a validated enquiry.
 *
 * STUB: email delivery is deliberately not wired yet (no domain / sending
 * address exists). This logs server-side and resolves, so the form is fully
 * testable end to end. When Resend is ready:
 *
 *   1. `npm install resend`
 *   2. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (see .env.example)
 *   3. Replace the body of this function with a `resend.emails.send(...)` call
 *
 * Nothing outside this file needs to change.
 */
export async function sendEnquiry(data: ContactData): Promise<void> {
  console.info("[contact] New enquiry (email delivery not yet configured)", {
    name: data.name,
    email: data.email,
    company: data.company || undefined,
    website: data.website || undefined,
    projectType: data.projectType,
    budget: data.budget || undefined,
    timeline: data.timeline || undefined,
    messageLength: data.message.length,
  });
}
