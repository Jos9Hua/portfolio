import { z } from "zod";
import type { Content } from "@/content/types";

export const fieldNames = ["name", "email", "organization", "message"] as const;
export type FieldName = (typeof fieldNames)[number];
export type ContactValues = Record<FieldName, string>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      errors: Partial<Record<FieldName, string>>;
      values: ContactValues;
    };

export function contactSchema(errors: Content["contact"]["form"]["errors"]) {
  const max = (limit: number) => [limit, `${errors.tooLong} ${limit}.`] as const;
  // Name and organization end up in one-line email fields, so collapse line breaks.
  const line = z.string().transform((value) => value.replace(/\s+/g, " ").trim());
  return z.object({
    name: line.pipe(z.string().min(1, errors.nameRequired).max(...max(100))),
    email: z.string().trim().max(...max(254)).pipe(z.email(errors.emailInvalid)),
    organization: line.pipe(z.string().max(...max(150))),
    message: z.string().trim().min(1, errors.messageRequired).max(...max(5000)),
  });
}
