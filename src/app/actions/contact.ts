"use server";

import { Resend } from "resend";
import { getContent } from "@/content";
import { contactSchema, fieldNames, type ContactState, type ContactValues } from "@/lib/contact";
import { siteName, type Lang } from "@/lib/site";

export async function sendContactMessage(
  requestedLang: Lang,
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Server actions are public endpoints: do not trust the argument's type.
  const lang: Lang = requestedLang === "en" ? "en" : "fr";
  const { errors: copy } = getContent(lang).contact.form;

  const read = (name: string) => {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
  };
  const values = Object.fromEntries(
    fieldNames.map((name) => [name, read(name)]),
  ) as ContactValues;
  const fail = (message: string, errors = {}): ContactState => ({
    status: "error",
    message,
    errors,
    values,
  });

  // Hidden field that only bots fill in.
  if (read("extra-info")) return fail(copy.sendFailed);

  const parsed = contactSchema(copy).safeParse(values);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return fail(copy.check, errors);
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("Contact form: missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL.");
    return fail(copy.sendFailed);
  }

  const { name, email, organization, message } = parsed.data;
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: `${siteName[lang]} <${CONTACT_FROM_EMAIL}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `[${siteName[lang]}] ${name}`,
      text: [
        `Nom / Name: ${name}`,
        `Courriel / Email: ${email}`,
        `Organisation / Organization: ${organization || "-"}`,
        `Langue / Language: ${lang}`,
        "",
        message,
      ].join("\n"),
    });
    if (error) {
      // Log the error type only, never what the visitor wrote.
      console.error("Contact form: Resend refused the message:", error.name);
      return fail(copy.sendFailed);
    }
  } catch {
    console.error("Contact form: could not reach Resend.");
    return fail(copy.sendFailed);
  }
  return { status: "success" };
}
