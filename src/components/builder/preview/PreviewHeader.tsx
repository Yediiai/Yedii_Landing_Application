"use client";

import React from "react";
import {
  ArrowLeft,
  SquarePen,
  History,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BuilderConfig, HeaderConfig, HeaderButtonConfig } from "../types";

export interface HistoryMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

export interface HistoryItem {
  id: string;
  title: string;
  messages: HistoryMessage[];
}

export const SAMPLE_HISTORY_7_DAYS: HistoryItem[] = [];

export const SAMPLE_HISTORY_30_DAYS: HistoryItem[] = [];

interface PreviewHeaderProps {
  config: BuilderConfig;
  header?: HeaderConfig;
  device: "desktop" | "mobile";
  isDark: boolean;
  showHistory: boolean;
  setShowHistory: React.Dispatch<React.SetStateAction<boolean>>;
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  setIsChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleNewChat: () => void;
  handleSelectHistory: (item: HistoryItem) => void;
  activeHistoryId: string | null;
  tinted: { bg: string; fg: string; text?: string; border?: string } | null;
}

export function PreviewHeader({
  config,
  header,
  device,
  isDark,
  showHistory,
  setShowHistory,
  isExpanded,
  setIsExpanded,
  setIsChatOpen,
  handleNewChat,
  handleSelectHistory,
  activeHistoryId,
  tinted,
}: PreviewHeaderProps) {
  // Compute Header appearance styles
  const headerBgStyle = (() => {
    if (header?.background) {
      if (header.background.type === "gradient" && header.background.gradient) {
        return {
          background: `linear-gradient(${header.background.gradient.angle}deg, ${header.background.gradient.from}, ${header.background.gradient.to})`,
        };
      }
      if (header.background.type === "transparent") {
        return { background: "transparent" };
      }
      return { backgroundColor: header.background.color || "#FFFFFF" };
    }
    if (config.navbarBgColorEnabled && config.navbarBgColor) {
      return { backgroundColor: config.navbarBgColor };
    }
    if (tinted) {
      return { backgroundColor: tinted.bg };
    }
    return {};
  })();

  const headerTextColor = (() => {
    if (header?.textColor) return header.textColor;
    if (config.navbarTextColorEnabled && config.navbarTextColor) {
      return config.navbarTextColor;
    }
    if (tinted) return tinted.text;
    return isDark ? "#FFFFFF" : "#111827";
  })();


  const headerHeightClass =
    header?.height === "compact"
      ? "h-[46px]"
      : header?.height === "tall"
      ? "h-[64px]"
      : "h-[54px]";

  const isCentered = header?.layout === "center";
  const titleText = header?.title ?? config.navbarTitle ?? "Exploring ChatKit Basics";
  const subtitleText = header?.subtitle ?? "";
  const showStatusDot = header?.showStatusDot ?? false;

  const logoDisplay = header?.logo?.display || "logo-title";
  const logoUrl =
    isDark && header?.logo?.darkUrl
      ? header.logo.darkUrl
      : header?.logo?.url || (config.navbarLogo ? config.navbarLogo : null);

  const hasLink = Boolean(header?.link?.enabled && header?.link?.url);
  const linkUrl = header?.link?.url || "#";

  const sortedButtons = header?.buttons || [
    { id: "newChat", enabled: config.navbarEditChatEnabled ?? true },
    { id: "history", enabled: config.navbarHistoryEnabled ?? true },
    { id: "expand", enabled: false },
    { id: "close", enabled: true },
  ];

  return (
    <>
      {/* Widget Header / Navbar */}
      <div
        style={{
          ...headerBgStyle,
          color: headerTextColor,
        }}
        className={cn(
          "px-4 sm:px-5 flex items-center justify-between shrink-0 select-none transition-colors relative",
          headerHeightClass,
          !header?.background &&
            !(config.navbarBgColorEnabled && config.navbarBgColor) &&
            !tinted &&
            (isDark ? "bg-[#111318]" : "bg-white")
        )}
      >
        {showHistory ? (
          <div className="flex items-center gap-2 min-w-0 pr-2">
            <button
              type="button"
              onClick={() => setShowHistory(false)}
              aria-label="Back to chat"
              className={cn(
                "p-1.5 -ml-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400",
                device === "mobile" && "min-h-[44px] min-w-[44px] flex items-center justify-center",
                headerTextColor
                  ? isDark
                    ? "hover:bg-white/10"
                    : "hover:bg-black/10"
                  : isDark
                  ? "hover:bg-white/10 hover:text-white"
                  : "hover:bg-neutral-100 hover:text-[#1F1F1F]"
              )}
              title="Back to chat"
            >
              <ArrowLeft className="h-4 w-4 stroke-[2]" />
            </button>
            <h2
              style={{ color: headerTextColor }}
              className={cn(
                "font-semibold tracking-tight text-[15px] sm:text-[16px] truncate",
                !headerTextColor && (isDark ? "text-white" : "text-neutral-900")
              )}
            >
              Chat history
            </h2>
          </div>
        ) : (
          <div
            className={cn(
              "flex items-center gap-2.5 min-w-0 pr-2",
              isCentered && "mx-auto text-center justify-center flex-1"
            )}
          >
            {hasLink ? (
              <a
                href={linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:opacity-85 transition-opacity min-w-0"
                title={`Open ${linkUrl}`}
              >
                {logoDisplay !== "title-only" && logoUrl && (
                  <img
                    src={logoUrl}
                    alt="Logo"
                    className="h-6 w-6 object-contain rounded-sm shrink-0"
                  />
                )}

                {logoDisplay !== "logo-only" && (
                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      {showStatusDot && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      )}
                      <h2
                        style={{ color: headerTextColor }}
                        className={cn(
                          "font-semibold tracking-tight text-[15px] sm:text-[16px] truncate",
                          !headerTextColor &&
                            (isDark ? "text-white" : "text-neutral-900")
                        )}
                      >
                        {titleText}
                      </h2>
                    </div>
                    {subtitleText && (
                      <p className="text-[11px] opacity-75 truncate leading-tight">
                        {subtitleText}
                      </p>
                    )}
                  </div>
                )}
              </a>
            ) : (
              <>
                {logoDisplay !== "title-only" && logoUrl && (
                  <img
                    src={logoUrl}
                    alt="Logo"
                    className="h-6 w-6 object-contain rounded-sm shrink-0"
                  />
                )}

                {logoDisplay !== "logo-only" && (
                  <div className="min-w-0 text-left">
                    <div className="flex items-center gap-1.5">
                      {showStatusDot && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      )}
                      <h2
                        style={{ color: headerTextColor }}
                        className={cn(
                          "font-semibold tracking-tight text-[15px] sm:text-[16px] truncate",
                          !headerTextColor &&
                            (isDark ? "text-white" : "text-neutral-900")
                        )}
                      >
                        {titleText}
                      </h2>
                    </div>
                    {subtitleText && (
                      <p className="text-[11px] opacity-75 truncate leading-tight">
                        {subtitleText}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Header Action Buttons in configured order */}
        <div
          style={{ color: headerTextColor }}
          className={cn(
            "flex items-center gap-1 shrink-0",
            isCentered && "absolute right-4 top-1/2 -translate-y-1/2",
            !headerTextColor && "text-[#8C919D]"
          )}
        >
          {sortedButtons
            .filter((btn) => btn.enabled)
            .map((btn) => {
              if (btn.id === "newChat") {
                return (
                  <button
                    key="newChat"
                    type="button"
                    onClick={handleNewChat}
                    aria-label="New chat"
                    title="New chat"
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400",
                      device === "mobile" &&
                        "min-h-[44px] min-w-[44px] flex items-center justify-center",
                      headerTextColor
                        ? isDark
                          ? "hover:bg-white/10"
                          : "hover:bg-black/10"
                        : isDark
                        ? "hover:bg-white/10 hover:text-white"
                        : "hover:bg-neutral-100 hover:text-[#1F1F1F]"
                    )}
                  >
                    <SquarePen className="h-4 w-4 stroke-[2]" />
                  </button>
                );
              }

              if (btn.id === "history") {
                return (
                  <button
                    key="history"
                    type="button"
                    onClick={() => setShowHistory((prev) => !prev)}
                    aria-label="Chat history"
                    title={showHistory ? "Back to chat" : "Chat history"}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400",
                      device === "mobile" &&
                        "min-h-[44px] min-w-[44px] flex items-center justify-center",
                      showHistory
                        ? isDark
                          ? "bg-white/15 text-white"
                          : "bg-black/10 text-[#1F1F1F]"
                        : headerTextColor
                        ? isDark
                          ? "hover:bg-white/10"
                          : "hover:bg-black/10"
                        : isDark
                        ? "hover:bg-white/10 hover:text-white"
                        : "hover:bg-neutral-100 hover:text-[#1F1F1F]"
                    )}
                  >
                    <History className="h-4 w-4 stroke-[2]" />
                  </button>
                );
              }

              if (btn.id === "expand") {
                return (
                  <button
                    key="expand"
                    type="button"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
                    title={isExpanded ? "Collapse chat" : "Expand chat"}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400",
                      device === "mobile" &&
                        "min-h-[44px] min-w-[44px] flex items-center justify-center",
                      headerTextColor
                        ? isDark
                          ? "hover:bg-white/10"
                          : "hover:bg-black/10"
                        : isDark
                        ? "hover:bg-white/10 hover:text-white"
                        : "hover:bg-neutral-100 hover:text-[#1F1F1F]"
                    )}
                  >
                    {isExpanded ? (
                      <Minimize2 className="h-4 w-4 stroke-[2]" />
                    ) : (
                      <Maximize2 className="h-4 w-4 stroke-[2]" />
                    )}
                  </button>
                );
              }

              if (btn.id === "close") {
                return (
                  <button
                    key="close"
                    type="button"
                    onClick={config.launcher?.enabled ? () => setIsChatOpen(false) : handleNewChat}
                    aria-label={config.launcher?.enabled ? "Close chat" : "Reset chat"}
                    title={config.launcher?.enabled ? "Close chat" : "Reset chat"}
                    className={cn(
                      "p-1.5 rounded-lg transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-slate-400",
                      device === "mobile" &&
                        "min-h-[44px] min-w-[44px] flex items-center justify-center",
                      headerTextColor
                        ? isDark
                          ? "hover:bg-white/10"
                          : "hover:bg-black/10"
                        : isDark
                        ? "hover:bg-white/10 hover:text-white"
                        : "hover:bg-neutral-100 hover:text-[#1F1F1F]"
                    )}
                  >
                    <X className="h-4 w-4 stroke-[2]" />
                  </button>
                );
              }

              return null;
            })}
        </div>
      </div>

      {/* History Drawer View */}
      {showHistory && (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-1 builder-scrollbar select-none animate-in fade-in duration-150">
          <button
            type="button"
            onClick={handleNewChat}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-[10px] rounded-[10px] text-[15px] leading-[23px] font-normal transition-colors cursor-pointer text-left",
              isDark
                ? "text-white hover:bg-white/[0.05]"
                : "text-[#1F1F1F] hover:bg-black/[0.04]"
            )}
          >
            <SquarePen className="h-[18px] w-[18px] shrink-0 stroke-[2] opacity-90" />
            <span>New chat</span>
          </button>

          {SAMPLE_HISTORY_7_DAYS.length > 0 && (
            <div className="pt-1">
              <div className="text-[11px] leading-[17px] font-semibold text-[#afafaf] px-3 mt-3 mb-1">
                Last 7 days
              </div>
              <div className="space-y-0.5">
                {SAMPLE_HISTORY_7_DAYS.map((item) => {
                  const isSelected = activeHistoryId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectHistory(item)}
                      className={cn(
                        "w-full px-3 py-[10px] rounded-[10px] text-left text-[15px] leading-[23px] transition-colors cursor-pointer block truncate",
                        isSelected
                          ? isDark
                            ? "bg-white/[0.08] text-white font-medium"
                            : "bg-black/[0.06] text-[#1F1F1F] font-medium"
                          : isDark
                          ? "text-white/90 hover:bg-white/[0.05] hover:text-white font-normal"
                          : "text-[#1F1F1F] hover:bg-black/[0.04] font-normal"
                      )}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {SAMPLE_HISTORY_30_DAYS.length > 0 && (
            <div className="pt-1">
              <div className="text-[11px] leading-[17px] font-semibold text-[#afafaf] px-3 mt-3 mb-1">
                Last 30 days
              </div>
              <div className="space-y-0.5">
                {SAMPLE_HISTORY_30_DAYS.map((item) => {
                  const isSelected = activeHistoryId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectHistory(item)}
                      className={cn(
                        "w-full px-3 py-[10px] rounded-[10px] text-left text-[15px] leading-[23px] transition-colors cursor-pointer block truncate",
                        isSelected
                          ? isDark
                            ? "bg-white/[0.08] text-white font-medium"
                            : "bg-black/[0.06] text-[#1F1F1F] font-medium"
                          : isDark
                          ? "text-white/90 hover:bg-white/[0.05] hover:text-white font-normal"
                          : "text-[#1F1F1F] hover:bg-black/[0.04] font-normal"
                      )}
                    >
                      {item.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {SAMPLE_HISTORY_7_DAYS.length === 0 && SAMPLE_HISTORY_30_DAYS.length === 0 && (
            <div className="py-12 flex flex-col items-center justify-center text-center px-4">
              <p className="text-[13.5px] text-[#8C919D]">No chat history yet</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
