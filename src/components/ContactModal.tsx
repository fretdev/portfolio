"use client";

import React, { useId, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
  X,
} from "lucide-react";
import { contactEmail } from "@/src/data";
import { cn } from "@/src/lib/utils";
import { ModalShell } from "./ui/ModalShell";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const titleId = useId();
  const descId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validateFields = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      errors.name = "Please enter at least 2 characters for your name.";
    } else if (trimmedName.length > 100) {
      errors.name = "Name must be 100 characters or fewer.";
    }

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (trimmedMessage.length < 10) {
      errors.message = "Please share at least 10 characters about your inquiry.";
    } else if (trimmedMessage.length > 3000) {
      errors.message = "Message must be 3000 characters or fewer.";
    }

    return errors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setFormError(
        `Could not copy automatically. You can email me directly at ${contactEmail}.`
      );
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setWebsite("");
    setFieldErrors({});
    setFormError(null);
    setSubmitted(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const validationErrors = validateFields();
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setFormError(
          payload.error ||
            "Unable to send your message right now. Please try direct email below."
        );
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setFormError(
        "Network error while sending your message. Please try again or use direct email below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    "Portfolio Inquiry"
  )}`;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      ariaLabelledBy={titleId}
      ariaDescribedBy={descId}
      panelClassName="max-w-xl p-6 sm:p-8"
    >
      {/* Modal Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
            Direct Inquiry
          </p>
          <h3
            id={titleId}
            className="mt-2 text-2xl font-bold tracking-tight text-white-200 sm:text-3xl"
          >
            Start a conversation
          </h3>
          <p
            id={descId}
            className="mt-2 text-sm leading-relaxed text-white-100"
          >
            Share your role, project scope, or technical question and I will get
            back to you promptly.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-brand-border bg-elevated/80 text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Confirmation State or Inquiry Form */}
      {submitted ? (
        <div className="mt-7 rounded-2xl border border-accent/40 bg-black-100/80 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h4 className="mt-4 text-xl font-bold text-white-200">
            Message sent successfully
          </h4>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white-100">
            Thank you for reaching out. I have received your inquiry and
            typically respond within 24 hours from Lagos, Nigeria.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-xl border border-brand-border bg-elevated px-5 py-2.5 text-sm font-medium text-white-200 transition-colors duration-200 hover:border-accent/50"
            >
              Send Another Message
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black-100 transition-colors duration-200 hover:bg-accent-hover"
            >
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Hidden Honeypot Field for Spam Protection */}
          <div aria-hidden="true" className="hidden">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          {formError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-destructive/60 bg-destructive/10 px-4 py-3 text-sm text-white-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white-100"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                disabled={submitting}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (fieldErrors.name) {
                    setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="Your name"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={
                  fieldErrors.name ? "contact-name-error" : undefined
                }
                className={cn(
                  "w-full rounded-xl border bg-black-100/90 px-4 py-3 text-sm text-white-200 placeholder:text-highlight transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-60",
                  fieldErrors.name
                    ? "border-destructive/70"
                    : "border-brand-border"
                )}
              />
              {fieldErrors.name && (
                <p
                  id="contact-name-error"
                  className="mt-1.5 text-xs text-accent-hover"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white-100"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                disabled={submitting}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="you@company.com"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? "contact-email-error" : undefined
                }
                className={cn(
                  "w-full rounded-xl border bg-black-100/90 px-4 py-3 text-sm text-white-200 placeholder:text-highlight transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-60",
                  fieldErrors.email
                    ? "border-destructive/70"
                    : "border-brand-border"
                )}
              />
              {fieldErrors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1.5 text-xs text-accent-hover"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-white-100"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              disabled={submitting}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (fieldErrors.message) {
                  setFieldErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              placeholder="Tell me about the role, timeline, or project you have in mind..."
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? "contact-message-error" : undefined
              }
              className={cn(
                "w-full resize-none rounded-xl border bg-black-100/90 px-4 py-3 text-sm leading-relaxed text-white-200 placeholder:text-highlight transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/60 disabled:opacity-60",
                fieldErrors.message
                  ? "border-destructive/70"
                  : "border-brand-border"
              )}
            />
            {fieldErrors.message && (
              <p
                id="contact-message-error"
                className="mt-1.5 text-xs text-accent-hover"
              >
                {fieldErrors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="group relative inline-flex h-12 w-full cursor-pointer overflow-hidden rounded-lg p-px focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span className="absolute inset-0 bg-accent transition-colors duration-200 group-hover:bg-accent-hover" />
            <span className="relative inline-flex h-full w-full items-center justify-center gap-2 rounded-[7px] bg-black-100 px-6 text-sm font-medium text-white-200 transition-colors duration-200 group-hover:bg-elevated">
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                  <span>Sending message...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="h-4 w-4 text-accent" />
                </>
              )}
            </span>
          </button>
        </form>
      )}

      {/* Secondary Actions: Copy Email + Direct Mail App Fallback */}
      <div className="mt-6 border-t border-brand-border/70 pt-5">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-border bg-elevated/70 px-4 py-2.5 text-xs font-medium text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200 sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-accent" />
                <span className="text-accent">Copied Email</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-accent" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={mailtoHref}
            className="flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-elevated/70 px-4 py-2.5 text-xs font-medium text-white-100 transition-colors duration-200 hover:border-accent/50 hover:text-white-200 sm:text-sm"
          >
            <Mail className="h-4 w-4 text-accent" />
            <span>Open Email App</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-highlight" />
          </a>
        </div>

        {/* Location & Response Time Note */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white-100/80">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span>Lagos, Nigeria</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" />
            <span>Typically replies within 24 hours</span>
          </span>
        </div>
      </div>
    </ModalShell>
  );
}
