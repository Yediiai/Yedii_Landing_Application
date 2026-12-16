"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function ConfirmContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [state, setState] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!token) {
      setState("error");
      setMessage("Confirmation token is missing.");
      return;
    }

    let cancelled = false;
    fetch(`/api/newsletter/confirm?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          message?: string;
          error?: string;
          email?: string;
        };
        if (cancelled) return;
        if (!res.ok) {
          setState("error");
          setMessage(data.error || "Invalid or expired confirmation link.");
          return;
        }
        setState("success");
        setEmail(data.email || "");
        setMessage(data.message || "Your newsletter subscription is now confirmed.");
      })
      .catch(() => {
        if (cancelled) return;
        setState("error");
        setMessage("Unable to verify confirmation link right now. Please try again.");
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <div className="w-full max-w-lg bg-white border border-[#E4E5E8] p-7 sm:p-9 shadow-xs">
      {state === "loading" && (
        <div className="flex flex-col items-center text-center py-6 gap-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#141C2E]" />
          <p className="text-sm text-[#6B7280]">Confirming your newsletter subscription...</p>
        </div>
      )}

      {state === "success" && (
        <div className="space-y-4">
          <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-[#059669]" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#141C2E]">
            Subscription confirmed
          </h1>
          <p className="text-sm text-[#6B7280] leading-relaxed">
            {email ? (
              <>
                <strong>{email}</strong> is now subscribed to Yedii product updates, industry insights, and event invitations.
              </>
            ) : (
              message
            )}
          </p>
        </div>
      )}

      {state === "error" && (
        <div className="space-y-4">
          <div className="w-10 h-10 bg-red-50 border border-red-200 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#141C2E]">
            Confirmation failed
          </h1>
          <p className="text-sm text-[#6B7280] leading-relaxed">{message}</p>
        </div>
      )}

      <div className="mt-6 pt-5 border-t border-[#E4E5E8]">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141C2E] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Yedii home</span>
        </Link>
      </div>
    </div>
  );
}

export default function NewsletterConfirmPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#141C2E] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <Suspense fallback={<div className="text-sm text-[#6B7280]">Loading...</div>}>
          <ConfirmContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
