"use client";

import React, { useState, useCallback } from "react";
import { MODEL_CATALOG } from "@/components/plans/modelCatalog";

export interface RunTraceStep {
  id: string;
  label: string;
  status: "running" | "done" | "error" | "failed";
  detail?: string;
  started_at?: number;
  duration_ms?: number;
  sources?: Array<{ name: string; title?: string; url?: string; snippet?: string }>;
  meta?: string;
  error?: string;
}

export function getCdnUrl(url?: string | null): string {
  return url || "";
}

export function cleanSnippet(text: string): string {
  return (text || "").replace(/[#*_`>\[\]]/g, "").replace(/\s+/g, " ").trim();
}

export function preprocessMarkdown(text: string): string {
  return text || "";
}

const PROVIDER_LOGOS: Record<string, string> = {
  openai: "/images/providers/openai.svg",
  anthropic: "/images/providers/anthropic.svg",
  "google-gemini": "/images/providers/gemini.svg",
  google: "/images/providers/gemini.svg",
  deepseek: "/images/providers/deepseek.svg",
  meta: "/images/providers/meta.svg",
  mistral: "/images/providers/mistral.svg",
  grok: "/images/providers/grok.svg",
  cohere: "/images/providers/cohere.svg",
};

const SHOWCASE_PROVIDERS = [
  { id: "openai", name: "OpenAI", logoUrl: PROVIDER_LOGOS.openai, modelCount: 2 },
  { id: "anthropic", name: "Anthropic", logoUrl: PROVIDER_LOGOS.anthropic, modelCount: 1 },
  { id: "google-gemini", name: "Google", logoUrl: PROVIDER_LOGOS.google, modelCount: 1 },
  { id: "deepseek", name: "DeepSeek", logoUrl: PROVIDER_LOGOS.deepseek, modelCount: 1 },
  { id: "meta", name: "Meta", logoUrl: PROVIDER_LOGOS.meta, modelCount: 1 },
  { id: "mistral", name: "Mistral", logoUrl: PROVIDER_LOGOS.mistral, modelCount: 1 },
  { id: "grok", name: "Grok", logoUrl: PROVIDER_LOGOS.grok, modelCount: 1 },
  { id: "cohere", name: "Cohere", logoUrl: PROVIDER_LOGOS.cohere, modelCount: 1 },
];

const SHOWCASE_MODELS = [
  ...MODEL_CATALOG.map((m) => ({
    id: m.id,
    name: m.name,
    displayName: m.name,
    provider: m.provider,
    logoUrl: PROVIDER_LOGOS[m.provider] || PROVIDER_LOGOS.openai,
    description: m.useCase,
    recommended: m.id === "openai-gpt-4o" || m.id === "google-gemini-2-5-pro",
    isAvailable: true,
    requiresUpgrade: false,
  })),
  {
    id: "anthropic-claude-3-7-sonnet",
    name: "Claude 3.7 Sonnet",
    displayName: "Claude 3.7 Sonnet",
    provider: "anthropic",
    logoUrl: PROVIDER_LOGOS.anthropic,
    description: "Structured, empathetic, policy-accurate support responses",
    recommended: true,
    isAvailable: true,
    requiresUpgrade: false,
  },
  {
    id: "meta-llama-3-3-70b",
    name: "Llama 3.3 70B",
    displayName: "Llama 3.3 70B",
    provider: "meta",
    logoUrl: PROVIDER_LOGOS.meta,
    description: "Fast open-weight reasoning for high-volume workflows",
    recommended: false,
    isAvailable: true,
    requiresUpgrade: false,
  },
  {
    id: "mistral-large",
    name: "Mistral Large",
    displayName: "Mistral Large",
    provider: "mistral",
    logoUrl: PROVIDER_LOGOS.mistral,
    description: "Concise multilingual responses for global teams",
    recommended: false,
    isAvailable: true,
    requiresUpgrade: false,
  },
];

export function useLLMProviders() {
  return { data: SHOWCASE_PROVIDERS, isLoading: false };
}

export function useChatLLMModels() {
  return { data: SHOWCASE_MODELS, isLoading: false };
}

export function useToast() {
  return {
    showToast: (_msg: string, _type?: "success" | "error" | "info") => {},
  };
}

export function useVoiceInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
  onShowToast?: (msg: string, type?: "success" | "error" | "info") => void;
}) {
  const [isListening, setIsListening] = useState(false);

  const toggle = useCallback(() => {
    setIsListening((prev) => !prev);
  }, []);

  const stop = useCallback(() => {
    setIsListening(false);
  }, []);

  const onManualInputChange = useCallback(
    (val: string) => {
      onChange(val);
    },
    [onChange]
  );

  return {
    isListening,
    isRequesting: false,
    isRecording: isListening,
    isSupported: false,
    voiceError: null as string | null,
    toggle,
    stop,
    toggleRecording: toggle,
    onManualInputChange,
    interimTranscript: "",
    value,
  };
}

export const playgroundService = {
  updateFeedback: async (_messageId: string, _feedback: string) => {
    return { ok: true };
  },
};

export function DeploySystemPromptSection({
  agentName,
  systemPrompt,
}: {
  agentId?: string;
  agentName?: string;
  systemPrompt?: string;
  isLoading?: boolean;
  hideFooterLinks?: boolean;
}) {
  const [prompt, setPrompt] = useState(
    systemPrompt ||
      `You are ${agentName || "Yedii AI"}, an enterprise AI customer support specialist.\nAnswer strictly from verified knowledge base sources, keep replies concise, and escalate sensitive billing or security requests cleanly.`
  );

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-[15px] font-semibold text-[#17181C]">System Prompt</h3>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Configure persona, tone, and grounding guardrails for {agentName || "your AI agent"}.
        </p>
      </div>
      <textarea
        rows={6}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full rounded-lg border border-[#E4E5E8] bg-[#F9FAFB] p-3 text-xs text-[#17181C] leading-relaxed focus:outline-none focus:border-[#141C2E]"
      />
    </div>
  );
}
