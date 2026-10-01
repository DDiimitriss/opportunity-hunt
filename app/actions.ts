"use server";

import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

export type ContactState = {
  ok: boolean;
  fieldErrors?: Record<string, string[]>;
  formError?: string;
};

const SERVICE_LABEL: Record<"find" | "research" | "create", string> = {
  find: "Find",
  research: "Research",
  create: "Create",
};

const SHARPEN_FIELDS = [
  { name: "what", label: "What" },
  { name: "who", label: "Who" },
  { name: "where", label: "Where" },
  { name: "terms", label: "Terms" },
  { name: "musthave", label: "Must have" },
  { name: "exclude", label: "Exclude" },
  { name: "tried", label: "Already tried" },
] as const;

/** FormData has no empty slot — a missing field reads back as null, and an
 * untouched optional field can read back as "". Either way, the optional
 * schema fields (message/service/brief) need `undefined`, not null/"". */
function optionalField(value: FormDataEntryValue | null): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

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
    message: optionalField(formData.get("message")),
    website: honeypot ?? "",
    service: optionalField(formData.get("service")),
    brief: optionalField(formData.get("brief")),
    what: optionalField(formData.get("what")),
    who: optionalField(formData.get("who")),
    where: optionalField(formData.get("where")),
    terms: optionalField(formData.get("terms")),
    musthave: optionalField(formData.get("musthave")),
    exclude: optionalField(formData.get("exclude")),
    tried: optionalField(formData.get("tried")),
  });

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const { name, email, message, service, brief } = parsed.data;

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

  const sharpenLines = SHARPEN_FIELDS.filter((f) => parsed.data[f.name]).map(
    (f) => `${f.label}: ${parsed.data[f.name]}`
  );

  const bodyLines = [
    ...(service ? [`Service: ${SERVICE_LABEL[service]}`] : []),
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    brief ? `Brief:\n${brief}` : `Message:\n${message}`,
    ...(sharpenLines.length ? ["", ...sharpenLines] : []),
  ];

  try {
    await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Opportunity Hunter enquiry — ${name}`,
      text: bodyLines.join("\n"),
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
