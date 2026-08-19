"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

export type ContactState = {
  ok: boolean;
  fieldErrors?: Record<string, string[]>;
  formError?: string;
};

export async function submitContact(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.length > 0) {
    // Bot filled the hidden field. Pretend success, send nothing.
    return { ok: true };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    website: honeypot ?? "",
  });

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, message } = parsed.data;

  // SANDBOX: nstarlabs.com is not yet verified in Resend, so
  // CONTACT_FROM_EMAIL must remain onboarding@resend.dev and
  // CONTACT_TO_EMAIL must remain the Resend account's signup address —
  // Resend rejects any other recipient with a 403 until the domain is
  // verified. Once nstarlabs.com is verified, change both values in
  // .env.local only. No code change required.
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!from || !to) {
    console.error(
      "submitContact: CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL is missing — refusing to send."
    );
    return {
      ok: false,
      formError: "This form isn't accepting messages right now. Please email us directly.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("submitContact: RESEND_API_KEY is missing — refusing to send.");
    return {
      ok: false,
      formError: "This form isn't accepting messages right now. Please email us directly.",
    };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Opportunity Hunter enquiry — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
  } catch (err) {
    console.error("submitContact: Resend send failed", err);
    return {
      ok: false,
      formError: "Something went wrong sending your message. Please try again or email us directly.",
    };
  }

  return { ok: true };
}
