import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Home,
  MessageSquare,
  Mic,
  MoreVertical,
  Newspaper,
  Paperclip,
  X,
} from "lucide-react";

const CLASSIC_PROMPTS = [
  "How can Yedii help my business?",
  "What problems can Yedii solve?",
  "How does Yedii understand customers?",
];

export function WidgetTemplatesSection() {
  return (
    <section
      id="widget-templates"
      className="py-12 md:py-16 bg-transparent border-t border-zinc-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] leading-[1.15]">
            Two Built-In Chat Experiences
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Switch seamlessly between Classic chat and Messenger home layouts in the{" "}
            <Link
              href="/builder"
              className="font-semibold text-[#141C2E] underline underline-offset-4 decoration-zinc-300 hover:decoration-[#141C2E]"
            >
              Yedii Builder
            </Link>{" "}
            to match your brand.
          </p>
        </div>

        {/* Side-by-Side Widget Templates */}
        <div className="builder-preview-scope grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: CLASSIC CHAT TEMPLATE */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[390px] flex-1 rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_14px_40px_-14px_rgba(16,24,40,0.12)] overflow-hidden flex flex-col justify-between">
              <div>
                {/* Header */}
                <div className="px-4 py-3.5 border-b border-[#F0F1F3] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/Yedii.svg"
                      alt="Yedii"
                      className="w-7 h-7 object-contain shrink-0"
                    />
                    <span className="text-[14px] font-semibold text-[#111827]">
                      Yedii
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B7280]">
                    <MoreVertical className="w-4 h-4" aria-hidden="true" />
                    <X className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                {/* Body */}
                <div className="px-5 pt-4 pb-5 space-y-4">
                  <div className="text-center text-[11px] text-[#9AA0A8]">
                    16:21
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[16px] font-bold text-[#111827]">
                      Hi there! 👋
                    </h3>
                    <p className="text-[13.5px] text-[#6B7280] leading-relaxed">
                      I&apos;m here to help you with any questions or issues.
                      Whether you need assistance, have a question about a
                      product, or just want to learn more, I&apos;m happy to
                      help.
                    </p>
                  </div>

                  <div className="text-[13.5px] font-semibold text-[#111827]">
                    What can I help you with today?
                  </div>

                  <div className="space-y-3 pt-1">
                    {CLASSIC_PROMPTS.map((q) => (
                      <div
                        key={q}
                        className="flex items-center gap-2.5 text-[13px] text-[#374151]"
                      >
                        <ChevronRight
                          className="w-3.5 h-3.5 text-[#9AA0A8] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{q}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Composer */}
              <div className="p-3.5 pt-2">
                <div className="rounded-[12px] border border-[#D1D5DB] bg-white px-3.5 py-2.5 shadow-2xs">
                  <div className="text-[13px] text-[#9AA0A8]">
                    Ask a question...
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#6B7280]">
                      <Paperclip className="w-4 h-4" aria-hidden="true" />
                      <Mic className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span
                      className="w-8 h-8 rounded-full bg-[#E5E7EB] text-[#9AA0A8] flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: MESSENGER HOME TEMPLATE */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[390px] flex-1 rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_14px_40px_-14px_rgba(16,24,40,0.12)] overflow-hidden flex flex-col justify-between">
              <div className="flex-1 flex flex-col">
                {/* Gradient Hero */}
                <div
                  className="relative px-5 pt-4 pb-10 text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #EF0014 0%, #5B1976 48%, #0047D4 100%)",
                  }}
                >
                  <div className="flex justify-end">
                    <span
                      className="w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-white"
                      aria-hidden="true"
                    >
                      <X className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="mt-3 text-[14px] font-semibold text-white/95">
                    Hi there 👋
                  </div>
                  <h3 className="mt-0.5 text-[22px] font-bold tracking-tight text-white">
                    How can we help?
                  </h3>

                  {/* Soft fade to white */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-b from-transparent to-white"
                  />
                </div>

                {/* Overlapping Content Cards */}
                <div className="relative z-10 -mt-4 px-4 pb-4 space-y-3 flex-1">
                  {/* Send us a message */}
                  <div className="rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-semibold text-[#111827]">
                        Send us a message
                      </div>
                      <div className="text-[11.5px] text-[#6B7280] mt-0.5">
                        We typically reply in a few moments
                      </div>
                    </div>
                    <span
                      className="w-8 h-8 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Helpful Links */}
                  <div className="rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs">
                    <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
                      Helpful Links
                    </div>
                    <div className="divide-y divide-[#F3F4F6] text-[12.5px] font-medium text-[#111827]">
                      <div className="py-2 flex items-center justify-between">
                        <span>Help Center &amp; Docs</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#9AA0A8]" />
                      </div>
                      <div className="py-2 flex items-center justify-between">
                        <span>Pricing &amp; Plans</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#9AA0A8]" />
                      </div>
                    </div>
                  </div>

                  {/* Latest Updates */}
                  <div className="rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-semibold text-[#111827]">
                        Latest updates
                      </span>
                      <span className="text-[11.5px] font-medium text-[#4F46E5]">
                        View all
                      </span>
                    </div>
                    <div className="mt-2.5 rounded-[8px] border border-[#F0F1F3] p-3">
                      <div className="text-[12.5px] font-semibold text-[#111827]">
                        Welcome to our new support experience
                      </div>
                      <p className="text-[11.5px] text-[#6B7280] mt-1 leading-snug">
                        Get instant answers from our AI assistant or browse
                        helpful guides anytime.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Tab Bar */}
              <div className="border-t border-[#E5E7EB] bg-white px-4 py-2.5 grid grid-cols-3 text-center text-[11px]">
                <div className="flex flex-col items-center gap-1 text-[#111827] font-semibold">
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Home</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-[#6B7280]">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Messages</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-[#6B7280]">
                  <Newspaper className="w-4 h-4" aria-hidden="true" />
                  <span>News</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
