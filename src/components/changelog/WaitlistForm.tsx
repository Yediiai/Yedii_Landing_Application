"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { isValidEmail, submitNewsletterAction } from "@/lib/newsletter";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const [joinedEmail, setJoinedEmail] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setFeedback("Please agree to receive launch updates before joining.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const result = await submitNewsletterAction(email, "subscribe", {
        consent: true,
      });
      setJoinedEmail(result.email);
      setEmail("");
      setConsent(false);
      setStatus("success");
      setFeedback(result.message);
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-[#F0FDF4] border border-[#BBF7D0] text-sm text-[#166534]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
          <span className="truncate">
            {feedback || (
              <>
                You&apos;re on the list — check{" "}
                <strong className="font-semibold">{joinedEmail}</strong> to confirm.
              </>
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
          }}
          className="text-xs font-medium underline underline-offset-2 shrink-0 cursor-pointer text-left sm:text-right"
        >
          Add another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setFeedback("");
            }
          }}
          placeholder="you@company.com"
          aria-label="Email address"
          aria-invalid={status === "error"}
          disabled={status === "submitting"}
          className="flex-1 h-[42px] px-3.5 bg-white border border-[#D1D5DB] text-sm text-[#141C2E] placeholder:text-[#9AA0A8] focus:outline-none focus:border-[#141C2E]"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="h-[42px] px-5 bg-[#141C2E] hover:bg-black text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
        >
          {status === "submitting" ? "Joining..." : "Join waitlist"}
        </button>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#6B7280] cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => {
            setConsent(e.target.checked);
            if (status === "error") {
              setStatus("idle");
              setFeedback("");
            }
          }}
          disabled={status === "submitting"}
          className="mt-0.5 w-3.5 h-3.5 accent-[#141C2E] cursor-pointer shrink-0"
        />
        <span>
          I agree to receive launch updates from Yedii in accordance with the{" "}
          <Link
            href="/legal/privacy-policy"
            className="text-[#141C2E] underline underline-offset-2 hover:text-black"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {status === "error" && feedback && (
        <p role="alert" className="text-xs text-red-600 font-medium">
          {feedback}
        </p>
      )}
    </form>
  );
}
