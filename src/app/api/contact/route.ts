import {
  contactSchema,
  fieldErrors,
  type ContactRequestBody,
  type ContactResponse,
} from "@/lib/contact-schema";
import { sendEnquiry } from "@/lib/send-enquiry";

/** Reject submissions completed faster than a human plausibly could. */
const MIN_FILL_TIME_MS = 3_000;

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  // Spam heuristics. Respond as if successful so bots learn nothing.
  const { fax, startedAt, ...fields } = body;
  const tooFast =
    typeof startedAt !== "number" || Date.now() - startedAt < MIN_FILL_TIME_MS;
  if (fax || tooFast) {
    return json({ ok: true });
  }

  const parsed = contactSchema.safeParse(fields);
  if (!parsed.success) {
    return json({ ok: false, errors: fieldErrors(parsed.error) }, 400);
  }

  try {
    await sendEnquiry(parsed.data);
  } catch (error) {
    console.error("[contact] Failed to send enquiry", error);
    return json(
      { ok: false, message: "Something went wrong sending your message. Please try again." },
      500,
    );
  }

  return json({ ok: true });
}
