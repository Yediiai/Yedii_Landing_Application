"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Loader2,
  X,
  Check,
  ArrowRight,
  AlertCircle,
  Building2,
  ShieldCheck,
  Sliders,
  Sparkles,
  ChevronDown,
} from "lucide-react";

export type CompanySize =
  | "1-10"
  | "11-50"
  | "51-200"
  | "201-500"
  | "501-1000"
  | "1000+";

interface EnterpriseInquiryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companySize?: string;
}

const COMPANY_SIZE_OPTIONS: { label: string; value: CompanySize }[] = [
  { label: "1 – 10 employees", value: "1-10" },
  { label: "11 – 50 employees", value: "11-50" },
  { label: "51 – 200 employees", value: "51-200" },
  { label: "201 – 500 employees", value: "201-500" },
  { label: "501 – 1,000 employees", value: "501-1000" },
  { label: "1,000+ employees", value: "1000+" },
];

export function EnterpriseInquiryDialog({
  open,
  onOpenChange,
}: EnterpriseInquiryDialogProps) {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [companySize, setCompanySize] = useState<CompanySize>("51-200");
  const [isCompanySizeOpen, setIsCompanySizeOpen] = useState(false);
  const companySizeRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleClose = () => {
    setIsSubmitted(false);
    setErrorMessage(null);
    setFieldErrors({});
    setIsCompanySizeOpen(false);
    onOpenChange(false);
  };

  // Close Company Size dropdown on outside click
  useEffect(() => {
    if (!isCompanySizeOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        companySizeRef.current &&
        !companySizeRef.current.contains(e.target as Node)
      ) {
        setIsCompanySizeOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isCompanySizeOpen]);

  // Lock background scroll and listen to ESC key
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSubmitted(false);
        setErrorMessage(null);
        setFieldErrors({});
        onOpenChange(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange]);

  if (!open) return null;

  const validate = (): FormErrors => {
    const errors: FormErrors = {};

    if (!fullName.trim()) {
      errors.fullName = "Full name is required";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!workEmail.trim()) {
      errors.workEmail = "Work email is required";
    } else if (!emailPattern.test(workEmail.trim())) {
      errors.workEmail = "Please enter a valid email address";
    }

    if (!companySize) {
      errors.companySize = "Company size is required";
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});

    try {
      setIsSubmitting(true);
      const res = await fetch("/api/enterprise-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          workEmail: workEmail.trim().toLowerCase(),
          phoneNumber: phoneNumber.trim() || undefined,
          companySize,
          message: message.trim() || undefined,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enterprise inquiry. Please try again.");
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      console.error("Enterprise inquiry submission failed:", err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Failed to submit enterprise inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enterprise-dialog-title"
      className="keep-round fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B1120]/60 backdrop-blur-sm transition-opacity duration-200"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[780px] max-h-[92vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_25px_70px_-15px_rgba(15,23,42,0.3)] grid grid-cols-1 md:grid-cols-12 focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Enterprise Context Panel */}
        <div className="md:col-span-5 bg-[#141C2E] text-white p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide uppercase text-zinc-200">
              <Building2 className="w-3.5 h-3.5" />
              <span>Enterprise</span>
            </div>

            <div>
              <h3
                id="enterprise-dialog-title"
                className="text-xl sm:text-[22px] font-bold tracking-tight text-white leading-snug"
              >
                Tailored AI support for your organization
              </h3>
              <p className="text-[13px] text-zinc-300 mt-2 leading-relaxed">
                Tell us about your team and requirements. We will help configure the right setup for your business.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-zinc-100" />
                </div>
                <div>
                  <div className="text-[12.5px] font-semibold text-white">
                    Custom Quotas &amp; Agents
                  </div>
                  <div className="text-[11.5px] text-zinc-400 leading-snug">
                    Flexible agent, workspace, and knowledge source limits.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Sliders className="w-3.5 h-3.5 text-zinc-100" />
                </div>
                <div>
                  <div className="text-[12.5px] font-semibold text-white">
                    Flexible Model Controls
                  </div>
                  <div className="text-[11.5px] text-zinc-400 leading-snug">
                    Choose AI models, embeddings, and reranking settings.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-100" />
                </div>
                <div>
                  <div className="text-[12.5px] font-semibold text-white">
                    Dedicated Guidance
                  </div>
                  <div className="text-[11.5px] text-zinc-400 leading-snug">
                    Hands-on assistance with setup and widget deployment.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-white/10 text-[11.5px] text-zinc-400">
            Our team typically responds within 1 business day.
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between bg-white">
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-[#F1F5F9]">
            <div className="pr-2">
              <h4 className="text-[17px] font-semibold text-[#0F172A] leading-tight tracking-[-0.2px] m-0">
                Contact Enterprise
              </h4>
              <p className="text-[12.5px] text-[#64748B] mt-1 leading-snug">
                Share a few details and we&apos;ll reach out shortly.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="w-8 h-8 -mr-1 -mt-1 rounded-lg flex items-center justify-center text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer outline-none shrink-0"
            >
              <X className="h-4 w-4 stroke-[2]" />
            </button>
          </div>

          {/* Content */}
          {isSubmitted ? (
            <div className="py-10 flex flex-col items-center text-center my-auto">
              <div className="w-12 h-12 rounded-full bg-[#E8F5EE] border-2 border-[#D1F0E1] text-[#1B7A57] flex items-center justify-center mb-3.5">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>
              <h4 className="text-[17px] font-semibold text-[#0F172A]">
                Inquiry Sent
              </h4>
              <p className="text-[13px] text-[#475569] leading-relaxed mt-1.5 max-w-xs">
                Thank you, <span className="font-semibold text-[#0F172A]">{fullName}</span>.
                We will contact you at{" "}
                <span className="font-semibold text-[#0F172A]">{workEmail}</span> within 1 business day.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full max-w-[220px] h-[40px] rounded-xl bg-[#141C2E] hover:bg-black text-white text-[13px] font-semibold transition-all cursor-pointer shadow-xs active:scale-[0.99]"
              >
                Done
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-3.5 pt-4 flex-1 justify-between">
              <div className="space-y-3.5">
                {errorMessage && (
                  <div className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[12px] font-medium text-[#DC2626] flex items-start gap-1.5">
                    <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#334155]">
                    Full Name <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (fieldErrors.fullName) {
                        setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="e.g. Alex Morgan"
                    className="h-[40px] px-3.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] focus:bg-white text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#141C2E] focus:ring-2 focus:ring-[#141C2E]/10 focus:outline-none transition-all"
                  />
                  {fieldErrors.fullName && (
                    <span className="text-[11.5px] font-medium text-[#DC2626] leading-none flex items-center gap-1">
                      {fieldErrors.fullName}
                    </span>
                  )}
                </div>

                {/* Work Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#334155]">
                    Work Email <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="email"
                    value={workEmail}
                    onChange={(e) => {
                      setWorkEmail(e.target.value);
                      if (fieldErrors.workEmail) {
                        setFieldErrors((prev) => ({ ...prev, workEmail: undefined }));
                      }
                    }}
                    placeholder="e.g. alex@company.com"
                    className="h-[40px] px-3.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] focus:bg-white text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#141C2E] focus:ring-2 focus:ring-[#141C2E]/10 focus:outline-none transition-all"
                  />
                  {fieldErrors.workEmail && (
                    <span className="text-[11.5px] font-medium text-[#DC2626] leading-none flex items-center gap-1">
                      {fieldErrors.workEmail}
                    </span>
                  )}
                </div>

                {/* Phone & Company Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#334155]">
                      Phone <span className="text-[11px] font-normal text-[#94A3B8]">(Optional)</span>
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 555 0000"
                      className="h-[40px] px-3.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] focus:bg-white text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#141C2E] focus:ring-2 focus:ring-[#141C2E]/10 focus:outline-none transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5" ref={companySizeRef}>
                    <label className="text-[12px] font-medium text-[#334155]">
                      Company Size <span className="text-[#DC2626]">*</span>
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={isCompanySizeOpen}
                        onClick={() => setIsCompanySizeOpen((prev) => !prev)}
                        className="w-full h-[40px] pl-3.5 pr-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-white text-[12.5px] text-[#0F172A] focus:border-[#141C2E] focus:ring-2 focus:ring-[#141C2E]/10 focus:outline-none transition-all flex items-center justify-between cursor-pointer"
                      >
                        <span className="truncate font-medium">
                          {COMPANY_SIZE_OPTIONS.find((o) => o.value === companySize)?.label}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-150 ${
                            isCompanySizeOpen ? "rotate-180 text-[#0F172A]" : ""
                          }`}
                        />
                      </button>

                      {isCompanySizeOpen && (
                        <div
                          role="listbox"
                          className="absolute z-30 left-0 right-0 mt-1.5 rounded-xl border border-[#E2E8F0] bg-white shadow-[0_12px_32px_-8px_rgba(15,23,42,0.18)] p-1 space-y-0.5"
                        >
                          {COMPANY_SIZE_OPTIONS.map((opt) => {
                            const isSelected = opt.value === companySize;
                            return (
                              <button
                                key={opt.value}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setCompanySize(opt.value);
                                  setIsCompanySizeOpen(false);
                                  if (fieldErrors.companySize) {
                                    setFieldErrors((prev) => ({
                                      ...prev,
                                      companySize: undefined,
                                    }));
                                  }
                                }}
                                className={`w-full px-2.5 py-2 rounded-lg text-[12.5px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[#141C2E] text-white font-semibold"
                                    : "text-[#334155] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                                }`}
                              >
                                <span>{opt.label}</span>
                                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    {fieldErrors.companySize && (
                      <span className="text-[11.5px] font-medium text-[#DC2626] leading-none flex items-center gap-1">
                        {fieldErrors.companySize}
                      </span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] font-medium text-[#334155]">
                    Requirements <span className="text-[11px] font-normal text-[#94A3B8]">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Expected volume, models, or custom requirements..."
                    className="w-full p-3 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] focus:bg-white text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#141C2E] focus:ring-2 focus:ring-[#141C2E]/10 focus:outline-none transition-all resize-none leading-snug"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-[#F1F5F9] mt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isSubmitting}
                  className="px-4 h-[38px] rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[12.5px] font-medium text-[#475569] transition-all cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 h-[38px] rounded-lg bg-[#141C2E] hover:bg-black text-white text-[12.5px] font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 shadow-xs active:scale-[0.99]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
