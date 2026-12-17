"use client";

import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import {
  ChevronRight,
  ChevronDown,
  ArrowUp,
  ArrowDown,
  Mic,
  ArrowLeftRight,
  SlidersHorizontal,
  Check,
  Search,
  Copy,
  ThumbsUp,
  ThumbsDown,
  User,
  FileText,
  Loader2,
  Sparkles,
  ArrowLeft,
  RotateCcw,
  History,
  Plus,
  Wand2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaygroundCompareCard, ModelOption } from "./PlaygroundCompareCard";
import { PlaygroundModelDropdown, renderModelLogo } from "./PlaygroundModelDropdown";
import { PlaygroundThinkingSteps } from "./PlaygroundThinkingSteps";
import { PlaygroundStreamingMarkdown } from "./PlaygroundStreamingMarkdown";
import { PlaygroundSettings } from "./PlaygroundSettings";
import {
  useChatLLMModels,
  useLLMProviders,
  useVoiceInput,
  useToast,
  playgroundService,
  DeploySystemPromptSection,
  type RunTraceStep,
} from "./playground-shims";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export interface MessageItem {
  id: string;
  sender: "user" | "bot";
  content: string;
  feedback?: "like" | "dislike" | "neutral" | string;
  isStreaming?: boolean;
  statusText?: string;
  startTime?: number;
  latency?: string;
  model1Content?: string;
  model2Content?: string;
  model1Latency?: string;
  model2Latency?: string;
  sources?: string[];
  steps?: RunTraceStep[];
  runSummary?: string;
  runDone?: boolean;
  runCredits?: number;
  suggestions?: string[];
  isCompare?: boolean;
}

interface PlaygroundAgentChatProps {
  agentId?: string;
  agentName: string;
  systemPrompt?: string;
  isLoadingSystemPrompt?: boolean;
  messages: MessageItem[];
  isTyping: boolean;
  onSendMessage: (
    message: string,
    isCompare?: boolean,
    m1?: string,
    m2?: string,
    temperature?: number,
  ) => void;
  selectedModel: string;
  onSelectModel: (model: string) => void;
  suggestedQuestions?: string[];
  initialCompareMode?: boolean;
  /** True while /playground/init is fetching — shows skeleton pills */
  isLoadingQuestions?: boolean;
  /** True while /playground/history/:sessionId is fetching */
  isLoadingHistory?: boolean;
  sessionId?: string | null;
  onToggleHistory?: () => void;
  isHistoryOpen?: boolean;
  onNewConversation?: () => void;
  onStop?: () => void;
}


function BotSparkleAvatar({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-[30px] h-[30px] rounded-[8px] bg-[#101828] flex items-center justify-center text-white shrink-0 shadow-sm",
        className
      )}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Large Sparkle (top-left) */}
        <path
          d="M10 3C10 6.58985 7.08985 9.5 3.5 9.5C7.08985 9.5 10 12.4101 10 16C10 12.4101 12.9101 9.5 16.5 9.5C12.9101 9.5 10 6.58985 10 3Z"
          fill="white"
        />
        {/* Small Sparkle (bottom-right) */}
        <path
          d="M17 12.3C17 14.6196 15.1196 16.5 12.8 16.5C15.1196 16.5 17 18.3804 17 20.7C17 18.3804 18.8804 16.5 21.2 16.5C18.8804 16.5 17 14.6196 17 12.3Z"
          fill="white"
        />
      </svg>
    </div>
  );
}



export function PlaygroundAgentChat({
  agentId,
  agentName,
  systemPrompt = "",
  isLoadingSystemPrompt = false,
  messages,
  isTyping,
  onSendMessage,
  selectedModel = "",
  onSelectModel,
  suggestedQuestions = [],
  initialCompareMode = false,
  isLoadingQuestions = false,
  isLoadingHistory = false,
  sessionId,
  onToggleHistory,
  isHistoryOpen = false,
  onNewConversation,
  onStop,
}: PlaygroundAgentChatProps) {
  const { data: apiProviders = [] } = useLLMProviders();
  const { data: apiModels = [], isLoading: isLoadingModels } = useChatLLMModels();

  const availableModels: ModelOption[] = useMemo(() => {
    if (!apiModels || apiModels.length === 0) {
      return [];
    }

    const normalizeProviderName = (rawProvider?: any): string => {
      if (!rawProvider) return "Other";
      if (typeof rawProvider === "object" && rawProvider?.name) return rawProvider.name;
      const str = String(rawProvider);
      const match = apiProviders.find(
        (p) =>
          p.id === str ||
          (p as any)._id === str ||
          p.name.toLowerCase() === str.toLowerCase()
      );
      if (match) return match.name;

      const pLower = str.toLowerCase();
      if (pLower.includes("deepseek")) return "DeepSeek";
      if (pLower.includes("openai") || pLower.includes("gpt")) return "OpenAI";
      if (pLower.includes("anthropic") || pLower.includes("claude")) return "Anthropic";
      if (pLower.includes("google") || pLower.includes("gemini")) return "Google";
      if (pLower.includes("cohere")) return "Cohere";
      if (pLower.includes("mistral")) return "Mistral";
      if (pLower.includes("meta") || pLower.includes("llama")) return "Meta";
      return str.charAt(0).toUpperCase() + str.slice(1);
    };

    const formatDisplayName = (name: string, rawDisplay?: string): string => {
      if (rawDisplay && rawDisplay.trim() && rawDisplay.toLowerCase() !== name.toLowerCase()) {
        return rawDisplay.trim();
      }
      return name
        .split(/[-_ ]+/)
        .map((part) => {
          const l = part.toLowerCase();
          if (l === "gpt") return "GPT";
          if (l === "llm") return "LLM";
          if (l === "ai") return "AI";
          if (l === "v3" || l === "v2" || l === "r1") return part.toUpperCase();
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        })
        .join(" ");
    };

    const result: ModelOption[] = [];
    const seenIds = new Set<string>();

    for (const m of apiModels) {
      const id = m.id || (m as any)._id || m.name;
      if (!id || seenIds.has(id)) continue;
      seenIds.add(id);

      const rawName = m.name || id;
      const displayName = formatDisplayName(rawName);
      const resolvedProvider = normalizeProviderName(m.provider);

      result.push({
        id,
        name: rawName,
        displayName,
        provider: resolvedProvider,
        logoUrl: m.logoUrl || (m as any).providerLogoUrl || (m as any).logo_url,
        description: m.description,
        isRecommended: Boolean(m.recommended),
        isAvailable: m.isAvailable,
        requiresUpgrade: m.requiresUpgrade,
      });
    }

    // Sort providers so OpenAI comes first, then Anthropic, then DeepSeek, then Google, then others
    const PROVIDER_ORDER = ["openai", "anthropic", "deepseek", "google"];
    result.sort((a, b) => {
      const pA = a.provider.toLowerCase();
      const pB = b.provider.toLowerCase();
      const idxA = PROVIDER_ORDER.indexOf(pA);
      const idxB = PROVIDER_ORDER.indexOf(pB);
      if (idxA !== -1 && idxB !== -1) {
        if (idxA !== idxB) return idxA - idxB;
      } else if (idxA !== -1) {
        return -1;
      } else if (idxB !== -1) {
        return 1;
      }
      return a.displayName.localeCompare(b.displayName);
    });

    return result;
  }, [apiModels, apiProviders]);

  const [isCompareMode, setIsCompareMode] = useState(initialCompareMode);
  const [temperature, setTemperature] = useState(0.2);
  const [model1, setModel1] = useState("");
  const [model2, setModel2] = useState("");

  // Sync selectedModel with availableModels from backend if not yet set or not found
  useEffect(() => {
    if (availableModels.length > 0) {
      const match = availableModels.find(
        (m) =>
          m.id === selectedModel ||
          m.name.toLowerCase() === (selectedModel || "").toLowerCase() ||
          m.displayName.toLowerCase() === (selectedModel || "").toLowerCase()
      );
      if (!match) {
        const rec = availableModels.find((m) => m.isRecommended) || availableModels[0];
        if (rec) {
          onSelectModel(rec.id);
        }
      }
    }
  }, [availableModels, selectedModel, onSelectModel]);

  // Keep model1 and model2 in sync with available backend models when loaded
  useEffect(() => {
    if (availableModels.length > 0) {
      const hasM1 = availableModels.some(
        (m) =>
          m.id === model1 ||
          m.name.toLowerCase() === (model1 || "").toLowerCase() ||
          m.displayName.toLowerCase() === (model1 || "").toLowerCase()
      );
      if (!hasM1) {
        const first = availableModels[0];
        setModel1(first.id);
      }

      const hasM2 = availableModels.some(
        (m) =>
          m.id === model2 ||
          m.name.toLowerCase() === (model2 || "").toLowerCase() ||
          m.displayName.toLowerCase() === (model2 || "").toLowerCase()
      );
      if (!hasM2) {
        const altModel =
          availableModels.find((m) => m.provider !== availableModels[0]?.provider) ||
          availableModels[1] ||
          availableModels[0];
        setModel2(altModel.id);
      }
    }
  }, [availableModels, model1, model2]);

  const [inputText, setInputText] = useState("");
  const { showToast } = useToast();

  const {
    isListening,
    isRequesting,
    isSupported: isVoiceSupported,
    toggle: toggleVoiceInput,
    stop: stopVoiceInput,
    onManualInputChange,
  } = useVoiceInput({
    value: inputText,
    onChange: setInputText,
    onShowToast: (msg, type) => showToast(msg, type),
  });

  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [isPromptModalOpen, setIsPromptModalOpen] = useState(false);
  const [compareBottomOpen, setCompareBottomOpen] = useState<1 | 2 | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, "like" | "dislike" | "neutral">>({});

  // Sync existing feedback from messages (e.g. from history API)
  useEffect(() => {
    const incoming: Record<string, "like" | "dislike" | "neutral"> = {};
    messages.forEach((m) => {
      if (m.feedback === "like" || m.feedback === "dislike" || m.feedback === "neutral") {
        incoming[m.id] = m.feedback as "like" | "dislike" | "neutral";
      }
    });
    if (Object.keys(incoming).length > 0) {
      setFeedback((prev) => ({ ...incoming, ...prev }));
    }
  }, [messages]);

  // Cleanup voice input and draft states on unmount
  useEffect(() => {
    return () => {
      stopVoiceInput();
      setInputText("");
      setFeedback({});
    };
  }, [stopVoiceInput]);

  // Reset draft & feedback when conversation is reset
  useEffect(() => {
    if (messages.length === 0) {
      setInputText("");
      setFeedback({});
    }
  }, [messages.length]);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showScrollDown, setShowScrollDown] = useState(false);

  const updateScrollDown = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) {
      setShowScrollDown(false);
      return;
    }
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollDown(distanceFromBottom > 24);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(updateScrollDown);
    const el = scrollContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(raf);
    }
    const observer = new ResizeObserver(updateScrollDown);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [messages.length, isLoadingHistory, isCompareMode, updateScrollDown]);

  const handleScrollToBottom = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  };

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Click outside to close single model dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsModelDropdownOpen(false);
      }
    }
    if (isModelDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModelDropdownOpen]);

  // Handle textarea auto-resize
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    onManualInputChange(e.target.value);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 100)}px`;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!inputText.trim() || isTyping) return;
    if (isListening || isRequesting) {
      stopVoiceInput();
    }
    const msg = inputText.trim();
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    onSendMessage(
      msg,
      isCompareMode,
      isCompareMode ? model1Obj.id : selectedModelObj.id,
      isCompareMode ? model2Obj.id : undefined,
      temperature,
    );
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleRetry = (query: string) => {
    if (!query.trim() || isTyping) return;
    if (isListening || isRequesting) {
      stopVoiceInput();
    }
    onSendMessage(
      query.trim(),
      isCompareMode,
      isCompareMode ? model1Obj.id : selectedModelObj.id,
      isCompareMode ? model2Obj.id : undefined,
      temperature,
    );
  };

  const handleFeedback = async (messageId: string, type: "like" | "dislike") => {
    const current = feedback[messageId];
    const next: "like" | "dislike" | "neutral" = current === type ? "neutral" : type;

    // Optimistic UI update
    setFeedback((prev) => ({ ...prev, [messageId]: next }));

    // Send PATCH /api/v1/messages/:id using returned _id from history API
    if (/^[0-9a-fA-F]{24}$/.test(messageId)) {
      try {
        await playgroundService.updateFeedback(messageId, next);
      } catch (error: any) {
        // Revert on failure
        setFeedback((prev) => ({ ...prev, [messageId]: current || "neutral" }));
        showToast(error?.message || "Failed to update feedback", "error");
      }
    }
  };

  const selectedModelObj = useMemo(() => {
    return (
      availableModels.find(
        (m) =>
          m.id === selectedModel ||
          m.name.toLowerCase() === (selectedModel || "").toLowerCase() ||
          m.displayName.toLowerCase() === (selectedModel || "").toLowerCase()
      ) ||
      availableModels[0] || {
        id: selectedModel || "",
        name: selectedModel || "Select model",
        displayName: selectedModel || "Select model",
        provider: "OpenAI",
        logoUrl: undefined,
      }
    );
  }, [availableModels, selectedModel]);

  const model1Obj = useMemo(() => {
    return (
      availableModels.find(
        (m) =>
          m.id === model1 ||
          m.name.toLowerCase() === (model1 || "").toLowerCase() ||
          m.displayName.toLowerCase() === (model1 || "").toLowerCase()
      ) ||
      availableModels[0] || {
        id: model1 || "",
        name: model1 || "Model 1",
        displayName: model1 || "Model 1",
        provider: "OpenAI",
        logoUrl: undefined,
      }
    );
  }, [availableModels, model1]);

  const model2Obj = useMemo(() => {
    return (
      availableModels.find(
        (m) =>
          m.id === model2 ||
          m.name.toLowerCase() === (model2 || "").toLowerCase() ||
          m.displayName.toLowerCase() === (model2 || "").toLowerCase()
      ) ||
      availableModels.find((m) => m.provider !== model1Obj.provider) ||
      availableModels[1] ||
      availableModels[0] || {
        id: model2 || "",
        name: model2 || "Model 2",
        displayName: model2 || "Model 2",
        provider: "DeepSeek",
        logoUrl: undefined,
      }
    );
  }, [availableModels, model2, model1Obj.provider]);

  const questionsToRender = suggestedQuestions ?? [];

  const compareBotMessages = useMemo(
    () =>
      messages.filter(
        (m) =>
          m.sender === "bot" &&
          (m.isCompare === true ||
            (m.model1Content !== undefined && m.model1Content !== "") ||
            (m.model2Content !== undefined && m.model2Content !== ""))
      ),
    [messages]
  );
  const latestCompareMsg = compareBotMessages[compareBotMessages.length - 1];

  const compareUserMessages = useMemo(
    () => messages.filter((m) => m.sender === "user" && m.isCompare === true),
    [messages]
  );
  const latestUserQuestion = compareUserMessages[compareUserMessages.length - 1]?.content || "";

  const singleMessages = useMemo(
    () =>
      messages.filter(
        (m) =>
          m.isCompare !== true &&
          m.model1Content === undefined &&
          m.model2Content === undefined
      ),
    [messages]
  );

  return (
    <div
      style={{
        boxShadow:
          "0px 8px 24px 0px rgba(16, 24, 40, 0.04), 0px 1px 3px 0px rgba(16, 24, 40, 0.05)",
      }}
      className={cn(
        "w-full h-full rounded-[14px] bg-white flex flex-col justify-between overflow-hidden relative transition-all duration-200 min-h-0 shrink-0"
      )}
    >
      {/* Compare Mode with Active Answer View (media_1789977817943.png) */}
      {isCompareMode && latestCompareMsg ? (
        <div className="flex-1 p-4 sm:p-[24px] pb-3 sm:pb-4 flex flex-col justify-between min-h-0 overflow-hidden">
          {/* Top Question Container: width: 990.4px, height: 57.8px */}
          <div className="w-full max-w-[990.4px] min-h-[57.8px] pb-[14px] border-b-[0.8px] border-[#F1F2F4] flex items-center justify-between gap-[10px] shrink-0 mx-auto">
            <div className="flex items-center gap-[10px] min-w-0">
              {/* Icon 28x28 with border 0.8px */}
              <div className="w-[28px] h-[28px] rounded-[8px] border-[0.8px] border-[#E4E5E8] bg-white flex items-center justify-center shrink-0">
                <User className="h-4 w-4 text-[#6B7280] stroke-[1.8]" />
              </div>

              {/* Question Text & Subtitle */}
              <div className="flex flex-col min-w-0">
                <h2 className="text-[14.5px] font-normal text-[#17181C] leading-[23.2px] tracking-[0px] truncate">
                  {latestUserQuestion}
                </h2>
                <span className="text-[13px] font-normal text-[#9AA0A8] leading-none mt-0.5 tracking-[0px]">
                  Sent to {model1Obj.displayName || model1} · {model2Obj.displayName || model2}
                </span>
              </div>
            </div>
          </div>

          {/* Model Comparison Container */}
          <div className="w-full max-w-[990.4px] flex-1 min-h-0 pt-3.5 mx-auto overflow-y-auto scrollbar-hide">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 h-full min-h-0">
              {/* Model 1 Column */}
              <div className="w-full min-h-0 flex flex-col overflow-y-auto scrollbar-hide group">
                <div>
                  {/* Model 1 Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#F2F3F6] mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {renderModelLogo(model1Obj.logoUrl, model1Obj.displayName || model1, "w-[24px] h-[24px]")}
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold text-[#17181C] tracking-[-0.14px] leading-tight">
                          {model1Obj.displayName || model1}
                        </span>
                        <span className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-0.5">
                          {model1Obj.provider}
                        </span>
                      </div>
                    </div>
                    <span className="text-[12.5px] font-normal text-[#8A9099]">
                      {latestCompareMsg.model1Latency || "1.4s"}
                    </span>
                  </div>

                  {/* Model 1 Content */}
                  <div className="text-[14px] leading-[22px] text-[#17181C] markdown-content">
                    {/* Reasoning / Thinking Process Stepper */}
                    {latestCompareMsg.steps && latestCompareMsg.steps.length > 0 && (
                      <PlaygroundThinkingSteps
                        steps={latestCompareMsg.steps}
                        summary={latestCompareMsg.runSummary}
                        isRunDone={latestCompareMsg.runDone}
                        onStop={latestCompareMsg.isStreaming ? onStop : undefined}
                      />
                    )}

                    {/* Streaming Markdown Content */}
                    {(latestCompareMsg.model1Content || (!latestCompareMsg.isStreaming && latestCompareMsg.content)) && (
                      <PlaygroundStreamingMarkdown
                        content={latestCompareMsg.model1Content || latestCompareMsg.content || ""}
                        isStreaming={latestCompareMsg.isStreaming && !latestCompareMsg.model1Latency}
                        textSize="small"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Model 2 Column */}
              <div className="w-full min-h-0 flex flex-col overflow-y-auto scrollbar-hide group">
                <div>
                  {/* Model 2 Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-[#F2F3F6] mb-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {renderModelLogo(model2Obj.logoUrl, model2Obj.displayName || model2, "w-[24px] h-[24px]")}
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold text-[#17181C] tracking-[-0.14px] leading-tight">
                          {model2Obj.displayName || model2}
                        </span>
                        <span className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-0.5">
                          {model2Obj.provider}
                        </span>
                      </div>
                    </div>
                    <span className="text-[12.5px] font-normal text-[#8A9099]">
                      {latestCompareMsg.model2Latency || "1.5s"}
                    </span>
                  </div>

                  {/* Model 2 Content */}
                  <div className="text-[14px] leading-[22px] text-[#17181C] markdown-content">
                    {/* Reasoning / Thinking Process Stepper */}
                    {latestCompareMsg.steps && latestCompareMsg.steps.length > 0 && (
                      <PlaygroundThinkingSteps
                        steps={latestCompareMsg.steps}
                        summary={latestCompareMsg.runSummary}
                        isRunDone={latestCompareMsg.runDone}
                        onStop={latestCompareMsg.isStreaming ? onStop : undefined}
                      />
                    )}

                    {/* Streaming Markdown Content */}
                    {(latestCompareMsg.model2Content || (!latestCompareMsg.isStreaming && latestCompareMsg.content)) && (
                      <PlaygroundStreamingMarkdown
                        content={latestCompareMsg.model2Content || latestCompareMsg.content || ""}
                        isStreaming={latestCompareMsg.isStreaming && !latestCompareMsg.model2Latency}
                        textSize="small"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Standard Single Mode or Initial State */
        <div
          ref={scrollContainerRef}
          onScroll={updateScrollDown}
          className="flex-1 overflow-y-auto scrollbar-hide px-4 sm:px-6 py-3 sm:py-4 flex flex-col min-h-0"
        >
          {isLoadingHistory ? (
            <div className="space-y-5 py-2 flex-1 flex flex-col justify-start animate-pulse">
              {/* User message skeleton */}
              <div className="flex items-center justify-end gap-3 w-full">
                <div className="h-10 w-64 max-w-[75%] rounded-[14px] bg-[#E5E7EB]" />
                <div className="w-[32px] h-[32px] rounded-full bg-[#F2F3F6] shrink-0" />
              </div>
              {/* Bot response skeleton */}
              <div className="flex items-start gap-3 w-full">
                <div className="w-[30px] h-[30px] rounded-[8px] bg-[#E5E7EB] shrink-0 mt-0.5" />
                <div className="w-full max-w-[680px] space-y-2 py-1">
                  <div className="h-4 w-full rounded bg-[#F2F3F6]" />
                  <div className="h-4 w-5/6 rounded bg-[#F2F3F6]" />
                  <div className="h-4 w-2/3 rounded bg-[#F2F3F6]" />
                </div>
              </div>
              {/* Second user + bot pair skeleton */}
              <div className="flex items-center justify-end gap-3 w-full">
                <div className="h-10 w-48 max-w-[65%] rounded-[14px] bg-[#E5E7EB]" />
                <div className="w-[32px] h-[32px] rounded-full bg-[#F2F3F6] shrink-0" />
              </div>
              <div className="flex items-start gap-3 w-full">
                <div className="w-[30px] h-[30px] rounded-[8px] bg-[#E5E7EB] shrink-0 mt-0.5" />
                <div className="w-full max-w-[680px] space-y-2 py-1">
                  <div className="h-4 w-11/12 rounded bg-[#F2F3F6]" />
                  <div className="h-4 w-3/4 rounded bg-[#F2F3F6]" />
                </div>
              </div>
            </div>
          ) : (!isCompareMode ? singleMessages.length === 0 : !latestCompareMsg) ? (
            /* Initial State with SVG Logo & Suggested Questions */
            <div className="flex-1 flex flex-col justify-start pt-3 sm:pt-5 max-w-[810.4px] w-full px-1 sm:pl-2">
              {/* Sparkle SVG Icon Button (width: 42px, height: 42px, rounded: 12px, background: #101828) */}
              <div className="w-[42px] h-[42px] rounded-[12px] bg-[#101828] flex items-center justify-center mb-3 shrink-0 shadow-sm p-[1px_6px]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 3C10 6.58985 7.08985 9.5 3.5 9.5C7.08985 9.5 10 12.4101 10 16C10 12.4101 12.9101 9.5 16.5 9.5C12.9101 9.5 10 6.58985 10 3Z"
                    fill="white"
                  />
                  <path
                    d="M17 12.3C17 14.6196 15.1196 16.5 12.8 16.5C15.1196 16.5 17 18.3804 17 20.7C17 18.3804 18.8804 16.5 21.2 16.5C18.8804 16.5 17 14.6196 17 12.3Z"
                    fill="white"
                  />
                </svg>
              </div>

              {/* Title (font-weight: 600, font-size: 19px, line-height: 100%, letter-spacing: -0.42px, color: #17181C) */}
              <h1 className="text-[19px] font-[600] text-[#17181C] tracking-[-0.42px] leading-none mb-2">
                Hi! I&apos;m {agentName || "xs"}, your AI agent.
              </h1>

              {/* Subtitle (width: 460px, font-size: 14.5px, line-height: 160%, color: #6B7280) */}
              <p className="w-[460px] max-w-full text-[14.5px] font-[400] leading-[160%] text-[#6B7280] tracking-[0px] mb-4">
                Ask me anything based on my training information.
              </p>

              {/* Suggested Questions Container */}
              {(isLoadingQuestions || questionsToRender.length > 0) && (
                <div className="w-full max-w-[810.4px] min-h-[36px] flex flex-col items-start gap-[8px] mb-2">
                  {isLoadingQuestions ? (
                    /* Skeleton pills while /playground/init loads */
                    [0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-[277.6px] h-[36px] rounded-[9px] bg-[#F2F3F6] animate-pulse"
                      />
                    ))
                  ) : (
                    questionsToRender.map((q, idx) => (
                      <div key={idx} className="relative group/pill inline-flex">
                        <button
                          type="button"
                          title={q}
                          onClick={() => {
                            if (isListening || isRequesting) {
                              stopVoiceInput();
                            }
                            onSendMessage(
                              q,
                              isCompareMode,
                              isCompareMode ? model1Obj.id : selectedModelObj.id,
                              isCompareMode ? model2Obj.id : undefined,
                              temperature,
                            );
                          }}
                          className="w-[277.6px] h-[36px] min-h-[36px] px-[13px] py-[7px] rounded-[9px] border-[0.8px] border-[#E4E5E8] bg-white hover:bg-[#F9FAFB] active:bg-[#F2F3F6] flex items-center gap-[9px] transition-colors cursor-pointer text-left shrink-0"
                        >
                          <ChevronRight className="h-[13px] w-[13px] text-[#9AA0A8] group-hover/pill:text-[#17181C] transition-colors stroke-[2] shrink-0" />
                          <span className="text-[14px] font-[400] text-[#2A2E36] leading-none tracking-[0px] truncate">
                            {q}
                          </span>
                        </button>

                        {/* Tooltip on hover showing full question */}
                        <div className="pointer-events-none absolute bottom-full left-0 mb-1.5 hidden group-hover/pill:flex group-focus-within/pill:flex flex-col z-30 animate-in fade-in-0 zoom-in-95 duration-100">
                          <div className="bg-[#101828] text-white text-[12.5px] font-medium px-3 py-1.5 rounded-[8px] shadow-[0px_4px_16px_rgba(16,24,40,0.18)] max-w-[360px] leading-snug whitespace-normal border border-[#1f2937]">
                            {q}
                          </div>
                          <div className="w-2 h-2 bg-[#101828] rotate-45 ml-4 -mt-1 border-r border-b border-[#1f2937]" />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Subtext under suggested questions in Compare Mode */}
              {isCompareMode && questionsToRender.length > 0 && (
                <p className="w-[494px] max-w-full text-[13.5px] font-normal leading-[20.92px] text-[#8A9099] tracking-[0px]">
                  Type a question or pick one above — it goes to all 2 selected models at once.
                </p>
              )}
            </div>
          ) : (
            /* Active Single Messages Thread */
            <div className="space-y-5 py-2 flex-1 flex flex-col justify-start">
              {singleMessages.map((msg, index) => {
                const isUser = msg.sender === "user";
                if (isUser) {
                  return (
                    <div key={msg.id} className="flex items-center justify-end gap-3 w-full">
                      <div className="bg-[#101828] text-white px-4 py-2.5 rounded-[14px] text-[14px] font-normal leading-relaxed max-w-[80%] shadow-sm">
                        {msg.content}
                      </div>
                      <div className="w-[32px] h-[32px] rounded-full border border-[#E4E5E8] bg-white flex items-center justify-center text-[#565C66] shrink-0 shadow-xs">
                        <User className="h-4 w-4 stroke-[1.8]" />
                      </div>
                    </div>
                  );
                }

                const prevUserMsg = singleMessages
                  .slice(0, index)
                  .reverse()
                  .find((m) => m.sender === "user");
                const questionToRetry = prevUserMsg?.content || "";

                return (
                  <div key={msg.id} className="flex items-start gap-3 w-full">
                    {/* Bot Avatar Icon with double sparkle SVG */}
                    <BotSparkleAvatar className="mt-0.5" />

                    {/* Bot Message Box (Direct response, no box border) */}
                    <div className="w-full max-w-[680px] group flex flex-col py-0.5">
                      <div className="text-[14px] leading-[22px] text-[#17181C]">
                        {/* Reasoning / Thinking Process Stepper */}
                        {msg.steps && msg.steps.length > 0 && (
                          <PlaygroundThinkingSteps
                            steps={msg.steps}
                            summary={msg.runSummary}
                            isRunDone={msg.runDone}
                            onStop={msg.isStreaming ? onStop : undefined}
                          />
                        )}

                        {/* Streaming / Final Markdown Content */}
                        {(msg.content || !msg.isStreaming) && (
                          <PlaygroundStreamingMarkdown
                            content={msg.content}
                            isStreaming={msg.isStreaming}
                            textSize="small"
                          />
                        )}
                      </div>

                      {/* Sources Pill Tag if present */}
                      {msg.sources && msg.sources.length > 0 && (
                        <div className="pt-3.5 mt-3.5 border-t border-[#F2F3F6] flex items-center gap-2 flex-wrap">
                          <span className="text-[12.5px] font-normal text-[#8A9099]">From</span>
                          {msg.sources.map((src, idx) => (
                            <div
                              key={idx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-[#F9FAFB] border border-[#E4E5E8] text-[12px] font-medium text-[#374151]"
                            >
                              <FileText className="h-3.5 w-3.5 text-[#8A9099] stroke-[1.8]" />
                              <span>{src}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Hover Feedback Actions */}
                      {!msg.isStreaming && (
                        <div className="flex items-center gap-2 pt-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.content)}
                            className="p-1 text-[#9AA0A8] hover:text-[#17181C] rounded transition-colors"
                            title="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                          {questionToRetry && (
                            <button
                              type="button"
                              onClick={() => handleRetry(questionToRetry)}
                              disabled={isTyping}
                              className={cn(
                                "p-1 rounded transition-colors",
                                isTyping
                                  ? "text-[#D0D5DD] cursor-not-allowed"
                                  : "text-[#9AA0A8] hover:text-[#17181C]"
                              )}
                              title="Retry / Ask again"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, "like")}
                            className={cn(
                              "p-1 rounded transition-colors cursor-pointer",
                              feedback[msg.id] === "like"
                                ? "text-emerald-600 bg-emerald-50"
                                : "text-[#9AA0A8] hover:text-[#17181C] hover:bg-[#F2F3F6]"
                            )}
                            title={feedback[msg.id] === "like" ? "Remove like" : "Like response"}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(msg.id, "dislike")}
                            className={cn(
                              "p-1 rounded transition-colors cursor-pointer",
                              feedback[msg.id] === "dislike"
                                ? "text-red-500 bg-red-50"
                                : "text-[#9AA0A8] hover:text-[#17181C] hover:bg-[#F2F3F6]"
                            )}
                            title={feedback[msg.id] === "dislike" ? "Remove dislike" : "Dislike response"}
                          >
                            <ThumbsDown className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Suggested follow-up questions (backend-driven) */}
                      {index === singleMessages.length - 1 &&
                        (msg.runDone || !msg.isStreaming) &&
                        Array.isArray(msg.suggestions) &&
                        msg.suggestions.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-2.5">
                            {msg.suggestions.map((suggestion, sIdx) => (
                              <button
                                key={`${msg.id}-suggestion-${sIdx}`}
                                type="button"
                                disabled={isTyping}
                                onClick={() => handleRetry(suggestion)}
                                className="px-3 py-1.5 rounded-full text-[12.5px] font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 dark:text-zinc-200 dark:bg-zinc-900 dark:border-zinc-700 dark:hover:bg-zinc-800 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-left"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>
                );
              })}

              <p className="text-center text-[11.5px] text-[#8A9099] leading-tight pt-2 select-none">
                Yedii can make mistakes. Check important info.
              </p>

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      )}

      {/* Bottom Area */}
      <div className="w-full px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col justify-center shrink-0 bg-white relative">
        {showScrollDown && !isLoadingHistory && !isCompareMode && singleMessages.length > 0 && (
          <button
            type="button"
            onClick={handleScrollToBottom}
            aria-label="Scroll to latest messages"
            title="Scroll to bottom"
            className="absolute -top-11 left-1/2 -translate-x-1/2 z-20 w-8 h-8 rounded-full border border-[#E4E6EA] bg-white hover:bg-[#F9FAFB] text-[#141C2E] shadow-[0px_4px_12px_rgba(16,24,40,0.12)] flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141C2E]"
          >
            <ArrowDown className="w-4 h-4" />
          </button>
        )}
        {/* Centered & Compact GPT-style Input Container */}
        <div className="w-full max-w-[760px] mx-auto flex flex-col gap-[8px]">
          {/* Chat Input Box */}
          <div className="w-full min-h-[60px] rounded-[16px] border-[0.8px] border-[#E0E2E6] bg-white pl-[16px] pr-[10px] py-[10px] flex items-center justify-between gap-[8px] shadow-[0px_1px_3px_rgba(16,24,40,0.04)] focus-within:border-[#9AA0A8] focus-within:shadow-[0px_2px_8px_rgba(16,24,40,0.06)] transition-all relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                onManualInputChange(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={
                isListening
                  ? "Listening... speak now"
                  : isCompareMode
                    ? "Ask one question of every selected model..."
                    : "Ask your agent anything…"
              }
              aria-label="Ask your agent anything"
              className="w-full text-[14px] font-[400] text-[#17181C] placeholder:text-[#8A9099] leading-[145%] tracking-[0px] bg-transparent outline-none"
            />

            {/* Screen reader live announcement for speech state */}
            <div role="status" aria-live="polite" className="sr-only">
              {isListening
                ? "Listening... speak now"
                : isRequesting
                  ? "Requesting microphone permission"
                  : ""}
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-[6px] shrink-0">
              {/* Mic Button */}
              <button
                type="button"
                onClick={toggleVoiceInput}
                disabled={isTyping}
                aria-label={
                  !isVoiceSupported
                    ? "Voice input is not supported in this browser"
                    : isRequesting
                      ? "Requesting microphone access..."
                      : isListening
                        ? "Stop voice input"
                        : "Start voice input"
                }
                aria-pressed={isListening}
                title={
                  !isVoiceSupported
                    ? "Voice input is not supported in this browser"
                    : isRequesting
                      ? "Requesting microphone access..."
                      : isListening
                        ? "Stop voice input"
                        : "Start voice input"
                }
                className={cn(
                  "h-[32px] w-[32px] rounded-full flex items-center justify-center transition-all cursor-pointer shadow-none relative shrink-0",
                  !isVoiceSupported && "text-[#9CA3AF] opacity-50 cursor-not-allowed",
                  isListening
                    ? "bg-red-50 text-red-600 ring-1.5 ring-red-500/50 hover:bg-red-100"
                    : isRequesting
                      ? "bg-amber-50 text-amber-600 animate-pulse"
                      : "text-[#6B7280] hover:text-[#17181C] hover:bg-[#F9FAFB]"
                )}
              >
                <Mic
                  className={cn(
                    "h-4 w-4 stroke-[1.8]",
                    isListening && "stroke-[2.2] text-red-600"
                  )}
                />
                {isListening && (
                  <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
                  </span>
                )}
              </button>

              {/* Send Button (GPT-style circular black pill) */}
              <button
                type="button"
                onClick={handleSend}
                disabled={!inputText.trim() || isTyping}
                className={cn(
                  "h-[32px] w-[32px] rounded-full flex items-center justify-center transition-all cursor-pointer shadow-none shrink-0",
                  inputText.trim() && !isTyping
                    ? "bg-[#101828] text-white hover:bg-black"
                    : "bg-[#F2F3F6] text-[#A0A4AB] cursor-not-allowed hover:bg-[#F2F3F6]"
                )}
                title="Send message"
              >
                <ArrowUp className="h-4 w-4 stroke-[2.2]" />
              </button>
            </div>
          </div>

          {/* Model Selector Pill & Compare Button below Input Box (Only in Single Mode) */}
          {!isCompareMode && (
            <div className="flex items-center justify-between gap-2 px-0.5 w-full">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsModelDropdownOpen(!isModelDropdownOpen)}
                    className="h-[30px] px-[8px] rounded-[8px] border border-transparent hover:border-[#E4E5E8] hover:bg-slate-50 flex items-center gap-[7px] text-[#17181C] transition-colors cursor-pointer group"
                  >
                    {isLoadingModels && availableModels.length === 0 ? (
                      <div className="flex items-center gap-[7px] animate-pulse">
                        <div className="w-[18px] h-[18px] rounded-[5px] bg-[#E5E7EB] shrink-0" />
                        <div className="h-3.5 w-24 rounded bg-[#E5E7EB]" />
                      </div>
                    ) : (
                      <>
                        {renderModelLogo(selectedModelObj.logoUrl, selectedModelObj.displayName || selectedModelObj.name)}
                        <span className="text-[14px] font-medium text-[#17181C] leading-none">
                          {selectedModelObj.displayName || selectedModelObj.name || "Select model"}
                        </span>
                        <ChevronDown className="h-[12px] w-[12px] text-[#8A9099] group-hover:text-[#565C66] shrink-0" />
                      </>
                    )}
                  </button>

                  {isModelDropdownOpen && (
                    <PlaygroundModelDropdown
                      models={availableModels}
                      selectedModel={selectedModel}
                      isLoading={isLoadingModels}
                      onSelectModel={(m) => {
                        onSelectModel(m.id || m.name);
                        setIsModelDropdownOpen(false);
                      }}
                      onClose={() => setIsModelDropdownOpen(false)}
                      className="absolute bottom-[calc(100%+8px)] left-0"
                    />
                  )}
                </div>

                <PlaygroundSettings
                  temperature={temperature}
                  onTemperatureChange={setTemperature}
                />
              </div>

              {/* Prompt & Compare Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPromptModalOpen(true)}
                  className="h-[30px] px-[8px] rounded-[8px] border border-transparent hover:border-[#E4E5E8] hover:bg-slate-50 flex items-center gap-[6px] text-[#6B7280] hover:text-[#17181C] transition-colors cursor-pointer shrink-0 shadow-none text-[12.5px] font-medium"
                >
                  <Wand2 className="h-[13.5px] w-[13.5px] shrink-0 stroke-[1.8]" />
                  <span>Prompt</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsCompareMode(true)}
                  className="h-[30px] px-[8px] rounded-[8px] border border-transparent hover:border-[#E4E5E8] hover:bg-slate-50 flex items-center gap-[6px] text-[#6B7280] hover:text-[#17181C] transition-colors cursor-pointer shrink-0 shadow-none text-[12.5px] font-medium"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="shrink-0"
                  >
                    <path
                      d="M2.5 4.5H11.5M11.5 4.5L8.5 1.5M11.5 4.5L8.5 7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11.5 9.5H2.5M2.5 9.5L5.5 6.5M2.5 9.5L5.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Compare</span>
                </button>
              </div>
            </div>
          )}

          {/* Bottom Model Selectors & Back to Single in Compare Mode */}
          {isCompareMode && (
            <div className="flex items-center justify-between gap-2 px-0.5 w-full">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[12.5px] font-normal text-[#8A9099]">Compare:</span>

                {/* Model 1 Selector Pill */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setCompareBottomOpen(compareBottomOpen === 1 ? null : 1)}
                    className="h-[30px] px-[8px] rounded-[8px] border border-transparent hover:border-[#E4E5E8] hover:bg-slate-50 flex items-center gap-[7px] text-[#17181C] transition-colors cursor-pointer group"
                  >
                    {renderModelLogo(model1Obj.logoUrl, model1Obj.displayName || model1Obj.name)}
                    <span className="text-[14px] font-medium text-[#17181C] leading-none">
                      {model1Obj.displayName || model1Obj.name || "Model 1"}
                    </span>
                    <ChevronDown className="h-[12px] w-[12px] text-[#8A9099] group-hover:text-[#565C66] shrink-0" />
                  </button>

                  {compareBottomOpen === 1 && (
                    <PlaygroundModelDropdown
                      models={availableModels}
                      selectedModel={model1}
                      isLoading={isLoadingModels}
                      onSelectModel={(m) => {
                        setModel1(m.id || m.name);
                        setCompareBottomOpen(null);
                      }}
                      onClose={() => setCompareBottomOpen(null)}
                      className="absolute bottom-[calc(100%+8px)] left-0"
                    />
                  )}
                </div>

                <span className="text-[12px] text-[#9AA0A8] font-medium">vs</span>

                {/* Model 2 Selector Pill */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setCompareBottomOpen(compareBottomOpen === 2 ? null : 2)}
                    className="h-[30px] px-[8px] rounded-[8px] border border-transparent hover:border-[#E4E5E8] hover:bg-slate-50 flex items-center gap-[7px] text-[#17181C] transition-colors cursor-pointer group"
                  >
                    {renderModelLogo(model2Obj.logoUrl, model2Obj.displayName || model2Obj.name)}
                    <span className="text-[14px] font-medium text-[#17181C] leading-none">
                      {model2Obj.displayName || model2Obj.name || "Model 2"}
                    </span>
                    <ChevronDown className="h-[12px] w-[12px] text-[#8A9099] group-hover:text-[#565C66] shrink-0" />
                  </button>

                  {compareBottomOpen === 2 && (
                    <PlaygroundModelDropdown
                      models={availableModels}
                      selectedModel={model2}
                      isLoading={isLoadingModels}
                      onSelectModel={(m) => {
                        setModel2(m.id || m.name);
                        setCompareBottomOpen(null);
                      }}
                      onClose={() => setCompareBottomOpen(null)}
                      className="absolute bottom-[calc(100%+8px)] left-0"
                    />
                  )}
                </div>

                <PlaygroundSettings
                  temperature={temperature}
                  onTemperatureChange={setTemperature}
                />
              </div>

              {/* Back to single model button (bottom right) */}
              <button
                type="button"
                onClick={() => setIsCompareMode(false)}
                className="h-[30px] px-[10px] rounded-[8px] border-[0.8px] border-[#E4E5E8] bg-white flex items-center gap-[6px] text-[#6B7280] hover:text-[#17181C] hover:bg-[#F9FAFB] transition-colors cursor-pointer shrink-0 shadow-none text-[12.5px] font-medium"
              >
                <ArrowLeft className="h-[13px] w-[13px] stroke-[1.8] text-[#6B7280] shrink-0" />
                <span>Back to single model</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* System Prompt Modal */}
      <Dialog open={isPromptModalOpen} onOpenChange={setIsPromptModalOpen}>
        <DialogContent className="w-[calc(100vw-24px)] sm:max-w-[660px] max-h-[85vh] overflow-y-auto p-5 sm:p-6 bg-white rounded-[14px] border border-[#E4E5E8]">
          <DialogTitle className="sr-only">System Prompt</DialogTitle>
          <DialogDescription className="sr-only">
            View and edit the AI agent&apos;s system prompt.
          </DialogDescription>
          <div className="[&>div]:pt-0 [&>div]:border-t-0 [&>div]:pb-0">
            <DeploySystemPromptSection
              agentId={agentId}
              agentName={agentName}
              systemPrompt={systemPrompt}
              isLoading={isLoadingSystemPrompt}
              hideFooterLinks
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
