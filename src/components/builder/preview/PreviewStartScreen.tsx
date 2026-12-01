"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { BuilderConfig } from "../types";

interface PreviewStartScreenProps {
  config: BuilderConfig;
  isDark: boolean;
  isChatDark: boolean;
  messagesLength: number;
  handleSendQuestion: (q: string) => void;
  getButtonRadiusClass: () => string;
  shadowXs: { boxShadow: string };
  getColoredGlow: (color: string, opacity?: number) => string;
}

export function PreviewStartScreen({
  config,
  isDark,
  isChatDark,
  messagesLength,
  handleSendQuestion,
  getButtonRadiusClass,
  shadowXs,
  getColoredGlow,
}: PreviewStartScreenProps) {
  const renderGreeting = () => {
    if (!config.greeting) return null;

    const lines = config.greeting.split("\n");
    const hasHeaderAndSub = lines.length > 1;

    const alignContainer =
      config.greetingAlign === "center"
        ? "items-center text-center"
        : config.greetingAlign === "right"
        ? "items-end text-right"
        : "items-start text-left";

    return (
      <div className={cn("flex flex-col mb-1", alignContainer)}>
        {hasHeaderAndSub ? (
          <>
            <h3
              style={{
                textAlign: config.greetingAlign || "left",
                color:
                  config.greetingTextColorEnabled && config.greetingTextColor
                    ? config.greetingTextColor
                    : isChatDark
                    ? "#FFFFFF"
                    : isDark
                    ? "#FFFFFF"
                    : "#17181C",
              }}
              className="text-[17px] font-semibold tracking-tight leading-snug mb-1"
            >
              {lines[0]}
            </h3>
            <p
              style={{
                fontSize: config.fontSize,
                textAlign: config.greetingAlign || "left",
                color:
                  config.greetingTextColorEnabled && config.greetingTextColor
                    ? config.greetingTextColor
                    : config.surfaceTextColorEnabled && config.surfaceTextColor
                    ? config.surfaceTextColor
                    : isChatDark
                    ? "rgba(255, 255, 255, 0.8)"
                    : isDark
                    ? "text-neutral-400"
                    : "#6B7280",
              }}
              className="leading-relaxed whitespace-pre-line font-normal"
            >
              {lines.slice(1).join("\n")}
            </p>
          </>
        ) : (
          <div
            style={{
              fontSize: config.fontSize,
              textAlign: config.greetingAlign || "left",
              color:
                config.greetingTextColorEnabled && config.greetingTextColor
                  ? config.greetingTextColor
                  : config.surfaceTextColorEnabled && config.surfaceTextColor
                  ? config.surfaceTextColor
                  : isChatDark
                  ? "rgba(255, 255, 255, 0.9)"
                  : undefined,
            }}
            className={cn(
              "leading-relaxed whitespace-pre-line transition-all",
              config.greetingFontWeight === "bold"
                ? "font-bold"
                : config.greetingFontWeight === "medium"
                ? "font-medium"
                : "font-normal",
              !(config.greetingTextColorEnabled && config.greetingTextColor) &&
                !(config.surfaceTextColorEnabled && config.surfaceTextColor) &&
                !isChatDark &&
                (isDark ? "text-neutral-300" : "text-[#4B5563]")
            )}
          >
            {config.greeting}
          </div>
        )}
      </div>
    );
  };

  const renderQuickQuestions = () => {
    if (!config.quickAskEnabled) return null;
    const questions = (config.quickQuestions || [
      "Build me a website from description",
      "Get an AI expert for my business",
      "Compare my options",
    ]).filter((q) => q && q.trim().length > 0);

    if (questions.length === 0) return null;

    const isCard = config.quickAskCardStyle !== false;
    const quickAskBg =
      config.quickAskBgColorEnabled && config.quickAskBgColor
        ? config.quickAskBgColor
        : undefined;
    const quickAskText =
      config.quickAskTextColorEnabled && config.quickAskTextColor
        ? config.quickAskTextColor
        : undefined;

    const getQuickAskRadiusClass = () => {
      if (!isCard) return "";
      const r = config.quickAskRadius || "pill";
      switch (r) {
        case "pill":
          return "rounded-full";
        case "rounded":
          return "rounded-xl";
        case "soft":
          return "rounded-md";
        case "square":
          return "rounded-none";
        default:
          return "rounded-full";
      }
    };

    return (
      <div className="flex flex-col gap-2 w-full">
        {questions.map((q, idx) => (
          <div key={q + idx} className="relative group/pill w-full">
            <button
              type="button"
              title={q}
              onClick={() => handleSendQuestion(q)}
              style={{
                ...(isCard ? shadowXs : {}),
                backgroundColor: isCard ? quickAskBg : "transparent",
                color: quickAskText,
              }}
              className={cn(
                "w-full flex items-center text-left transition-all duration-200 ease-out cursor-pointer group",
                isCard
                  ? cn(
                      "gap-2.5 px-3.5 py-2.5 hover:scale-[1.01]",
                      getQuickAskRadiusClass(),
                      config.quickAskBorderEnabled ? "border" : "border-0",
                      !quickAskBg &&
                        (isDark
                          ? "bg-[#16181E] hover:bg-[#1E2028]"
                          : "bg-white hover:bg-[#F9FAFB]"),
                      !quickAskText &&
                        (isDark ? "text-slate-200" : "text-[#1F1F1F]"),
                      isDark ? "border-[#2D313A]" : "border-[#E5E7EB]"
                    )
                  : cn(
                      "gap-2 px-1 py-1.5 border-0 hover:translate-x-1",
                      !quickAskText &&
                        (isChatDark || isDark
                          ? "text-white/90 hover:text-white"
                          : "text-[#1F1F1F] hover:text-black")
                    )
              )}
              onMouseEnter={(e) => {
                if (isCard) {
                  const color = config.quickAskBorderColor || "#673DE6";
                  if (config.quickAskBorderEnabled) {
                    e.currentTarget.style.borderColor = color;
                  }
                  e.currentTarget.style.boxShadow = getColoredGlow(color, 0.28);
                }
              }}
              onMouseLeave={(e) => {
                if (isCard) {
                  if (config.quickAskBorderEnabled) {
                    e.currentTarget.style.borderColor = "";
                  }
                  e.currentTarget.style.boxShadow = shadowXs.boxShadow;
                }
              }}
            >
              <ChevronRight
                style={{ color: quickAskText }}
                className={cn(
                  "h-4 w-4 shrink-0 stroke-[2] transition-all duration-200 group-hover:translate-x-0.5",
                  !quickAskText &&
                    (isCard
                      ? isDark
                        ? "text-slate-400 group-hover:text-white"
                        : "text-[#8C919D] group-hover:text-[#1F1F1F]"
                      : isChatDark || isDark
                        ? "text-white/70 group-hover:text-white"
                        : "text-[#8C919D] group-hover:text-[#1F1F1F]")
                )}
              />
              <span
                style={{ fontSize: config.fontSize }}
                className="font-normal truncate pr-2"
              >
                {q}
              </span>
            </button>

            {/* Tooltip on hover showing full question */}
            <div className="pointer-events-none absolute bottom-full left-2 mb-1.5 hidden group-hover/pill:flex group-focus-within/pill:flex flex-col z-30 animate-in fade-in-0 zoom-in-95 duration-100">
              <div className="bg-[#101828] text-white text-[12.5px] font-medium px-3 py-1.5 rounded-[8px] shadow-[0px_4px_16px_rgba(16,24,40,0.18)] max-w-[320px] leading-snug whitespace-normal border border-[#1f2937]">
                {q}
              </div>
              <div className="w-2 h-2 bg-[#101828] rotate-45 ml-4 -mt-1 border-r border-b border-[#1f2937]" />
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (messagesLength === 0) {
    return (
      <div
        className={cn(
          "w-full flex flex-col gap-3 transition-all duration-200",
          config.startScreenPlacement === "bottom"
            ? "mt-auto pt-4 pb-1"
            : config.startScreenPlacement === "center"
              ? "my-auto py-4"
              : "mb-3"
        )}
      >
        {config.startScreenOrder === "questions-first" ? (
          <>
            {renderQuickQuestions()}
            {renderGreeting()}
          </>
        ) : (
          <>
            {renderGreeting()}
            {renderQuickQuestions()}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="mb-3">
      {renderGreeting()}
    </div>
  );
}
