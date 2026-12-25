"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { env } from "@/env";
import {
  CONTACT_SUBJECTS,
  ContactSubjectOption,
  contactService,
} from "@/services/contact.service";

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALUE_PROPS = [
  "One flexible AI platform to connect knowledge sources, automate replies, and resolve customer questions 24/7.",
  "Enterprise-grade security, custom model controls, and role-based workspace access for your entire team.",
  "Dedicated onboarding and guidance to help you build the right support workflow for your company.",
];

export function ContactUsView() {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [subject, setSubject] = useState<ContactSubjectOption | "">("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const submittingRef = useRef(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    } else if (fullName.trim().length > 120) {
      nextErrors.fullName = "Full name cannot exceed 120 characters.";
    }

    if (!workEmail.trim()) {
      nextErrors.workEmail = "Work email is required.";
    } else if (!EMAIL_PATTERN.test(workEmail.trim())) {
      nextErrors.workEmail = "Please enter a valid work email address.";
    }

    if (companyName.trim().length > 150) {
      nextErrors.companyName = "Company name cannot exceed 150 characters.";
    }

    if (!subject) {
      nextErrors.subject = "Please select a subject.";
    }

    if (!message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    } else if (message.trim().length > 5000) {
      nextErrors.message = "Message cannot exceed 5000 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    setSubmitError(null);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      await contactService.submitContactForm({
        fullName: fullName.trim(),
        workEmail: workEmail.trim(),
        companyName: companyName.trim() || undefined,
        subject: subject as ContactSubjectOption,
        message: message.trim(),
        website,
      });

      setIsSuccess(true);
      setFullName("");
      setWorkEmail("");
      setCompanyName("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please try again.";
      setSubmitError(msg);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    "w-full rounded-[6px] border border-[#E5E7EB] bg-white px-3 py-2 text-[14px] text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:outline-none transition-colors";

  return (
    <div className="w-full max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
      {/* 2-COLUMN NOTION-STYLE SPLIT LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: HERO + HIGHLIGHTS + SUPPORT LINK */}
        <div className="lg:col-span-5">
          <h1 className="text-[40px] sm:text-[48px] font-bold tracking-[-0.035em] text-[#111827] leading-[1.08] mb-3.5">
            Let&apos;s talk.
          </h1>
          <p className="text-[16px] font-normal text-[#6B7280] leading-[1.55] mb-7">
            Have questions about Yedii or looking to explore how AI can transform your customer support? We&apos;re here to help.
          </p>

          <div className="rounded-[10px] bg-[#F7F6F3] px-5 py-2 mb-5">
            {VALUE_PROPS.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 py-4 ${
                  idx !== VALUE_PROPS.length - 1 ? "border-b border-[#E9E7E2]" : ""
                }`}
              >
                <Check className="w-4 h-4 text-[#111827] shrink-0 mt-0.5 stroke-[2]" />
                <p className="text-[14px] text-[#1F2937] leading-[1.5]">{item}</p>
              </div>
            ))}
          </div>

          <p className="text-[13.5px] text-[#6B7280]">
            Looking for support?{" "}
            <Link
              href="/help-center"
              className="text-[#111827] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111827] transition-colors"
            >
              Visit help &amp; documentation
            </Link>
          </p>
        </div>

        {/* RIGHT COLUMN: CONTACT FORM */}
        <div className="lg:col-span-7">
          {isSuccess ? (
            <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-8 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
              <div className="w-9 h-9 rounded-full border border-[#E5E7EB] bg-[#F7F6F3] flex items-center justify-center mb-5">
                <Check className="w-4 h-4 text-[#111827]" />
              </div>
              <h2 className="text-[20px] font-semibold text-[#111827] tracking-[-0.015em] mb-2">
                Message received
              </h2>
              <p className="text-[14.5px] text-[#6B7280] leading-[1.6] mb-6">
                Thank you for reaching out. We&apos;ve sent a confirmation to your email and routed your message to the Yedii team. We&apos;ll reply within one business day.
              </p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="inline-flex items-center justify-center rounded-[6px] border border-[#E5E7EB] bg-white px-4 py-2 text-[13.5px] font-medium text-[#111827] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-[6px] border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-[#991B1B]"
                >
                  {submitError}
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Full Name <span className="text-[#6B7280]">*</span>
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  className={`${inputBaseClass} ${errors.fullName ? "border-[#DC2626]" : ""}`}
                />
                {errors.fullName && (
                  <p className="mt-1 text-[12px] text-[#DC2626]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-workEmail"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Work Email <span className="text-[#6B7280]">*</span>
                </label>
                <input
                  id="contact-workEmail"
                  name="workEmail"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="ada@company.com"
                  value={workEmail}
                  onChange={(e) => {
                    setWorkEmail(e.target.value);
                    if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
                  }}
                  className={`${inputBaseClass} ${errors.workEmail ? "border-[#DC2626]" : ""}`}
                />
                {errors.workEmail && (
                  <p className="mt-1 text-[12px] text-[#DC2626]">{errors.workEmail}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-companyName"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Company Name{" "}
                  <span className="text-[#9CA3AF] font-normal">(optional)</span>
                </label>
                <input
                  id="contact-companyName"
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Lovelace Inc."
                  value={companyName}
                  onChange={(e) => {
                    setCompanyName(e.target.value);
                    if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: undefined }));
                  }}
                  className={`${inputBaseClass} ${errors.companyName ? "border-[#DC2626]" : ""}`}
                />
                {errors.companyName && (
                  <p className="mt-1 text-[12px] text-[#DC2626]">{errors.companyName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Subject <span className="text-[#6B7280]">*</span>
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value as ContactSubjectOption | "");
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  className={`${inputBaseClass} ${!subject ? "text-[#9CA3AF]" : ""} ${errors.subject ? "border-[#DC2626]" : ""}`}
                >
                  <option value="" disabled>
                    Please select...
                  </option>
                  {CONTACT_SUBJECTS.map((option) => (
                    <option key={option} value={option} className="text-[#111827]">
                      {option}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p className="mt-1 text-[12px] text-[#DC2626]">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-medium text-[#111827] mb-1.5"
                >
                  Message <span className="text-[#6B7280]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="How are you looking to use Yedii?"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  className={`${inputBaseClass} resize-y min-h-[104px] ${errors.message ? "border-[#DC2626]" : ""}`}
                />
                {errors.message && (
                  <p className="mt-1 text-[12px] text-[#DC2626]">{errors.message}</p>
                )}
              </div>

              <div className="pt-1 space-y-2 text-[12.5px] text-[#6B7280] leading-[1.5]">
                <p>
                  By submitting this form, I acknowledge receipt of the{" "}
                  <Link
                    href="/legal/privacy-policy"
                    className="text-[#111827] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111827] transition-colors"
                  >
                    Yedii Privacy Policy
                  </Link>
                  .
                </p>
                <p>Fields marked with an asterisk (*) are required.</p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-[#141C2E] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#1E293B] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* ADDITIONAL INFORMATION */}
      <section
        aria-label="Additional contact information"
        className="border-t border-[#E5E7EB] mt-16 pt-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div>
            <h2 className="text-[13px] font-semibold text-[#111827] mb-1.5">
              General Inquiries
            </h2>
            <p className="text-[13px] text-[#6B7280] leading-[1.5] mb-2">
              Questions about Yedii, partnerships, or anything else.
            </p>
            <a
              href={`mailto:${env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
              className="text-[13.5px] font-medium text-[#111827] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111827] transition-colors"
            >
              {env.NEXT_PUBLIC_SUPPORT_EMAIL}
            </a>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#111827] mb-1.5">
              Sales &amp; Enterprise
            </h2>
            <p className="text-[13px] text-[#6B7280] leading-[1.5] mb-2">
              Custom plans, volume pricing, and security reviews.
            </p>
            <a
              href={`mailto:${env.NEXT_PUBLIC_SALES_EMAIL}`}
              className="text-[13.5px] font-medium text-[#111827] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111827] transition-colors"
            >
              {env.NEXT_PUBLIC_SALES_EMAIL}
            </a>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold text-[#111827] mb-1.5">
              Technical Support
            </h2>
            <p className="text-[13px] text-[#6B7280] leading-[1.5] mb-2">
              Help with setup, integrations, or troubleshooting.
            </p>
            <a
              href={`mailto:${env.NEXT_PUBLIC_SUPPORT_EMAIL}`}
              className="text-[13.5px] font-medium text-[#111827] underline underline-offset-4 decoration-[#D1D5DB] hover:decoration-[#111827] transition-colors"
            >
              {env.NEXT_PUBLIC_SUPPORT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
