"use client";

import React, { useState } from "react";
import { Copy, ThumbsUp, ThumbsDown, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { BuilderConfig } from "../types";

export interface PreviewMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  hasThinking?: boolean;
  statusText?: string;
  isStreaming?: boolean;
}

interface PreviewMessagesProps {
  messages: PreviewMessage[];
  config: BuilderConfig;
  isDark: boolean;
  effectiveAccent: string;
  tinted: { bg: string; fg: string; text?: string; border?: string } | null;
  isTyping: boolean;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  onRetry?: (messageId: string) => void;
  statusText?: string;
}

export function PreviewMessages({
  messages,
  config,
  isDark,
  effectiveAccent,
  tinted,
  isTyping,
  messagesEndRef,
  onRetry,
  statusText,
}: PreviewMessagesProps) {
  const [likedMessage, setLikedMessage] = useState<boolean | null>(null);

  return (
    <>
      {messages.map((m) => (
        <div
          key={m.id}
          className={cn(
            "flex flex-col mt-3",
            m.role === "user" ? "items-end" : "items-start"
          )}
        >
          {m.role === "assistant" && m.hasThinking && (
            <div
              className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100/80 text-slate-500"
              style={{
                backgroundColor: config.responseThinkingColorEnabled ? config.responseThinkingColor : undefined,
                color: config.responseThinkingTextColorEnabled ? config.responseThinkingTextColor : undefined,
              }}
            >
              <Sparkles className="w-3 h-3" />
              <span>{m.statusText || `Thought for ${config.responseDelay ?? 1}s · 2 sources`}</span>
            </div>
          )}
          <div
            style={{
              fontSize: config.fontSize,
              backgroundColor:
                m.role === "user"
                  ? config.accentEnabled
                    ? effectiveAccent
                    : undefined
                  : config.customSurfaceColors && config.surfaceFgColor
                  ? config.surfaceFgColor
                  : tinted
                  ? tinted.fg
                  : undefined,
              color:
                m.role === "assistant" &&
                config.assistantTextColorEnabled &&
                config.assistantTextColor
                  ? config.assistantTextColor
                  : undefined,
            }}
            className={cn(
              "px-3.5 py-2.5 max-w-[85%] leading-relaxed",
              m.role === "user"
                ? config.accentEnabled
                  ? "text-white rounded-2xl rounded-tr-xs"
                  : isDark
                  ? "bg-slate-700 text-white rounded-2xl rounded-tr-xs"
                  : "bg-[#1F1F1F] text-white rounded-2xl rounded-tr-xs"
                : isDark
                ? "bg-[#1C1E24] text-slate-200 rounded-2xl rounded-tl-xs border border-[#2D313A]"
                : "bg-slate-100 text-slate-800 rounded-2xl rounded-tl-xs"
            )}
          >
            <span className="whitespace-pre-wrap">{m.text}</span>
          </div>

          {m.role === "assistant" &&
            (config.feedbackEnabled || config.retryEnabled) && (
              <div className="flex items-center gap-2 pt-1.5 text-slate-400">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(m.text);
                  }}
                  className="p-1 hover:text-slate-600 transition-colors cursor-pointer"
                  title="Copy message"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
                {config.feedbackEnabled && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLikedMessage(
                          likedMessage === true ? null : true
                        )
                      }
                      className={cn(
                        "p-1 transition-colors cursor-pointer",
                        likedMessage === true
                          ? "text-emerald-500"
                          : "hover:text-slate-600"
                      )}
                      title="Helpful"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLikedMessage(
                          likedMessage === false ? null : false
                        )
                      }
                      className={cn(
                        "p-1 transition-colors cursor-pointer",
                        likedMessage === false
                          ? "text-rose-500"
                          : "hover:text-slate-600"
                      )}
                      title="Unhelpful"
                    >
                      <ThumbsDown className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
                {config.retryEnabled && (
                  <button
                    type="button"
                    onClick={() => onRetry?.(m.id)}
                    className="p-1 hover:text-slate-600 transition-colors cursor-pointer"
                    title="Retry response"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
        </div>
      ))}

      {/* Animated Typing / Thinking Indicator */}
      {isTyping && (
        <div className="flex flex-col mt-3 items-start animate-fade-in w-full">
          {config.responseIndicator === "thinking" ? (
            <div
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs text-slate-500 bg-slate-100"
              style={{
                backgroundColor: config.responseThinkingColorEnabled ? config.responseThinkingColor : undefined,
                color: config.responseThinkingTextColorEnabled ? config.responseThinkingTextColor : undefined,
              }}
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>{statusText || "Thinking..."}</span>
            </div>
          ) : (
            <div
              style={{
                backgroundColor:
                  config.responseBubbleColorEnabled && config.responseBubbleColor
                    ? config.responseBubbleColor
                    : undefined,
              }}
              className={cn(
                "px-4 py-2.5 rounded-2xl rounded-tl-xs flex items-center gap-1.5 shadow-2xs",
                !(config.responseBubbleColorEnabled && config.responseBubbleColor) &&
                  (isDark ? "bg-[#1C1E24]" : "bg-slate-100")
              )}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor:
                      config.responseDotsColorEnabled && config.responseDotsColor
                        ? config.responseDotsColor
                        : undefined,
                    animationDelay: `${i * 180}ms`,
                  }}
                  className={cn(
                    "h-2 w-2 rounded-full animate-bounce shrink-0",
                    !(config.responseDotsColorEnabled && config.responseDotsColor) &&
                      (isDark ? "bg-slate-400" : "bg-slate-500")
                  )}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom scroll anchor with breathing space */}
      <div ref={messagesEndRef} className="h-2 shrink-0" />
    </>
  );
}
