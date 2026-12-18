"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  ArrowUp,
  Check,
  Copy,
  FileText,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  User,
} from "lucide-react";

type SingleModelId = "gpt-4o" | "claude-3.7" | "gemini-2.5";
type SinglePromptId = "returns" | "shipping";
type CompareModelId = "claude-3.7" | "gemini-2.5" | "deepseek";
type PromptPresetId = "concise" | "warm" | "strict";

interface ModelMeta {
  id: string;
  name: string;
  provider: string;
  logo: string;
}

const MODELS: Record<string, ModelMeta> = {
  "gpt-4o": {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    logo: "/images/providers/openai.svg",
  },
  "claude-3.7": {
    id: "claude-3.7",
    name: "Claude 3.7",
    provider: "Anthropic",
    logo: "/images/providers/anthropic.svg",
  },
  "gemini-2.5": {
    id: "gemini-2.5",
    name: "Gemini 2.5",
    provider: "Google",
    logo: "/images/providers/gemini.svg",
  },
  deepseek: {
    id: "deepseek",
    name: "DeepSeek",
    provider: "DeepSeek",
    logo: "/images/providers/deepseek.svg",
  },
};

const SINGLE_PROMPTS: {
  id: SinglePromptId;
  label: string;
  question: string;
  source: string;
  section: string;
  replies: Record<SingleModelId, string>;
}[] = [
  {
    id: "returns",
    label: "Damaged item return",
    question: "What is your return window for damaged items?",
    source: "return-policy.pdf",
    section: "§ 2.4 Damaged goods",
    replies: {
      "gpt-4o":
        "Damaged items can be reported within 30 days of delivery for a free replacement or full refund. Share your order number and a quick photo of the damage, and our team will issue a prepaid return label.",
      "claude-3.7":
        "I'm sorry to hear an item arrived damaged. You have 30 days from delivery to request either a replacement or a full refund at no extra cost. Just reply with your order number and a photo of the item so we can take care of it right away.",
      "gemini-2.5":
        "Based on our return policy:\n• Window: 30 days from delivery.\n• Options: Full refund or free replacement.\n• Next step: Send your order number and a photo of the damage to receive a prepaid return label.",
    },
  },
  {
    id: "shipping",
    label: "Address change",
    question: "Can I change my shipping address after placing an order?",
    source: "shipping-faq.md",
    section: "§ 1.2 Order edits",
    replies: {
      "gpt-4o":
        "Yes, if your order hasn't been handed to the carrier yet. Most orders leave our warehouse within 4 business hours. Send your order number and the updated address, and we'll update it if it's still in processing.",
      "claude-3.7":
        "We can usually update a shipping address as long as the order hasn't shipped. Since fulfillment begins within about 4 business hours, share your order number and the new address here and we'll check its status for you.",
      "gemini-2.5":
        "Address changes are available while an order is still in processing (typically the first 4 business hours).\n• If not yet shipped: We can update it directly.\n• If already dispatched: The carrier can hold or redirect it after pickup.",
    },
  },
];

const COMPARE_QUESTION =
  "Write a polite reply to a customer asking to cancel an order that already shipped.";

const COMPARE_REPLIES: Record<
  "gpt-4o" | CompareModelId,
  { styleTag: string; text: string }
> = {
  "gpt-4o": {
    styleTag: "Balanced & clear",
    text: "Your order has already left our warehouse, so we aren't able to cancel it in transit. Once it arrives, you can return it within 30 days using our prepaid return portal for a full refund. Reply if you'd like the tracking link or return steps.",
  },
  "claude-3.7": {
    styleTag: "Warm & empathetic",
    text: "I completely understand wanting to make a quick change, and I'm sorry this order is already on its way to you. Because it has shipped, we can't cancel it right now—but as soon as it arrives, we'll be happy to help you start a free 30-day return for a full refund. Would you like me to send over your tracking details?",
  },
  "gemini-2.5": {
    styleTag: "Structured & direct",
    text: "Because your order has already shipped, it can no longer be canceled. Here are your options:\n1. Refuse delivery if you're available when the carrier arrives.\n2. Accept delivery and submit a free return within 30 days for a full refund.\nLet me know which works best and I'll share the next step.",
  },
  deepseek: {
    styleTag: "Concise & factual",
    text: "We can't cancel orders once they have been handed to the carrier. After delivery, you have 30 days to request a return and receive a full refund at no cost. Share your order number if you need your tracking number or return link.",
  },
};

const PROMPT_PRESETS: {
  id: PromptPresetId;
  label: string;
  temperature: number;
  systemPrompt: string;
  response: string;
  responseExpressive: string;
}[] = [
  {
    id: "concise",
    label: "Concise & Direct",
    temperature: 0.2,
    systemPrompt:
      "You are a customer support assistant. Answer in 2–3 short sentences using only verified store policies. Avoid filler phrasing and ask for the order number only when needed.",
    response:
      "If your promo code didn't apply, share your order number and the code you used. If the order qualifies, we can apply the discount adjustment directly to your payment method.",
    responseExpressive:
      "Share your order number and promo code and we'll check eligibility right away—if it qualifies, we'll apply the discount back to your original payment method.",
  },
  {
    id: "warm",
    label: "Warm & Supportive",
    temperature: 0.65,
    systemPrompt:
      "You are a friendly support specialist. Acknowledge the customer's frustration, explain next steps clearly, and invite them to reply with any follow-up questions.",
    response:
      "I'm glad you reached out—missing a promo code is always frustrating. Send over your order number and the code you tried to use, and we'll check whether we can apply the discount for you.",
    responseExpressive:
      "Thanks for flagging this! We definitely want to make sure you get every savings you're eligible for. Reply with your order number and the promo code, and I'll be happy to look into applying it to your order.",
  },
  {
    id: "strict",
    label: "Policy-Strict",
    temperature: 0.1,
    systemPrompt:
      "Strictly follow store policy: do not promise a refund or retroactive discount before verification. State eligibility conditions clearly and escalate exceptions to a human agent.",
    response:
      "Promo codes are subject to order eligibility and expiration dates. Please provide your order number and code so our team can verify whether a retroactive adjustment is permitted under policy. Exceptions are reviewed by a support specialist.",
    responseExpressive:
      "Promo codes require verification against expiration and eligibility rules before any adjustment can be confirmed. Share your order number and code so a support specialist can review your order.",
  },
];

function BezelFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="builder-preview-scope rounded-[22px] p-1.5 sm:p-2 bg-zinc-100/90 border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_24px_48px_-28px_rgba(20,28,46,0.22)] transition-all duration-300 hover:border-zinc-300/90">
      <div className="rounded-[16px] bg-white border border-zinc-200/80 overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {children}
      </div>
    </div>
  );
}

function WindowChrome({
  label,
  rightSlot,
}: {
  label: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-zinc-100 bg-zinc-50/70">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 border border-zinc-300/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 border border-zinc-300/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-zinc-200 border border-zinc-300/60" />
        </div>
        <span className="h-3 w-px bg-zinc-200 shrink-0" aria-hidden="true" />
        <span className="text-[11.5px] font-medium text-zinc-600 truncate">
          {label}
        </span>
      </div>
      {rightSlot}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-zinc-500 hover:text-[#141C2E] hover:bg-zinc-100 transition-colors cursor-pointer"
      aria-label="Copy sample response"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-[#141C2E]" />
          <span className="text-[#141C2E]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}

function ModelBadge({ model }: { model: ModelMeta }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="w-5 h-5 rounded-md border border-zinc-200/80 bg-white flex items-center justify-center shrink-0">
        <img
          src={model.logo}
          alt={`${model.provider} logo`}
          className="w-3.5 h-3.5 object-contain"
        />
      </div>
      <span className="text-[12.5px] font-semibold text-[#141C2E] truncate">
        {model.name}
      </span>
    </div>
  );
}

function SingleModelPreview() {
  const [selectedModel, setSelectedModel] = useState<SingleModelId>("gpt-4o");
  const [selectedPrompt, setSelectedPrompt] =
    useState<SinglePromptId>("returns");
  const [regenKey, setRegenKey] = useState(0);

  const activePrompt =
    SINGLE_PROMPTS.find((p) => p.id === selectedPrompt) || SINGLE_PROMPTS[0];
  const activeReply = activePrompt.replies[selectedModel];
  const activeModel = MODELS[selectedModel];

  return (
    <BezelFrame>
      <WindowChrome
        label="AI Playground · Single Model"
        rightSlot={
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-zinc-200/80 text-[10.5px] font-medium text-zinc-600 shrink-0 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#141C2E]" />
            Live preview
          </span>
        }
      />

      {/* Segmented Model Toolbar */}
      <div className="px-4 sm:px-5 py-3 border-b border-zinc-100 bg-white flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Select AI model"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100/90 border border-zinc-200/70"
        >
          {(["gpt-4o", "claude-3.7", "gemini-2.5"] as SingleModelId[]).map(
            (id) => {
              const m = MODELS[id];
              const isActive = selectedModel === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedModel(id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11.5px] font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-[#141C2E] shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-zinc-200/80"
                      : "text-zinc-500 hover:text-[#141C2E]"
                  }`}
                >
                  <img
                    src={m.logo}
                    alt={`${m.provider} logo`}
                    className={`w-3.5 h-3.5 object-contain shrink-0 transition-opacity ${
                      isActive ? "opacity-100" : "opacity-70"
                    }`}
                  />
                  <span>{m.name}</span>
                </button>
              );
            }
          )}
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200/70 text-[11px] text-zinc-600">
          <FileText className="w-3 h-3 text-zinc-400" />
          <span className="font-mono text-[10.5px]">{activePrompt.source}</span>
        </div>
      </div>

      {/* Conversation Canvas */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#FCFCFD] to-white space-y-5">
        {/* User Prompt Bubble */}
        <div className="flex items-start justify-end gap-2.5">
          <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#141C2E] text-white px-4 py-2.5 text-[13px] leading-relaxed shadow-[0_2px_10px_-4px_rgba(20,28,46,0.35)]">
            {activePrompt.question}
          </div>
          <div
            className="w-7 h-7 rounded-full bg-zinc-100 border border-zinc-200/90 flex items-center justify-center text-zinc-500 shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <User className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Assistant Response */}
        <div
          key={`${selectedModel}-${selectedPrompt}-${regenKey}`}
          style={{ animation: "fadeUp 0.28s ease-out" }}
          className="flex items-start gap-3"
        >
          <div
            className="w-7 h-7 rounded-lg bg-[#141C2E] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs"
            aria-hidden="true"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <div className="flex-1 min-w-0 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[12.5px] font-semibold text-[#141C2E]">
                  {activeModel.name}
                </span>
                <span className="text-[11px] text-zinc-400">
                  · {activeModel.provider}
                </span>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10.5px] text-zinc-400 font-medium">
                Grounded answer
              </span>
            </div>

            <p className="text-[13.5px] text-zinc-700 leading-[1.65] whitespace-pre-line">
              {activeReply}
            </p>

            {/* Citation & Actions Row */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10.5px] font-medium text-zinc-400 mr-0.5">
                  Source
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600 bg-zinc-50 border border-zinc-200/80 px-2.5 py-0.5 rounded-md font-mono">
                  <FileText className="w-3 h-3 text-zinc-400" />
                  {activePrompt.source}
                  <span className="text-zinc-300">·</span>
                  <span className="font-sans text-[10.5px] text-zinc-500">
                    {activePrompt.section}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-0.5">
                <CopyButton text={activeReply} />
                <button
                  type="button"
                  onClick={() => setRegenKey((k) => k + 1)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-zinc-500 hover:text-[#141C2E] hover:bg-zinc-100 transition-colors cursor-pointer"
                  aria-label="Regenerate preview response"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Regenerate</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prompt Chips + Composer Shell */}
        <div className="pt-3 space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 mr-1">
              Sample prompts:
            </span>
            {SINGLE_PROMPTS.map((p) => {
              const active = selectedPrompt === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPrompt(p.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all cursor-pointer ${
                    active
                      ? "bg-[#141C2E] text-white border-[#141C2E] shadow-2xs"
                      : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-[#141C2E]"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="text-[12.5px] text-zinc-400 truncate">
              Ask a customer question to test {activeModel.name}...
            </span>
            <span
              className="w-7 h-7 rounded-lg bg-[#141C2E] text-white flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>
    </BezelFrame>
  );
}

function ModelComparisonPreview() {
  const [rightModelId, setRightModelId] =
    useState<CompareModelId>("claude-3.7");

  const leftReply = COMPARE_REPLIES["gpt-4o"];
  const rightReply = COMPARE_REPLIES[rightModelId];
  const rightModel = MODELS[rightModelId];

  return (
    <BezelFrame>
      <WindowChrome
        label="AI Playground · Side-by-Side Comparison"
        rightSlot={
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-600 shrink-0">
            <ArrowLeftRight className="w-3 h-3" />
            <span>Compare Mode</span>
          </div>
        }
      />

      {/* Shared Prompt Bar */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-zinc-100 bg-white flex items-start gap-3">
        <div className="w-7 h-7 rounded-lg bg-[#141C2E] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
          <User className="w-3.5 h-3.5" />
        </div>
        <div className="min-w-0">
          <div className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-400">
            Shared prompt sent to both models
          </div>
          <p className="text-[13px] font-medium text-[#141C2E] leading-snug mt-0.5">
            {COMPARE_QUESTION}
          </p>
        </div>
      </div>

      {/* Model B Switcher */}
      <div className="px-4 sm:px-5 py-2.5 border-b border-zinc-100 bg-zinc-50/70 flex flex-wrap items-center justify-between gap-2.5">
        <span className="text-[11.5px] text-zinc-500">
          Comparing <strong className="text-[#141C2E]">GPT-4o</strong> against:
        </span>
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/50 border border-zinc-200/70">
          {(["claude-3.7", "gemini-2.5", "deepseek"] as CompareModelId[]).map(
            (id) => {
              const m = MODELS[id];
              const active = rightModelId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRightModelId(id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-white text-[#141C2E] shadow-2xs ring-1 ring-zinc-200/80"
                      : "text-zinc-500 hover:text-[#141C2E]"
                  }`}
                >
                  <img
                    src={m.logo}
                    alt={`${m.provider} logo`}
                    className="w-3 h-3 object-contain shrink-0"
                  />
                  <span>{m.name}</span>
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Side-by-Side Response Panels */}
      <div className="p-4 sm:p-5 bg-[#FCFCFD] grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Left Panel: GPT-4o */}
        <div className="rounded-xl border border-zinc-200/90 bg-white p-4 flex flex-col justify-between gap-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-100">
              <ModelBadge model={MODELS["gpt-4o"]} />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded-full">
                Model A
              </span>
            </div>
            <p className="text-[12.5px] text-zinc-700 leading-[1.65] whitespace-pre-line">
              {leftReply.text}
            </p>
          </div>

          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
            <span className="text-[11px] text-zinc-500">
              {leftReply.styleTag}
            </span>
            <CopyButton text={leftReply.text} />
          </div>
        </div>

        {/* Right Panel: Selectable Model B */}
        <div
          key={rightModelId}
          style={{ animation: "fadeUp 0.28s ease-out" }}
          className="rounded-xl border border-zinc-900/15 bg-white p-4 flex flex-col justify-between gap-3.5 shadow-[0_2px_10px_-4px_rgba(20,28,46,0.12)] ring-1 ring-inset ring-zinc-900/5"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-zinc-100">
              <ModelBadge model={rightModel} />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-white bg-[#141C2E] px-2 py-0.5 rounded-full">
                Model B
              </span>
            </div>
            <p className="text-[12.5px] text-zinc-700 leading-[1.65] whitespace-pre-line">
              {rightReply.text}
            </p>
          </div>

          <div className="pt-2.5 border-t border-zinc-100 flex items-center justify-between gap-2">
            <span className="text-[11px] text-zinc-500">
              {rightReply.styleTag}
            </span>
            <CopyButton text={rightReply.text} />
          </div>
        </div>
      </div>
    </BezelFrame>
  );
}

function PromptTestingPreview() {
  const [presetId, setPresetId] = useState<PromptPresetId>("concise");
  const [customPrompts, setCustomPrompts] = useState<
    Record<PromptPresetId, string>
  >({
    concise: PROMPT_PRESETS[0].systemPrompt,
    warm: PROMPT_PRESETS[1].systemPrompt,
    strict: PROMPT_PRESETS[2].systemPrompt,
  });
  const [temperature, setTemperature] = useState<number>(
    PROMPT_PRESETS[0].temperature
  );

  const activePreset =
    PROMPT_PRESETS.find((p) => p.id === presetId) || PROMPT_PRESETS[0];

  const handleSelectPreset = (preset: (typeof PROMPT_PRESETS)[number]) => {
    setPresetId(preset.id);
    setTemperature(preset.temperature);
  };

  const previewResponse =
    temperature >= 0.55
      ? activePreset.responseExpressive
      : activePreset.response;

  const pct = Math.min(Math.max(temperature * 100, 0), 100);

  return (
    <BezelFrame>
      <WindowChrome
        label="AI Playground · System Prompt & Controls"
        rightSlot={
          <div className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600 shrink-0">
            <SlidersHorizontal className="w-3 h-3" />
            <span className="font-mono">temp {temperature.toFixed(2)}</span>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left: System Prompt Editor */}
        <div className="md:col-span-6 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-zinc-100 bg-white space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="playground-system-prompt"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500"
              >
                <Sparkles className="w-3 h-3 text-[#141C2E]" />
                System Prompt
              </label>
              <span className="text-[10.5px] text-zinc-400">Editable</span>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-zinc-100/90 border border-zinc-200/70">
              {PROMPT_PRESETS.map((preset) => {
                const active = preset.id === presetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-white text-[#141C2E] shadow-2xs ring-1 ring-zinc-200/80"
                        : "text-zinc-500 hover:text-[#141C2E]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <textarea
            id="playground-system-prompt"
            rows={4}
            value={customPrompts[presetId]}
            onChange={(e) =>
              setCustomPrompts((prev) => ({
                ...prev,
                [presetId]: e.target.value,
              }))
            }
            className="w-full rounded-xl border border-zinc-200/90 bg-zinc-50/70 px-3.5 py-2.5 text-[12px] leading-relaxed text-zinc-700 font-mono focus:outline-none focus:border-[#141C2E] focus:bg-white transition-colors resize-none"
          />

          {/* Temperature Slider matching Yedii Playground */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-medium text-[#141C2E]">Temperature</span>
              <span className="font-mono text-[11px] text-zinc-700 bg-zinc-100 px-2 py-0.5 rounded-md border border-zinc-200/70">
                {temperature.toFixed(2)}
              </span>
            </div>
            <div className="relative h-5 flex items-center">
              <div className="absolute left-0 right-0 h-[3px] bg-zinc-200 rounded-full" />
              <div
                className="absolute left-0 h-[3px] bg-[#141C2E] rounded-full pointer-events-none transition-all duration-75"
                style={{ width: `${pct}%` }}
              />
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                aria-label="Temperature control"
                className="relative w-full h-5 appearance-none bg-transparent cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#141C2E] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-sm"
              />
            </div>
            <div className="flex items-center justify-between text-[10.5px] text-zinc-400">
              <span>More deterministic</span>
              <span>More expressive</span>
            </div>
          </div>
        </div>

        {/* Right: Output Preview */}
        <div className="md:col-span-6 p-4 sm:p-5 bg-[#FCFCFD] flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Response Preview
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-zinc-600 bg-white border border-zinc-200/80 px-2.5 py-0.5 rounded-full shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#141C2E]" />
                {activePreset.label}
              </span>
            </div>

            <div className="flex justify-end">
              <div className="max-w-[92%] rounded-2xl rounded-tr-sm bg-[#141C2E] text-white px-3.5 py-2 text-[12px] leading-relaxed shadow-2xs">
                My promo code didn&apos;t apply to my order. Can you help?
              </div>
            </div>

            <div
              key={`${presetId}-${temperature >= 0.55 ? "exp" : "det"}`}
              style={{ animation: "fadeUp 0.25s ease-out" }}
              className="rounded-xl border border-zinc-200/90 bg-white p-4 space-y-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-center justify-between">
                <ModelBadge model={MODELS["gpt-4o"]} />
                <CopyButton text={previewResponse} />
              </div>
              <p className="text-[12.5px] text-zinc-700 leading-[1.6]">
                {previewResponse}
              </p>
            </div>
          </div>

          <div className="pt-2.5 border-t border-zinc-200/70 flex items-center justify-between gap-2 text-[11px] text-zinc-500">
            <span>Review tone &amp; policy fit before deploying</span>
            <span className="font-mono text-zinc-400">Pre-deploy</span>
          </div>
        </div>
      </div>
    </BezelFrame>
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
          <div className="builder-preview-scope mt-7 inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-xl border border-zinc-200 bg-zinc-100/80 shadow-2xs">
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
              <div className="builder-preview-scope inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-wider">
                <span className="w-6 h-6 rounded-md bg-[#141C2E] text-white inline-flex items-center justify-center text-[11px]">
                  01
                </span>
                Focused Evaluation
              </div>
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
              <div className="builder-preview-scope inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-wider">
                <span className="w-6 h-6 rounded-md bg-[#141C2E] text-white inline-flex items-center justify-center text-[11px]">
                  02
                </span>
                Side-by-Side View
              </div>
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
              <div className="builder-preview-scope inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-wider">
                <span className="w-6 h-6 rounded-md bg-[#141C2E] text-white inline-flex items-center justify-center text-[11px]">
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
