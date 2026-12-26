"use server";

import { createHash } from "node:crypto";
import { Resend } from "resend";
import { site } from "@/lib/config/site";
import { contactSchema, enquiryTypeLabels } from "@/lib/validation";

const sender = `${site.name} website <website@reconnvia.com>`;

export async function sendEnquiry(input: unknown): Promise<{ ok: boolean }> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false };

  const { name, email, organisation, enquiryType, message, leaveBlank } = parsed.data;
  if (leaveBlank) return { ok: true };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Enquiry not sent: RESEND_API_KEY is not set");
    return { ok: false };
  }

  const typeLabel = enquiryTypeLabels[enquiryType as keyof typeof enquiryTypeLabels];
  const subject = `${typeLabel}: ${organisation}`.replace(/\s+/g, " ");
  const text = [
    `Name: ${name}`,
    `Business email: ${email}`,
    `Organisation: ${organisation}`,
    `Enquiry type: ${typeLabel}`,
    "",
    message,
  ].join("\n");

  // The same enquiry submitted twice, such as a retry after a timeout, is delivered once.
  const idempotencyKey = `enquiry-${createHash("sha256").update(text).digest("hex")}`;

  try {
    const { error } = await new Resend(apiKey).emails.send(
      { from: sender, to: site.enquiriesEmail, replyTo: email, subject, text },
      { idempotencyKey },
    );
    if (error) {
      console.error("Enquiry not sent:", error.name, error.message);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Enquiry not sent:", error instanceof Error ? error.message : "unknown error");
    return { ok: false };
  }
}
