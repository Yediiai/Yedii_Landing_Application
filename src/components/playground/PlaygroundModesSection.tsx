"use client";

import React from "react";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronRight,
  MessageSquareText,
  Mic,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  User,
  X,
} from "lucide-react";

function SingleModelPreview() {
  const starterPrompts = [
    "How can Yedii help my business?",
    "What problems can Yedii solve?",
    "How does Yedii understand cust...",
  ];

  return (
    <div className="rounded-2xl border border-[#ECEEF2] bg-white px-6 py-6 sm:px-9 sm:py-7 shadow-[0_2px_12px_rgba(16,24,40,0.04)] flex flex-col justify-between">
      <div>
        <div
          className="w-10 h-10 rounded-[12px] bg-[#111827] text-white flex items-center justify-center shadow-xs"
          aria-hidden="true"
        >
          <Sparkles className="w-5 h-5" />
        </div>

        <h4 className="mt-3.5 text-[19px] sm:text-[20px] font-bold tracking-tight text-[#111827] leading-snug">
          Hi! I&apos;m Yedii, your AI agent.
        </h4>
        <p className="mt-1 text-[13px] text-[#6B7280]">
          Ask me anything based on my training information.
        </p>

        <div className="mt-4 flex flex-col items-start gap-2">
          {starterPrompts.map((prompt) => (
            <div
              key={prompt}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[10px] bg-white border border-[#E5E7EB] text-[12.5px] text-[#374151] shadow-2xs"
            >
              <ChevronRight className="w-3.5 h-3.5 text-[#9AA0A8] shrink-0" />
              <span>{prompt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-2xs">
          <span className="text-[13.5px] text-[#9AA0A8] truncate">
            Ask your agent anything...
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <Mic className="w-4 h-4 text-[#6B7280]" aria-hidden="true" />
            <span
              className="w-8 h-8 rounded-full bg-[#EAECEF] text-[#9AA0A8] flex items-center justify-center"
              aria-hidden="true"
            >
              <ArrowUp className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-[#141C2E]">
              <img
                src="/images/providers/deepseek.svg"
                alt="DeepSeek logo"
                className="w-4 h-4 object-contain shrink-0"
              />
              <span>Deepseek V4.1 Flash</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#6B7280] font-medium">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Settings</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#141C2E] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Prompt</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Compare</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModelComparisonPreview() {
  return (
    <div className="rounded-2xl border border-[#ECEEF2] bg-white px-6 py-5 sm:px-7 sm:py-6 shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
      {/* Top Prompt Row */}
      <div className="pb-4 border-b border-[#F0F1F3] flex items-center gap-3">
        <div
          className="w-7 h-7 rounded-lg border border-[#E5E7EB] bg-white flex items-center justify-center text-[#6B7280] shrink-0"
          aria-hidden="true"
        >
          <User className="w-3.5 h-3.5" />
        </div>
        <span className="text-[13.5px] font-medium text-[#111827]">
          How can Yedii help my business?
        </span>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: GPT 4o */}
        <div className="min-w-0">
          <div className="pb-3 border-b border-[#F0F1F3] flex items-center gap-2.5">
            <img
              src="/images/providers/openai.svg"
              alt="OpenAI logo"
              className="w-5 h-5 object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="text-[13px] font-semibold text-[#111827]">
                GPT 4o
              </div>
              <div className="text-[11.5px] text-[#6B7280]">OpenAI</div>
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] text-[#6B7280]">
            <span>Worked for 12s, 1 search, 2 documents</span>
            <ChevronDown className="w-3 h-3" />
          </div>

          <div className="mt-3 text-[12.5px] leading-[1.6] text-[#374151] space-y-2.5">
            <p>
              Yedii can significantly enhance your business operations by
              transforming your business knowledge into intelligent AI agents.
              Here&apos;s how Yedii can help:
            </p>
            <ul className="list-disc pl-4 space-y-1.5">
              <li>
                <strong className="font-semibold text-[#111827]">
                  Automated Customer Support:
                </strong>{" "}
                Yedii can resolve up to 75% of tier-1 customer inquiries
                instantly by connecting directly to your company knowledge
                base, documentation, and operational databases. This reduces the
                workload on your support team and improves response times.
              </li>
            </ul>
          </div>
        </div>

        {/* Right: Deepseek V4.1 Flash */}
        <div className="min-w-0">
          <div className="pb-3 border-b border-[#F0F1F3] flex items-center gap-2.5">
            <img
              src="/images/providers/deepseek.svg"
              alt="DeepSeek logo"
              className="w-5 h-5 object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="text-[13px] font-semibold text-[#111827]">
                Deepseek V4.1 Flash
              </div>
              <div className="text-[11.5px] text-[#6B7280]">DeepSeek</div>
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 text-[11.5px] text-[#6B7280]">
            <span>Worked for 12s, 1 search, 2 documents</span>
            <ChevronDown className="w-3 h-3" />
          </div>

          <div className="mt-3 text-[12.5px] leading-[1.6] text-[#374151] space-y-2.5">
            <p>Great question! Here&apos;s how Yedii can help your business:</p>
            <p className="font-semibold text-[#111827]">
              Resolve support tickets faster
            </p>
            <ul className="list-disc pl-4 space-y-1.5">
              <li>
                Yedii is an autonomous AI customer support and workflow agent
                platform that resolves up to
              </li>
            </ul>
            <p className="font-semibold text-[#111827]">
              75% of tier-1 customer inquiries instantly.
            </p>
            <ul className="list-disc pl-4 space-y-1.5">
              <li>Answers are</li>
            </ul>
            <p>
              <strong className="font-semibold text-[#111827]">
                cited and grounded
              </strong>{" "}
              in your own company knowledge, so
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Composer & Toolbar */}
      <div className="mt-5 pt-2">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-2xs">
          <span className="text-[13px] text-[#9AA0A8] truncate">
            Ask one question of every selected model...
          </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <Mic className="w-4 h-4 text-[#6B7280]" aria-hidden="true" />
            <span
              className="w-8 h-8 rounded-full bg-[#EAECEF] text-[#9AA0A8] flex items-center justify-center"
              aria-hidden="true"
            >
              <ArrowUp className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[#6B7280]">Compare:</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111827]">
              <img
                src="/images/providers/openai.svg"
                alt="OpenAI logo"
                className="w-4 h-4 object-contain shrink-0"
              />
              <span>GPT 4o</span>
              <ChevronDown className="w-3 h-3 text-[#6B7280]" />
            </span>

            <span className="text-[#6B7280]">vs</span>

            <span className="inline-flex items-center gap-1.5 font-semibold text-[#111827]">
              <img
                src="/images/providers/deepseek.svg"
                alt="DeepSeek logo"
                className="w-4 h-4 object-contain shrink-0"
              />
              <span>Deepseek V4.1 Flash</span>
              <ChevronDown className="w-3 h-3 text-[#6B7280]" />
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#6B7280] font-medium ml-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Settings</span>
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E7EB] bg-white text-[12px] font-medium text-[#374151]">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to single model</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function PromptTestingPreview() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#ECEEF2] bg-white shadow-[0_2px_12px_rgba(16,24,40,0.04)]">
      {/* Blurred Playground Background */}
      <div className="pointer-events-none select-none blur-[2.5px] opacity-80">
        <SingleModelPreview />
      </div>

      {/* Dimmed Backdrop + Centered System Prompt Modal */}
      <div className="absolute inset-0 bg-[#141C2E]/35 backdrop-blur-[1.5px] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-[540px] rounded-2xl bg-white border border-[#E8E9EC] shadow-[0_20px_50px_-12px_rgba(20,28,46,0.28)] p-5 sm:p-6">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-[15px] font-bold text-[#111827]">
                <MessageSquareText className="w-4 h-4 text-[#111827]" />
                <span>System Prompt</span>
              </div>
              <p className="text-[12px] text-[#6B7280] mt-1">
                Review the instructions that guide your AI agent&apos;s responses.
              </p>
            </div>
            <X className="w-4 h-4 text-[#6B7280] shrink-0 mt-0.5" aria-hidden="true" />
          </div>

          {/* Prompt Editor Card */}
          <div className="mt-4 rounded-xl border border-[#E5E7EB] bg-white overflow-hidden">
            <div className="p-4 text-[12px] leading-[1.6] text-[#1F2937] space-y-2.5 max-h-[205px] overflow-y-auto">
              <div className="font-medium text-[#111827]">## Goal</div>
              <p>
                Your primary objective is to efficiently address and resolve
                customer inquiries, provide meticulously accurate information,
                and guide users toward the best possible outcomes using
                Yedii&apos;s solutions. You will achieve this through a highly
                structured, analytical support framework:
              </p>
              <div className="pt-1 font-medium text-[#111827]">
                1. **Initial Inquiry Classification:**
              </div>
              <p>
                - Immediately identify the customer&apos;s core intent (e.g.,
                pricing, feature inquiry, technical troubleshooting, account
                management, or general feedback).
              </p>
              <p className="text-[#4B5563]">
                - Determine if the user is a prospective buyer, a new user in
                the onboarding phase, or
              </p>
            </div>

            {/* Footer Status Bar */}
            <div className="px-4 py-2.5 border-t border-[#F0F1F3] bg-white flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
              <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Saved</span>
              </span>

              <div className="flex items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Revert to Yedii suggested prompt</span>
                </span>
                <span className="text-[#9AA0A8]">4246 characters</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlaygroundModesSection() {
  return (
    <section
      id="testing-modes"
      className="pt-24 pb-16 md:pt-28 md:pb-24 px-4 sm:px-6 lg:px-8 relative overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight text-[#141C2E] leading-[1.12]">
            One Playground. Multiple Ways to Test AI.
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-[17px] text-[#565C66] leading-relaxed max-w-2xl mx-auto">
            Explore different AI models in one workspace. Test individual models,
            compare responses side by side, and experiment with prompts to find
            what works best for your business.
          </p>

          {/* Quick Anchor Navigation */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-1 p-1 border border-zinc-200 bg-zinc-100/80 shadow-2xs">
            <a
              href="#mode-single"
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-[#141C2E] hover:bg-white transition-all"
            >
              01 · Single Model
            </a>
            <a
              href="#mode-compare"
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-[#141C2E] hover:bg-white transition-all"
            >
              02 · Model Comparison
            </a>
            <a
              href="#mode-prompt"
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-600 hover:text-[#141C2E] hover:bg-white transition-all"
            >
              03 · Prompt Testing
            </a>
          </div>
        </div>

        {/* Three Feature Rows with Interactive UI Previews */}
        <div className="space-y-16 md:space-y-24">
          {/* 01. Single Model Testing */}
          <div
            id="mode-single"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
          >
            <div className="lg:col-span-4 space-y-4">
              <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#141C2E] leading-tight">
                Single Model Testing
              </h3>
              <p className="text-sm sm:text-[15px] text-[#565C66] leading-relaxed">
                Test individual AI models with your own prompts and business
                knowledge. Review responses and understand how each model handles
                customer questions.
              </p>
              <ul className="pt-2 space-y-2 border-t border-zinc-200/80 text-[13px] text-zinc-600">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Switch between models in the same thread
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Verify answers against your knowledge sources
                </li>
              </ul>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <SingleModelPreview />
            </div>
          </div>

          {/* 02. Model Comparison */}
          <div
            id="mode-compare"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
          >
            <div className="lg:col-span-8 min-w-0 order-2 lg:order-1">
              <ModelComparisonPreview />
            </div>

            <div className="lg:col-span-4 space-y-4 order-1 lg:order-2">
              <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#141C2E] leading-tight">
                Model Comparison
              </h3>
              <p className="text-sm sm:text-[15px] text-[#565C66] leading-relaxed">
                Run the same prompt across multiple AI models and compare their
                responses side by side. Evaluate differences in answer quality,
                relevance, and performance.
              </p>
              <ul className="pt-2 space-y-2 border-t border-zinc-200/80 text-[13px] text-zinc-600">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Send one shared prompt to multiple models
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Compare tone, structure, and policy clarity
                </li>
              </ul>
            </div>
          </div>

          {/* 03. Prompt Testing */}
          <div
            id="mode-prompt"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-24"
          >
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-wider">
                <span className="w-6 h-6 bg-[#141C2E] text-white inline-flex items-center justify-center text-[11px]">
                  03
                </span>
                Before You Deploy
              </div>
              <h3 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#141C2E] leading-tight">
                Prompt Testing
              </h3>
              <p className="text-sm sm:text-[15px] text-[#565C66] leading-relaxed">
                Write, edit, and experiment with system prompts and instructions.
                See how changes affect AI responses and refine them before using
                them in your agent.
              </p>
              <ul className="pt-2 space-y-2 border-t border-zinc-200/80 text-[13px] text-zinc-600">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Edit system instructions and test tone shifts
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#141C2E] shrink-0" />
                  Adjust temperature from 0.00 to 1.00
                </li>
              </ul>
            </div>

            <div className="lg:col-span-8 min-w-0">
              <PromptTestingPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
