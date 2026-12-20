"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Send } from "lucide-react";
import { businessTypeOptions, helpAreaOptions, site, whatsappUrl } from "@/lib/site";

type FieldName = "name" | "business" | "email" | "phone" | "businessType" | "area" | "challenge";

interface FormValues extends Record<FieldName, string> {
  website: string;
}

const initialValues: FormValues = {
  name: "",
  business: "",
  email: "",
  phone: "",
  businessType: "",
  area: "",
  challenge: "",
  website: "",
};

type FormErrors = Partial<Record<FieldName, string>>;

type SubmissionStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "fallback"; message: string }
  | { state: "error"; message: string };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.challenge.trim()) {
    errors.challenge = "Tell us briefly what challenge you want to solve.";
  } else if (values.challenge.trim().length < 10) {
    errors.challenge = "Please add a little more detail (at least 10 characters).";
  }
  if (values.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }
  return errors;
}

function buildEnquiryMessage(values: FormValues) {
  return [
    "Hello OneShift Agency, I'd like to discuss a business challenge.",
    `Name: ${values.name.trim()}`,
    values.business.trim() ? `Business: ${values.business.trim()}` : "",
    `Email: ${values.email.trim()}`,
    values.phone.trim() ? `Phone/WhatsApp: ${values.phone.trim()}` : "",
    values.businessType ? `Business type: ${values.businessType}` : "",
    values.area ? `Area of help: ${values.area}` : "",
    `Challenge: ${values.challenge.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export default function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ state: "idle" });

  const update = (field: keyof FormValues, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (field !== "website" && errors[field as FieldName]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }));
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const errorFields = Object.keys(nextErrors) as FieldName[];
    if (errorFields.length > 0) {
      setStatus({ state: "idle" });
      document.getElementById(`enquiry-${errorFields[0]}`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          business: values.business.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          businessType: values.businessType,
          area: values.area,
          challenge: values.challenge.trim(),
          website: values.website,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string; message?: string }
        | null;

      if (response.ok && data?.ok) {
        setStatus({ state: "success" });
        setValues(initialValues);
        return;
      }

      if (response.status === 503 || data?.code === "not_configured") {
        setStatus({
          state: "fallback",
          message:
            data?.message ||
            "Your details are still here — send them directly using the options below.",
        });
        return;
      }

      setStatus({
        state: "error",
        message:
          data?.message ||
          "We couldn't send your enquiry right now. Please try again, or send it directly using WhatsApp or email.",
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "We couldn't reach the server. Please check your connection and try again, or send your enquiry using WhatsApp or email.",
      });
    }
  };

  const fallbackWhatsApp = whatsappUrl(buildEnquiryMessage(values));
  const fallbackMailto = site.email
    ? `mailto:${site.email}?subject=${encodeURIComponent("Business enquiry — OneShift Agency")}&body=${encodeURIComponent(
        buildEnquiryMessage(values),
      )}`
    : null;

  const describedBy = (field: FieldName) => (errors[field] ? `enquiry-${field}-error` : undefined);

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <p className="form-hint">Fields marked * are required.</p>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-name">
            Name <span className="required" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            maxLength={120}
          />
          {errors.name && (
            <p className="field-error" id="enquiry-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-business">Business name</label>
          <input
            id="enquiry-business"
            name="business"
            type="text"
            autoComplete="organization"
            value={values.business}
            onChange={(event) => update("business", event.target.value)}
            maxLength={160}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-email">
            Email <span className="required" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            maxLength={254}
          />
          {errors.email && (
            <p className="field-error" id="enquiry-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-phone">Phone / WhatsApp</label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            maxLength={40}
          />
          {errors.phone && (
            <p className="field-error" id="enquiry-phone-error">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="enquiry-businessType">Business type</label>
          <select
            id="enquiry-businessType"
            name="businessType"
            value={values.businessType}
            onChange={(event) => update("businessType", event.target.value)}
          >
            <option value="">Select business type</option>
            {businessTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-area">Area where you need help</label>
          <select
            id="enquiry-area"
            name="area"
            value={values.area}
            onChange={(event) => update("area", event.target.value)}
          >
            <option value="">Select an area</option>
            {helpAreaOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="enquiry-challenge">
          Describe your challenge <span className="required" aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-challenge"
          name="challenge"
          rows={5}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.challenge)}
          aria-describedby={describedBy("challenge")}
          value={values.challenge}
          onChange={(event) => update("challenge", event.target.value)}
          maxLength={2000}
          placeholder="What is happening today, what would you like to improve, and what would success look like?"
        />
        {errors.challenge && (
          <p className="field-error" id="enquiry-challenge-error">
            {errors.challenge}
          </p>
        )}
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? "Sending…" : "Send enquiry"}
          <Send size={16} aria-hidden="true" />
        </button>
        <p className="form-privacy">
          By sending this enquiry, you agree to our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </div>

      <div className="form-status-wrap" aria-live="polite">
        {status.state === "success" && (
          <div className="form-status form-success" role="status">
            <strong>Enquiry sent.</strong>
            <p>
              Thank you — we&apos;ve received your enquiry and will review it. We&apos;ll reply using the contact
              details you provided.
            </p>
          </div>
        )}

        {status.state === "fallback" && (
          <div className="form-status form-warning" role="alert">
            <strong>Online submission is not connected yet.</strong>
            <p>{status.message}</p>
            <div className="form-status-actions">
              <a className="button button-primary" href={fallbackWhatsApp} target="_blank" rel="noopener noreferrer">
                Send via WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {fallbackMailto && (
                <a className="button button-ghost" href={fallbackMailto}>
                  Send via email <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        {status.state === "error" && (
          <div className="form-status form-error" role="alert">
            <strong>Your enquiry wasn&apos;t sent.</strong>
            <p>{status.message}</p>
            <div className="form-status-actions">
              <a className="button button-primary" href={fallbackWhatsApp} target="_blank" rel="noopener noreferrer">
                Send via WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {fallbackMailto && (
                <a className="button button-ghost" href={fallbackMailto}>
                  Send via email <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
