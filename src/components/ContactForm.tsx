"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { sendContactMessage } from "@/app/actions/contact";
import type { Content } from "@/content/types";
import type { ContactState, FieldName } from "@/lib/contact";
import type { Lang } from "@/lib/site";
import { Stamp } from "./Stamp";

type Props = { lang: Lang; copy: Content["contact"]["form"]; privacyHref: string };

const initialState: ContactState = { status: "idle" };

export function ContactForm({ lang, copy, privacyHref }: Props) {
  const [state, action, pending] = useActionState(
    sendContactMessage.bind(null, lang),
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="sheet form-success" role="status" tabIndex={-1} ref={successRef}>
        <h2>{copy.successTitle}</h2>
        <p>{copy.successText}</p>
        <Stamp>{copy.successStamp}</Stamp>
      </div>
    );
  }

  const values = state.status === "error" ? state.values : undefined;
  const errors = state.status === "error" ? state.errors : undefined;

  const fieldProps = (name: FieldName) => ({
    id: name,
    className: "input",
    name,
    defaultValue: values?.[name] ?? "",
    "aria-invalid": errors?.[name] ? true : undefined,
    "aria-describedby": errors?.[name] ? `${name}-error` : undefined,
  });
  const fieldError = (name: FieldName) =>
    errors?.[name] && <p className="field-error" id={`${name}-error`}>{errors[name]}</p>;

  // noValidate: messages come from the server, in the language of the page.
  return (
    <form className="sheet form" action={action} noValidate ref={formRef}>
      <div className="field">
        <label className="label" htmlFor="name">{copy.name}</label>
        <input type="text" autoComplete="name" required {...fieldProps("name")} />
        {fieldError("name")}
      </div>
      <div className="field">
        <label className="label" htmlFor="email">{copy.email}</label>
        <input type="email" autoComplete="email" required {...fieldProps("email")} />
        {fieldError("email")}
      </div>
      <div className="field">
        <label className="label" htmlFor="organization">
          {copy.organization} <span className="optional">{copy.optional}</span>
        </label>
        <input type="text" autoComplete="organization" {...fieldProps("organization")} />
        {fieldError("organization")}
      </div>
      <div className="field">
        <label className="label" htmlFor="message">{copy.message}</label>
        <textarea required {...fieldProps("message")} />
        {fieldError("message")}
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="extra-info">{copy.trap}</label>
        <input id="extra-info" name="extra-info" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p className="form-note">
        {copy.noteStart} <Link href={privacyHref}>{copy.noteLink}</Link>
      </p>
      <div role="alert">
        {state.status === "error" && <p className="form-error">{state.message}</p>}
      </div>
      <button className="button" type="submit" disabled={pending}>
        {pending ? copy.sending : copy.submit}
      </button>
    </form>
  );
}
