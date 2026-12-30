"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Home,
  MessageSquare,
  Mic,
  Newspaper,
  Paperclip,
  RotateCcw,
  X,
} from "lucide-react";

export interface SampleMessageItem {
  id: string;
  role: "visitor" | "assistant";
  text: string;
}

/**
 * Edit this array to customize the 10-message auto-play conversation
 * (5 visitor questions and 5 Yedii replies, alternating).
 */
export const SAMPLE_CONVERSATION: SampleMessageItem[] = [
  {
    id: "m-1",
    role: "visitor",
    text: "How can Yedii help my business?",
  },
  {
    id: "m-2",
    role: "assistant",
    text: "Yedii turns your website pages, sitemaps, and PDFs into AI support agents that answer customer questions 24/7 with grounded knowledge.",
  },
  {
    id: "m-3",
    role: "visitor",
    text: "What problems can Yedii solve?",
  },
  {
    id: "m-4",
    role: "assistant",
    text: "It automates repetitive tier-1 questions, routes escalations into a shared team Inbox with AI summaries, and tracks resolution and sentiment in Analytics.",
  },
  {
    id: "m-5",
    role: "visitor",
    text: "How does Yedii understand customers?",
  },
  {
    id: "m-6",
    role: "assistant",
    text: "Yedii uses semantic vector search over your connected docs and evaluates customer sentiment and intent in real time.",
  },
  {
    id: "m-7",
    role: "visitor",
    text: "Can I test different AI models before going live?",
  },
  {
    id: "m-8",
    role: "assistant",
    text: "Yes! In the AI Playground you can test single models, compare two models side by side, and refine your system prompt before deploying.",
  },
  {
    id: "m-9",
    role: "visitor",
    text: "Can I customize the widget to match my brand?",
  },
  {
    id: "m-10",
    role: "assistant",
    text: "Yes. Use the Yedii Builder to switch between Classic chat and Messenger home layouts, adjust colors and corner styles, and embed with one script tag.",
  },
];

const SUGGESTED_QUESTIONS = [
  "How can Yedii help my business?",
  "What problems can Yedii solve?",
  "How does Yedii understand customers?",
] as const;

const SUGGESTED_REPLIES: Record<string, string> = {
  "How can Yedii help my business?":
    "Yedii turns your website pages, sitemaps, and PDFs into AI support agents that answer customer questions 24/7 with grounded knowledge.",
  "What problems can Yedii solve?":
    "It automates repetitive tier-1 questions, routes escalations into a shared team Inbox with AI summaries, and tracks resolution and sentiment in Analytics.",
  "How does Yedii understand customers?":
    "Yedii uses semantic vector search over your connected docs and evaluates customer sentiment and intent in real time.",
};

interface RenderedMessage extends SampleMessageItem {
  timestamp: string;
}

function formatLocalTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
}

let msgCounter = 1;
const nextMsgId = (prefix: string) => `${prefix}-${msgCounter++}`;

function getSampleReply(question: string): string {
  const exact = SUGGESTED_REPLIES[question.trim()];
  if (exact) return exact;

  const lower = question.toLowerCase();
  if (lower.includes("price") || lower.includes("pricing") || lower.includes("cost")) {
    return "You can view all Yedii plans on our Pricing page (/pricing), with predictable monthly tiers and no per-resolution fees.";
  }
  if (lower.includes("model") || lower.includes("playground") || lower.includes("prompt")) {
    return "In the AI Playground (/ai-playground), you can test single models, compare two models side by side, and customize system prompts.";
  }
  if (lower.includes("builder") || lower.includes("widget") || lower.includes("layout")) {
    return "The Yedii Builder (/builder) lets you customize colors, typography, radius, and switch between Classic chat and Messenger home layouts.";
  }
  if (lower.includes("inbox") || lower.includes("human") || lower.includes("escalat")) {
    return "Conversations can be reviewed and managed in the unified Yedii Inbox (/inbox) with Open/Resolved filters, AI summaries, and visitor location.";
  }
  return "Thanks for asking! Yedii grounds AI responses in your websites, sitemaps, and PDFs, and lets you test everything in the AI Playground before deploying.";
}

export function WidgetTemplatesSection() {
  const [messages, setMessages] = useState<RenderedMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const chatPanelRef = useRef<HTMLDivElement | null>(null);
  const messagesScrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const hasPlayedOnceRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const stopAutoPlay = useCallback(() => {
    clearAllTimers();
    setIsAutoPlaying(false);
  }, [clearAllTimers]);

  const startConversationPlayback = useCallback(() => {
    clearAllTimers();

    if (prefersReducedMotionRef.current) {
      const now = new Date();
      setMessages(
        SAMPLE_CONVERSATION.map((item, idx) => ({
          ...item,
          timestamp: formatLocalTime(new Date(now.getTime() + idx * 1000)),
        }))
      );
      setIsAutoPlaying(false);
      return;
    }

    setMessages([]);
    setIsAutoPlaying(true);

    SAMPLE_CONVERSATION.forEach((item, index) => {
      const timerId = window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            ...item,
            timestamp: formatLocalTime(new Date()),
          },
        ]);
        if (index === SAMPLE_CONVERSATION.length - 1) {
          setIsAutoPlaying(false);
        }
      }, (index + 1) * 1000);

      timersRef.current.push(timerId);
    });
  }, [clearAllTimers]);

  // Detect reduced motion preference and clean up timers on unmount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = mq.matches;

    const handleChange = (e: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", handleChange);

    return () => {
      mq.removeEventListener("change", handleChange);
      clearAllTimers();
    };
  }, [clearAllTimers]);

  // Auto-play once when at least 50% of the chat panel is visible
  useEffect(() => {
    const el = chatPanelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5
        );
        if (isVisible && !hasPlayedOnceRef.current) {
          hasPlayedOnceRef.current = true;
          startConversationPlayback();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [startConversationPlayback]);

  // Auto-scroll inside the chat panel only (never scroll the page)
  useEffect(() => {
    const container = messagesScrollRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: prefersReducedMotionRef.current ? "auto" : "smooth",
    });
  }, [messages]);

  const handleRestart = () => {
    hasPlayedOnceRef.current = true;
    setInputValue("");
    startConversationPlayback();
  };

  const sendVisitorQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    stopAutoPlay();
    const nowTime = formatLocalTime(new Date());
    const userMsg: RenderedMessage = {
      id: nextMsgId("user"),
      role: "visitor",
      text: trimmed,
      timestamp: nowTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    const replyText = getSampleReply(trimmed);
    const delay = prefersReducedMotionRef.current ? 0 : 350;
    const replyTimer = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: nextMsgId("reply"),
          role: "assistant",
          text: replyText,
          timestamp: formatLocalTime(new Date()),
        },
      ]);
    }, delay);

    timersRef.current.push(replyTimer);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendVisitorQuestion(inputValue);
  };

  const handleFocusChatInput = () => {
    stopAutoPlay();
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <section
      id="widget-templates"
      aria-labelledby="live-widget-preview-heading"
      className="py-12 md:py-16 bg-transparent border-t border-zinc-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <h2
            id="live-widget-preview-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] leading-[1.15]"
          >
            Two Built-In Chat Experiences
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed">
            Switch seamlessly between Classic chat and Messenger home layouts in
            the{" "}
            <Link
              href="/builder"
              className="font-semibold text-[#141C2E] underline underline-offset-4 decoration-zinc-300 hover:decoration-[#141C2E] rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E]"
            >
              Yedii Builder
            </Link>{" "}
            to match your brand.
          </p>
        </div>

        {/* Side-by-Side Widget Mockups (388x600 on desktop, stacked on mobile) */}
        <div className="builder-preview-scope grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start justify-items-center">
          {/* LEFT: CLASSIC CHAT PANEL */}
          <div
            ref={chatPanelRef}
            className="w-full max-w-[388px] h-[600px] rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_14px_40px_-14px_rgba(16,24,40,0.12)] overflow-hidden flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-[#F0F1F3] flex items-center justify-between shrink-0 bg-white">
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
              <button
                type="button"
                onClick={handleRestart}
                className="w-8 h-8 inline-flex items-center justify-center rounded-[8px] border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-[#374151] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E]"
                aria-label="Restart sample conversation"
                title="Restart"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div
              ref={messagesScrollRef}
              className="flex-1 min-h-0 overflow-y-auto px-5 pt-4 pb-4 space-y-4 builder-scrollbar"
            >
              {/* Greeting & Intro */}
              <div className="space-y-2">
                <h3 className="text-[16px] font-bold text-[#111827]">
                  Hi there! 👋
                </h3>
                <p className="text-[13.5px] text-[#6B7280] leading-relaxed">
                  I&apos;m here to help you with any questions or issues.
                  Whether you need assistance, have a question about a product,
                  or just want to learn more, I&apos;m happy to help.
                </p>
              </div>

              {/* Suggested Questions */}
              <div className="space-y-2">
                <div className="text-[13px] font-semibold text-[#111827]">
                  What can I help you with today?
                </div>
                <div className="space-y-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => sendVisitorQuestion(q)}
                      className="w-full flex items-center gap-2 text-left px-2.5 py-1.5 rounded-[8px] text-[13px] text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E]"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#9AA0A8] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{q}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Conversation Thread */}
              <div
                aria-live="polite"
                aria-label="Sample chat conversation"
                className="space-y-3 pt-2"
              >
                {messages.map((msg) => {
                  const isVisitor = msg.role === "visitor";
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        isVisitor ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-[12px] px-3.5 py-2 text-[12.5px] leading-relaxed ${
                          isVisitor
                            ? "bg-[#141C2E] text-white"
                            : "bg-[#F4F5F7] text-[#111827] border border-[#E5E7EB]"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 px-1 text-[10.5px] text-[#9AA0A8] tabular-nums">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
                {isAutoPlaying && (
                  <div className="text-[11px] text-[#9AA0A8] italic">
                    Typing…
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Composer */}
            <form onSubmit={handleFormSubmit} className="p-3.5 pt-2 shrink-0 bg-white">
              <div className="rounded-[12px] border border-[#D1D5DB] bg-white px-3.5 py-2.5 shadow-2xs focus-within:border-[#141C2E] transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onFocus={stopAutoPlay}
                  onChange={(e) => {
                    stopAutoPlay();
                    setInputValue(e.target.value);
                  }}
                  placeholder="Ask a question…"
                  aria-label="Ask a question"
                  className="w-full text-[13px] text-[#111827] placeholder:text-[#9AA0A8] bg-transparent focus:outline-none"
                />
                <div className="mt-2.5 flex items-center justify-between">
                  <div
                    className="flex items-center gap-2.5 text-[#6B7280]"
                    aria-hidden="true"
                  >
                    <Paperclip className="w-4 h-4" />
                    <Mic className="w-4 h-4" />
                  </div>
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    aria-label="Send message"
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] ${
                      inputValue.trim()
                        ? "bg-[#141C2E] text-white hover:bg-black cursor-pointer"
                        : "bg-[#E5E7EB] text-[#9AA0A8] cursor-default"
                    }`}
                  >
                    <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* RIGHT: HELP HOME PANEL */}
          <div className="w-full max-w-[388px] h-[600px] rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0_14px_40px_-14px_rgba(16,24,40,0.12)] overflow-hidden flex flex-col justify-between">
            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col builder-scrollbar">
              {/* Gradient Hero */}
              <div
                className="relative px-5 pt-4 pb-10 text-white shrink-0"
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
                <button
                  type="button"
                  onClick={handleFocusChatInput}
                  className="w-full text-left rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs flex items-center justify-between gap-3 hover:border-[#D0D5DD] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E]"
                >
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
                </button>

                {/* Helpful Links */}
                <div className="rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs">
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
                    Helpful Links
                  </div>
                  <div className="divide-y divide-[#F3F4F6] text-[12.5px] font-medium text-[#111827]">
                    <Link
                      href="/help-center"
                      className="py-2 flex items-center justify-between hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] rounded-[4px]"
                    >
                      <span>Help Center &amp; Docs</span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#9AA0A8]"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href="/pricing"
                      className="py-2 flex items-center justify-between hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] rounded-[4px]"
                    >
                      <span>Pricing &amp; Plans</span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-[#9AA0A8]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* Latest Updates */}
                <div className="rounded-[12px] bg-white border border-[#ECEEF2] p-3.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[#111827]">
                      Latest updates
                    </span>
                    <Link
                      href="/changelog"
                      className="text-[11.5px] font-medium text-[#4F46E5] hover:underline rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E]"
                    >
                      View all
                    </Link>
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
            <div className="border-t border-[#E5E7EB] bg-white px-4 py-2.5 grid grid-cols-3 text-center text-[11px] shrink-0">
              <div className="flex flex-col items-center gap-1 text-[#111827] font-semibold">
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Home</span>
              </div>
              <button
                type="button"
                onClick={handleFocusChatInput}
                className="flex flex-col items-center gap-1 text-[#6B7280] hover:text-[#111827] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] rounded-[6px]"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Messages</span>
              </button>
              <Link
                href="/changelog"
                className="flex flex-col items-center gap-1 text-[#6B7280] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] rounded-[6px]"
              >
                <Newspaper className="w-4 h-4" aria-hidden="true" />
                <span>News</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
