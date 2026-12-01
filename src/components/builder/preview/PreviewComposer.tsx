"use client";

import React from "react";
import { Paperclip, Mic, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { BuilderConfig } from "../types";

interface PreviewComposerProps {
  config: BuilderConfig;
  inputText: string;
  setInputText: (val: string) => void;
  handleSendMessage: (e?: React.FormEvent) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  singleTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  isDark: boolean;
  effectiveAccent: string;
  tinted: { bg: string; fg: string; text?: string; border?: string } | null;
  shadowXs: { boxShadow: string };
  getComposerRadiusClass: () => string;
  getFooterBg: () => string | undefined;
  getComposerBg: () => string | undefined;
  getFooterTextColor: () => string;
}

export function PreviewComposer({
  config,
  inputText,
  setInputText,
  handleSendMessage,
  handleKeyDown,
  textareaRef,
  singleTextareaRef,
  isDark,
  effectiveAccent,
  tinted,
  shadowXs,
  getComposerRadiusClass,
  getFooterBg,
  getComposerBg,
  getFooterTextColor,
}: PreviewComposerProps) {
  const accentStyle = config.accentEnabled
    ? { backgroundColor: effectiveAccent }
    : undefined;

  return (
    <>
      {/* Dynamic CSS rule for custom placeholder color */}
      {config.composerPlaceholderColorEnabled && config.composerPlaceholderColor && (
        <style>{`
          .builder-composer-textarea::placeholder {
            color: ${config.composerPlaceholderColor} !important;
            opacity: 1 !important;
          }
        `}</style>
      )}

      {/* Composer Area at Bottom */}
      <div
        style={{
          backgroundColor: getFooterBg(),
        }}
        className={cn(
          "px-4 pt-0 pb-1.5 sm:px-5 sm:pb-2 shrink-0 flex flex-col select-none transition-colors",
          !getFooterBg() && (isDark ? "bg-[#111318]" : "bg-white")
        )}
      >
        {config.attachmentsPinEnabled || config.voiceMicEnabled ? (
          /* 2-tier Composer with Pin & Mic */
          <form
            onSubmit={handleSendMessage}
            style={{
              backgroundColor: getComposerBg(),
              ...shadowXs,
            }}
            className={cn(
              "flex flex-col gap-1.5 p-2.5 sm:p-3 transition-colors border overflow-hidden",
              getComposerRadiusClass(),
              !getComposerBg() &&
                (isDark
                  ? "bg-[#16181E] border-[#2D313A]"
                  : "bg-white border-[#E5E7EB]")
            )}
          >
            {/* Top Textarea with auto-wrap and vertical expand */}
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={config.composerPlaceholder || "Ask a question..."}
              style={{
                fontSize: config.fontSize,
                color:
                  config.composerTextColorEnabled && config.composerTextColor
                    ? config.composerTextColor
                    : undefined,
              }}
              className={cn(
                "builder-composer-textarea w-full bg-transparent focus:outline-none px-1 pt-0.5 pb-0 leading-normal resize-none break-words overflow-hidden max-h-[160px]",
                !(config.composerTextColorEnabled && config.composerTextColor) &&
                  (isDark ? "text-white" : "text-[#1F1F1F]"),
                !(config.composerPlaceholderColorEnabled && config.composerPlaceholderColor) &&
                  (isDark ? "placeholder:text-slate-500" : "placeholder:text-[#9CA3AF]"),
                isDark ? "builder-scrollbar-dark" : "builder-scrollbar"
              )}
            />

            {/* Bottom Toolbar: Pin & Mic on Left, Send on Right */}
            <div className="flex items-center justify-between pt-0">
              <div className="flex items-center gap-1">
                {config.attachmentsPinEnabled && (
                  <button
                    type="button"
                    style={{
                      color:
                        config.composerTextColorEnabled && config.composerTextColor
                          ? config.composerTextColor
                          : undefined,
                      opacity: config.composerTextColorEnabled ? 0.75 : undefined,
                    }}
                    className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                      !(config.composerTextColorEnabled && config.composerTextColor) &&
                        (isDark
                          ? "text-slate-400 hover:text-white hover:bg-white/10"
                          : "text-slate-500 hover:text-[#1F1F1F] hover:bg-neutral-100")
                    )}
                    title="Add attachment"
                  >
                    <Paperclip className="h-4 w-4 stroke-[2]" />
                  </button>
                )}

                {config.voiceMicEnabled && (
                  <button
                    type="button"
                    style={{
                      color:
                        config.composerTextColorEnabled && config.composerTextColor
                          ? config.composerTextColor
                          : undefined,
                      opacity: config.composerTextColorEnabled ? 0.75 : undefined,
                    }}
                    className={cn(
                      "h-8 w-8 rounded-full flex items-center justify-center transition-colors cursor-pointer",
                      !(config.composerTextColorEnabled && config.composerTextColor) &&
                        (isDark
                          ? "text-slate-400 hover:text-white hover:bg-white/10"
                          : "text-slate-500 hover:text-[#1F1F1F] hover:bg-neutral-100")
                    )}
                    title="Voice input"
                  >
                    <Mic className="h-4 w-4 stroke-[2]" />
                  </button>
                )}
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={!inputText.trim()}
                style={accentStyle}
                className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer",
                  inputText.trim()
                    ? config.accentEnabled
                      ? "text-white opacity-100 shadow-xs"
                      : "bg-[#1F1F1F] text-white hover:bg-black"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-60"
                )}
                title="Send message"
              >
                <ArrowUp className="h-4 w-4 stroke-[2.5]" />
              </button>
            </div>
          </form>
        ) : (
          /* Single-row Composer when both Pin and Mic are off */
          <form
            onSubmit={handleSendMessage}
            style={{
              backgroundColor: getComposerBg(),
              ...shadowXs,
            }}
            className={cn(
              "min-h-[46px] sm:min-h-[48px] flex items-end gap-2 px-3.5 py-1.5 sm:py-2 transition-colors border overflow-hidden",
              getComposerRadiusClass(),
              !getComposerBg() &&
                (isDark
                  ? "bg-[#16181E] border-[#2D313A]"
                  : "bg-white border-[#E5E7EB]")
            )}
          >
            <textarea
              ref={singleTextareaRef}
              rows={1}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={config.composerPlaceholder || "Ask a question..."}
              style={{
                fontSize: config.fontSize,
                color:
                  config.composerTextColorEnabled && config.composerTextColor
                    ? config.composerTextColor
                    : undefined,
              }}
              className={cn(
                "builder-composer-textarea flex-1 bg-transparent focus:outline-none min-w-0 py-1 px-0.5 leading-normal resize-none break-words overflow-hidden max-h-[150px]",
                !(config.composerTextColorEnabled && config.composerTextColor) &&
                  (isDark ? "text-white" : "text-[#1F1F1F]"),
                !(config.composerPlaceholderColorEnabled && config.composerPlaceholderColor) &&
                  (isDark ? "placeholder:text-slate-500" : "placeholder:text-[#9CA3AF]"),
                isDark ? "builder-scrollbar-dark" : "builder-scrollbar"
              )}
            />

            <button
              type="submit"
              disabled={!inputText.trim()}
              style={accentStyle}
              className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer mb-0.5",
                inputText.trim()
                  ? config.accentEnabled
                    ? "text-white opacity-100 shadow-xs"
                    : "bg-[#1F1F1F] text-white hover:bg-black"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed opacity-60"
              )}
              title="Send message"
            >
              <ArrowUp className="h-4 w-4 stroke-[2.5]" />
            </button>
          </form>
        )}

        {/* Disclaimer / Branding Footer */}
        <div className="flex items-center justify-center gap-1.5 pt-2.5 pb-0.5 select-none text-center">
          {config.composerDisclaimer &&
          config.composerDisclaimer.toLowerCase().includes("powered by") ? (
            <div className="inline-flex items-center gap-1 transition-all">
              <span
                style={{
                  color: getFooterTextColor(),
                }}
                className="text-[11px] font-medium tracking-tight"
              >
                Powered by
              </span>
              <span
                style={{
                  color: config.accentEnabled
                    ? effectiveAccent
                    : isDark
                    ? "#FFFFFF"
                    : "#111827",
                }}
                className="inline-flex items-center text-[11px] font-semibold tracking-tight transition-all duration-200"
              >
                {config.composerDisclaimer.replace(/powered by/i, "").trim() || "Yedii"}
              </span>
            </div>
          ) : (
            <span
              style={{
                color: getFooterTextColor(),
              }}
              className="text-[11px] font-medium tracking-tight"
            >
              {config.composerDisclaimer || "Powered by Yedii"}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
