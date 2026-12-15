"use client";

import type { FormEvent, MouseEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

import type { Messages } from "@/messages/en";

type FormCopy = Messages["joinPage"]["form"];
type FieldKey = keyof FormCopy["fields"];

// Fields that are checked before anything is sent (by email or WhatsApp).
type CheckedField = "fullName" | "phone" | "email" | "message" | "consent";
type FieldErrors = Partial<Record<CheckedField, string>>;

// The association's WhatsApp number, digits only, as wa.me expects it.
const WHATSAPP_NUMBER = "212657171003";
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// The order in which details appear in the email and WhatsApp message.
const detailFields: FieldKey[] = [
  "fullName",
  "guardianName",
  "phone",
  "email",
  "age",
  "status",
  "hasUniform",
  "size",
];

function getFieldValue(formData: FormData, fieldName: string) {
  return String(formData.get(fieldName) ?? "").trim();
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isValidPhone(value: string) {
  // Ignore spaces, dots, dashes and brackets, then expect 8 to 15 digits,
  // optionally starting with + or 00 (e.g. 0612345678 or +212612345678).
  const compact = value.replace(/[\s().-]/g, "");
  return /^(\+|00)?\d{8,15}$/.test(compact);
}

// Returns one message per invalid field; an empty object means the form is ready.
function validateForm(formData: FormData, copy: FormCopy): FieldErrors {
  const errors: FieldErrors = {};
  const requiredFields = ["fullName", "phone", "email", "message"] as const;

  for (const field of requiredFields) {
    if (!getFieldValue(formData, field)) {
      errors[field] = copy.validation.required;
    }
  }

  if (!errors.phone && !isValidPhone(getFieldValue(formData, "phone"))) {
    errors.phone = copy.validation.phone;
  }

  if (!errors.email && !isValidEmail(getFieldValue(formData, "email"))) {
    errors.email = copy.validation.email;
  }

  if (formData.get("consent") !== "yes") {
    errors.consent = copy.validation.consent;
  }

  return errors;
}

// Builds a readable message in the page's language. Empty optional fields are left out.
function buildMessageText(formData: FormData, copy: FormCopy, lineBreak: string) {
  const details = detailFields
    .map((field) => {
      const value = getFieldValue(formData, field);
      return value ? `- ${copy.fields[field]}: ${value}` : null;
    })
    .filter((line): line is string => line !== null);

  return [
    copy.emailGreeting,
    "",
    copy.emailIntro,
    "",
    ...details,
    "",
    `${copy.fields.message}:`,
    getFieldValue(formData, "message"),
    "",
    "--",
    copy.emailSignoff,
  ].join(lineBreak);
}

function buildMailtoUrl(formData: FormData, copy: FormCopy) {
  const subject = copy.emailSubject.replace("{name}", getFieldValue(formData, "fullName"));
  // Email links expect CRLF line breaks (RFC 6068).
  const body = buildMessageText(formData, copy, "\r\n");

  return `mailto:${copy.recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildWhatsAppUrl(formData: FormData, copy: FormCopy) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(buildMessageText(formData, copy, "\n"))}`;
}

// Older browsers, and pages not served over HTTPS, have no Clipboard API.
function copyWithSelection(text: string) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.select();

  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textArea.remove();
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <span id={id} className="mt-2 block text-xs font-semibold leading-5 text-[#9A4F31]">
      {message}
    </span>
  );
}

function ChatIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5 5.3 16A7.5 7.5 0 1 1 8 18.7Z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

export default function RegistrationInterestForm({
  copy,
  isRtl = false,
}: {
  copy: FormCopy;
  isRtl?: boolean;
}) {
  const idPrefix = useId();
  const formRef = useRef<HTMLFormElement | null>(null);
  const copyTimerRef = useRef<number | undefined>(undefined);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [hasTriedSending, setHasTriedSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState(WHATSAPP_BASE_URL);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  // Without JavaScript the browser's own checks and the plain mailto action still work.
  // Once this script runs, our translated checks replace the browser's.
  useEffect(() => {
    if (formRef.current) {
      formRef.current.noValidate = true;
    }

    return () => window.clearTimeout(copyTimerRef.current);
  }, []);

  const errorId = (field: CheckedField) => `${idPrefix}-${field}-error`;
  const hasErrors = Object.keys(errors).length > 0;

  // Shows the errors and moves focus to the first field that needs attention.
  function checkForm(form: HTMLFormElement) {
    const formData = new FormData(form);
    const nextErrors = validateForm(formData, copy);
    setErrors(nextErrors);
    setHasTriedSending(true);

    const firstInvalid = (Object.keys(nextErrors) as CheckedField[])[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return null;
    }

    return formData;
  }

  // Keep the WhatsApp link in step with what is typed, and clear errors as they are fixed.
  function handleInput(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    setWhatsAppUrl(buildWhatsAppUrl(formData, copy));

    if (hasTriedSending) {
      setErrors(validateForm(formData, copy));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = checkForm(event.currentTarget);
    if (!formData) {
      setSubmitted(false);
      return;
    }

    // The form is not cleared, so the same details can still be sent on WhatsApp.
    setSubmitted(true);
    window.location.href = buildMailtoUrl(formData, copy);
  }

  function handleWhatsAppClick(event: MouseEvent<HTMLAnchorElement>) {
    const form = formRef.current;
    const formData = form ? checkForm(form) : null;

    if (!formData) {
      event.preventDefault();
      return;
    }

    // Make sure the link carries the latest details before the browser follows it.
    event.currentTarget.href = buildWhatsAppUrl(formData, copy);
  }

  async function handleCopyEmail() {
    let copied = false;

    try {
      await navigator.clipboard.writeText(copy.recipientEmail);
      copied = true;
    } catch {
      copied = copyWithSelection(copy.recipientEmail);
    }

    setCopyState(copied ? "copied" : "failed");
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState("idle"), 4000);
  }

  const containerAlignment = isRtl ? "text-right" : "text-left";
  const fieldClasses = (hasError = false, isLtrValue = false) =>
    `w-full rounded-[0.95rem] border bg-[#FBF8F2] px-4 py-3 text-sm text-[#403D37] outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-[#7B756B]/48 focus:bg-[#FFFDFC] focus:shadow-[0_0_0_3px_rgba(201,176,138,0.14)] ${
      hasError ? "border-[#B86A4A] focus:border-[#B86A4A]" : "border-[#E1D6C7] focus:border-[#C4B08E]"
    } ${isRtl ? "text-right leading-7" : ""} ${isLtrValue ? "text-left" : ""}`;
  // Connects a field to its error message for screen readers.
  const errorProps = (field: CheckedField) =>
    errors[field]
      ? { "aria-invalid": true as const, "aria-describedby": errorId(field) }
      : {};
  const labelClasses = "mb-2 block text-sm font-medium text-[#415B4C]";
  const textLeading = isRtl ? "leading-[1.95]" : "leading-7";
  const submitAlignment = isRtl ? "items-end text-right" : "items-start text-left";
  const secondaryButtonClasses =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#CDB98E] bg-[#FFFDFC] px-5 py-2.5 text-sm font-semibold text-[#2E4D3F] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#F3ECDF]";

  return (
    <div
      className={`join-reveal rounded-[1.35rem] border border-[#DED2C1]/90 bg-[#FFFDFC]/88 p-6 shadow-[0_20px_42px_rgba(60,52,42,0.055)] backdrop-blur-sm sm:p-8 ${containerAlignment}`}
      style={{ animationDelay: "120ms" }}
    >
      <div className="rounded-[1rem] border border-[#E7DCCB]/85 bg-[#F8F2E9]/78 px-4 py-4">
        <p
          className={`text-sm font-semibold text-[#415B4C] ${
            isRtl ? "leading-[2]" : "leading-7"
          }`}
        >
          {copy.note}
        </p>
      </div>

      <form
        ref={formRef}
        action={`mailto:${copy.recipientEmail}`}
        method="post"
        encType="text/plain"
        dir={isRtl ? "rtl" : "ltr"}
        className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2"
        onSubmit={handleSubmit}
        onInput={handleInput}
      >
        <label className="block">
          <span className={labelClasses}>{copy.fields.fullName}</span>
          <input
            required
            type="text"
            name="fullName"
            maxLength={120}
            className={fieldClasses(Boolean(errors.fullName))}
            autoComplete="name"
            {...errorProps("fullName")}
          />
          <FieldError id={errorId("fullName")} message={errors.fullName} />
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.guardianName}</span>
          <input
            type="text"
            name="guardianName"
            maxLength={120}
            className={fieldClasses()}
            autoComplete="name"
          />
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.phone}</span>
          <input
            required
            type="tel"
            name="phone"
            dir="ltr"
            maxLength={30}
            className={fieldClasses(Boolean(errors.phone), true)}
            autoComplete="tel"
            {...errorProps("phone")}
          />
          <FieldError id={errorId("phone")} message={errors.phone} />
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.email}</span>
          <input
            required
            type="email"
            name="email"
            dir="ltr"
            maxLength={254}
            className={fieldClasses(Boolean(errors.email), true)}
            autoComplete="email"
            {...errorProps("email")}
          />
          <FieldError id={errorId("email")} message={errors.email} />
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.age}</span>
          <input
            type="text"
            name="age"
            dir="ltr"
            maxLength={20}
            className={fieldClasses(false, true)}
            inputMode="numeric"
          />
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.status}</span>
          <select name="status" className={fieldClasses()} defaultValue={copy.statusOptions[0]}>
            {copy.statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.hasUniform}</span>
          <select
            name="hasUniform"
            className={fieldClasses()}
            defaultValue={copy.uniformOptions[0]}
          >
            {copy.uniformOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelClasses}>{copy.fields.size}</span>
          <select name="size" className={fieldClasses()} defaultValue={copy.sizeOptions[4]}>
            {copy.sizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClasses}>{copy.fields.message}</span>
          {/* A length limit keeps the email link short enough for every mail app. */}
          <textarea
            required
            name="message"
            rows={5}
            maxLength={1000}
            className={`${fieldClasses(Boolean(errors.message))} resize-y`}
            placeholder={copy.messagePlaceholder}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={`${errors.message ? `${errorId("message")} ` : ""}${idPrefix}-message-helper`}
          />
          <FieldError id={errorId("message")} message={errors.message} />
          <span
            id={`${idPrefix}-message-helper`}
            className={`mt-2 block text-xs text-[#4B4A45]/62 ${
              isRtl ? "leading-6" : "leading-5"
            }`}
          >
            {copy.messageHelper}
          </span>
        </label>

        {/* Privacy notice and consent sit right above the button they apply to. */}
        <div className="sm:col-span-2 rounded-[1rem] border border-[#E7DCCB]/85 bg-[#F8F2E9]/60 px-4 py-4">
          <p className="text-sm font-semibold text-[#415B4C]">{copy.privacyTitle}</p>
          <p className={`mt-1 text-xs text-[#4B4A45]/80 ${isRtl ? "leading-6" : "leading-5"}`}>
            {copy.privacyNotice}
          </p>

          <label className="mt-4 flex items-start gap-3">
            <input
              required
              type="checkbox"
              name="consent"
              value="yes"
              className="mt-0.5 h-5 w-5 shrink-0 accent-[#2E4D3F]"
              {...errorProps("consent")}
            />
            <span className={`text-sm text-[#403D37] ${isRtl ? "leading-7" : "leading-6"}`}>
              {copy.consentLabel}
            </span>
          </label>
          <FieldError id={errorId("consent")} message={errors.consent} />
        </div>

        <div className={`sm:col-span-2 flex flex-col ${submitAlignment}`}>
          {hasErrors ? (
            <p role="alert" className="mb-3 text-sm font-semibold text-[#9A4F31]">
              {copy.validation.summary}
            </p>
          ) : null}

          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#CDB98E] bg-[#2E4D3F] px-6 py-3 text-sm font-semibold text-[#F8F2E8] shadow-[0_14px_30px_rgba(46,77,63,0.18)] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#365946]"
          >
            {copy.submitLabel}
          </button>

          {submitted && !hasErrors ? (
            <p role="status" className={`mt-4 text-sm text-[#415B4C] ${textLeading}`}>
              {copy.successMessage}
            </p>
          ) : null}

          {/* Fallback for visitors whose device has no email app set up. */}
          <div className="mt-5 w-full rounded-[1rem] border border-[#E7DCCB]/85 bg-[#FBF8F2] px-4 py-4">
            <p className={`text-sm text-[#403D37] ${textLeading}`}>{copy.fallback.text}</p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButtonClasses}
                onClick={handleWhatsAppClick}
              >
                <ChatIcon />
                {copy.fallback.whatsappLabel}
              </a>

              <button type="button" className={secondaryButtonClasses} onClick={handleCopyEmail}>
                <CopyIcon />
                {copy.fallback.copyEmailLabel}
              </button>
            </div>

            <p className="mt-3 text-sm font-medium text-[#2E4D3F]">
              <span dir="ltr" className="select-all">{copy.recipientEmail}</span>
            </p>

            <p aria-live="polite" className="mt-1 min-h-5 text-xs font-semibold text-[#415B4C]">
              {copyState === "copied" ? copy.fallback.copiedLabel : null}
              {copyState === "failed" ? copy.fallback.copyFailedLabel : null}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
