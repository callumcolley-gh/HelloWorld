"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import {
  budgets,
  contactSchema,
  fieldErrors,
  projectTypes,
  timelines,
  type ContactFieldErrors,
  type ContactRequestBody,
  type ContactResponse,
} from "@/lib/contact-schema";
import { Field } from "./Field";
import { Turnstile, type TurnstileHandle } from "./Turnstile";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const turnstileRef = useRef<TurnstileHandle>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const startedAt = useRef<number>(0);

  // Recorded after mount so it reflects real time on the page, not render time.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  /** Clear a field's error as soon as the user edits it. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLElement).getAttribute("name") as
      | keyof ContactFieldErrors
      | null;
    if (name && errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  function focusFirstError(fieldErrs: ContactFieldErrors) {
    const first = Object.keys(fieldErrs)[0];
    if (!first) return;
    formRef.current
      ?.querySelector<HTMLElement>(`[name="${first}"]`)
      ?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    if (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && !turnstileToken) {
      setServerMessage("Confirm the check below, then send again.");
      setStatus("error");
      return;
    }

    setErrors({});
    setServerMessage(null);
    setStatus("submitting");

    const body: ContactRequestBody = {
      ...parsed.data,
      fax: raw.fax ?? "",
      startedAt: startedAt.current,
      turnstileToken: turnstileToken ?? undefined,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const result = (await response.json()) as ContactResponse;

      if (result.ok) {
        setStatus("success");
        return;
      }

      if (result.errors) {
        setErrors(result.errors);
        focusFirstError(result.errors);
      }
      turnstileRef.current?.reset();
      setServerMessage(result.message ?? null);
      setStatus("error");
    } catch {
      turnstileRef.current?.reset();
      setServerMessage("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Reveal when="enter">
        <div
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="border-t border-line pt-8 focus:outline-none"
        >
          <h2 className="text-h3 font-semibold">Got it. Thanks.</h2>
          <p className="mt-4 max-w-md text-lg text-muted">
            I read every enquiry personally and will get back to you to let you
            know whether it&apos;s a good fit and what I&apos;d suggest next.
          </p>
        </div>
      </Reveal>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={handleChange}
      noValidate
      className="grid gap-8"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <Field name="name" label="Name" autoComplete="name" error={errors.name} />
        <Field
          name="email"
          kind="email"
          label="Email"
          autoComplete="email"
          inputMode="email"
          error={errors.email}
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field
          name="company"
          label="Company"
          autoComplete="organization"
          optional
          error={errors.company}
        />
        <Field
          name="website"
          label="Existing website"
          autoComplete="url"
          inputMode="url"
          placeholder="yourcompany.co.uk"
          optional
          error={errors.website}
        />
      </div>

      <Field
        name="projectType"
        kind="select"
        label="What do you need?"
        options={projectTypes}
        placeholder="Choose one"
        error={errors.projectType}
      />

      <div className="grid gap-8 sm:grid-cols-2">
        <Field
          name="budget"
          kind="select"
          label="Budget"
          options={budgets}
          placeholder="Rough range"
          optional
          error={errors.budget}
        />
        <Field
          name="timeline"
          kind="select"
          label="Timeline"
          options={timelines}
          placeholder="When do you need it?"
          optional
          error={errors.timeline}
        />
      </div>

      <Field
        name="message"
        kind="textarea"
        label="Tell me about the project"
        hint="What the business does, what you need and what a good result looks like."
        error={errors.message}
      />

      {/* Honeypot: invisible to people, tempting to bots. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-fax">Fax</label>
        <input id="contact-fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Turnstile ref={turnstileRef} onToken={setTurnstileToken} />

      {status === "error" && serverMessage && (
        <p role="alert" className="text-sm text-accent">
          {serverMessage}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send enquiry"}
          <ArrowIcon />
        </Button>
        <p className="text-sm text-muted">No newsletters, no follow-up sequences.</p>
      </div>
    </form>
  );
}
