"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { firmContent } from "@/lib/content/siteContent";

type FieldName = "fullName" | "email" | "message" | "dataConsent";

type FormValues = {
  fullName: string;
  email: string;
  message: string;
  dataConsent: boolean;
};

type FormErrors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates contact fields and returns only error messages. */
function validateContactForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Ingresá tu nombre y apellido.";
  }

  if (!values.email.trim()) {
    errors.email = "Ingresá tu email.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Ingresá un email válido.";
  }

  if (!values.message.trim()) {
    errors.message = "Contanos brevemente tu consulta.";
  }

  if (!values.dataConsent) {
    errors.dataConsent = "Debés aceptar el uso de tus datos para continuar.";
  }

  return errors;
}

/** Renders a circular exclamation mark for invalid inputs. */
function ErrorIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none absolute right-3 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#dc3545] text-[0.7rem] font-bold leading-none text-[#dc3545]",
        className,
      )}
      aria-hidden="true"
    >
      !
    </span>
  );
}

/** Contact lead form with Bootstrap-like error states and no success styling. */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    message: "",
    dataConsent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  /** Updates a field and clears its error once the value becomes valid. */
  function updateField<K extends keyof FormValues>(name: K, value: FormValues[K]) {
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (!submitted) return;

    const nextErrors = validateContactForm(nextValues);
    setErrors((current) => {
      const updated = { ...current };
      if (nextErrors[name as FieldName]) {
        updated[name as FieldName] = nextErrors[name as FieldName];
      } else {
        delete updated[name as FieldName];
      }
      return updated;
    });
  }

  /** Runs custom validation and blocks native browser tooltips. */
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    // Form wiring for email delivery can be connected later.
    setValues({
      fullName: "",
      email: "",
      message: "",
      dataConsent: false,
    });
    setSubmitted(false);
    setErrors({});
  }

  const inputBase =
    "w-full rounded-xl border bg-beige px-3 text-sm text-ink outline-none transition-colors duration-200 focus:ring-2";
  const inputOk = "border-border-soft focus:border-navy focus:ring-navy/15";
  const inputError = "border-[#dc3545] focus:border-[#dc3545] focus:ring-[#dc3545]/20";

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex h-full flex-col rounded-2xl border border-border-soft bg-surface/95 p-7 backdrop-blur-[2px]"
    >
      <h2 className="font-serif text-xl font-semibold text-ink">Escribinos</h2>
      <div className="mt-5 grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm font-medium text-ink" htmlFor="fullName">
            Nombre y apellido
          </label>
          <div className="relative">
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={values.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              className={cn(
                inputBase,
                "h-11 pr-10",
                errors.fullName ? inputError : inputOk,
              )}
              placeholder="Tu nombre"
            />
            {errors.fullName ? <ErrorIcon /> : null}
          </div>
          {errors.fullName ? (
            <p id="fullName-error" className="text-sm text-[#dc3545]" role="alert">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-ink" htmlFor="email">
            Email
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn(
                inputBase,
                "h-11 pr-10",
                errors.email ? inputError : inputOk,
              )}
              placeholder="tu@email.com"
            />
            {errors.email ? <ErrorIcon /> : null}
          </div>
          {errors.email ? (
            <p id="email-error" className="text-sm text-[#dc3545]" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium text-ink" htmlFor="message">
            Mensaje
          </label>
          <div className="relative">
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={cn(
                inputBase,
                "py-2 pr-10",
                errors.message ? inputError : inputOk,
              )}
              placeholder="Contanos brevemente tu consulta."
            />
            {errors.message ? <ErrorIcon className="top-3 translate-y-0" /> : null}
          </div>
          {errors.message ? (
            <p id="message-error" className="text-sm text-[#dc3545]" role="alert">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="grid gap-2">
          <label
            className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-muted"
            htmlFor="dataConsent"
          >
            <input
              id="dataConsent"
              name="dataConsent"
              type="checkbox"
              checked={values.dataConsent}
              onChange={(event) => updateField("dataConsent", event.target.checked)}
              aria-invalid={Boolean(errors.dataConsent)}
              aria-describedby={errors.dataConsent ? "dataConsent-error" : undefined}
              className={cn(
                "mt-1 h-4 w-4 shrink-0 rounded accent-navy",
                errors.dataConsent
                  ? "border-[#dc3545] outline outline-1 outline-[#dc3545]"
                  : "border-border-soft",
              )}
            />
            <span>{firmContent.dataConsentLabel}</span>
          </label>
          {errors.dataConsent ? (
            <p id="dataConsent-error" className="text-sm text-[#dc3545]" role="alert">
              {errors.dataConsent}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="mt-2 h-11 rounded-full bg-navy px-4 text-sm font-semibold text-cream transition-colors duration-200 hover:bg-navy-soft"
        >
          Enviar consulta
        </button>
      </div>
    </form>
  );
}
