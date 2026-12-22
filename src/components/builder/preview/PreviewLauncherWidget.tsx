"use client";

import React from "react";
import {
  Sparkles,
  HelpCircle,
  Mail,
  MessageSquare,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LauncherConfig, WidgetLayoutMode } from "../types";

export function LauncherIcon({ launcher }: { launcher?: LauncherConfig }) {
  if (!launcher) return <MessageSquare className="h-6 w-6 stroke-[2.2] shrink-0" />;

  if (launcher.icon?.type === "custom" && launcher.icon?.customUrl) {
    return (
      <img
        src={launcher.icon.customUrl}
        alt="Launcher icon"
        className={cn(
          "object-contain pointer-events-none select-none",
          launcher.size === "small" ? "w-5 h-5" : launcher.size === "large" ? "w-8 h-8" : "w-6 h-6"
        )}
      />
    );
  }

  const iconClass = cn(
    launcher.size === "small" ? "h-5 w-5" : launcher.size === "large" ? "h-7 w-7" : "h-6 w-6",
    "stroke-[2.2] shrink-0"
  );

  switch (launcher.icon?.preset) {
    case "sparkle":
      return <Sparkles className={iconClass} />;
    case "help":
      return <HelpCircle className={iconClass} />;
    case "message":
      return <Mail className={iconClass} />;
    case "chat":
    default:
      return <MessageSquare className={iconClass} />;
  }
}

interface PreviewLauncherWidgetProps {
  launcher: LauncherConfig;
  layout?: WidgetLayoutMode;
  isChatOpen: boolean;
  setIsChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLabelDismissed: boolean;
  setIsLabelDismissed: (dismissed: boolean) => void;
  isDark: boolean;
}

export function PreviewLauncherWidget({
  launcher,
  layout = "classic",
  isChatOpen,
  setIsChatOpen,
  isLabelDismissed,
  setIsLabelDismissed,
  isDark,
}: PreviewLauncherWidgetProps) {
  if (!launcher?.enabled) return null;

  const rawX = launcher.offset?.x ?? 24;
  const rawY = launcher.offset?.y ?? 24;
  const safeOffsetX = Math.max(36, rawX + 12);
  const safeOffsetY = Math.max(28, rawY + 4);

  return (
    <div
      style={{
        bottom: `${safeOffsetY}px`,
        [launcher.position === "bottom-left" ? "left" : "right"]: `${safeOffsetX}px`,
      }}
      className={cn(
        "absolute z-40 flex items-center gap-3 select-none transition-all duration-300",
        launcher.position === "bottom-left" ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Proactive Greeting / Label Bubble */}
      {launcher.label?.enabled && !isLabelDismissed && !isChatOpen && (
        <div
          style={{
            boxShadow: "0 8px 24px -4px rgba(0, 0, 0, 0.15), 0 2px 6px -1px rgba(0, 0, 0, 0.08)",
          }}
          className={cn(
            "bg-white text-[#1F1F1F] text-xs font-medium px-3.5 py-2 rounded-2xl border border-black/5 flex items-center gap-2 whitespace-nowrap animate-in fade-in duration-200",
            isDark && "bg-[#1E222A] text-white border-white/10"
          )}
        >
          <span>{launcher.label.text || "Chat with us"}</span>
          {launcher.label.dismissible && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLabelDismissed(true);
              }}
              className="text-neutral-400 hover:text-neutral-600 transition-colors p-0.5 cursor-pointer"
              title="Dismiss"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      )}

      {/* Launcher Trigger Button */}
      <div className="relative">
        <button
          type="button"
          data-testid="launcher-preview-button"
          onClick={() => setIsChatOpen((prev) => !prev)}
          style={{
            backgroundColor: launcher.backgroundColor || "#111827",
            color: launcher.iconColor || "#FFFFFF",
            boxShadow: "0 10px 28px -4px rgba(0, 0, 0, 0.28), 0 4px 12px -2px rgba(0, 0, 0, 0.12)",
          }}
          title={isChatOpen ? (layout === "messenger" ? "Close messenger" : "Close chat") : "Open chat"}
          aria-label={isChatOpen ? (layout === "messenger" ? "Close messenger" : "Close chat") : "Open chat"}
          className={cn(
            "flex items-center justify-center transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 group",
            // Shape
            launcher.shape === "circle" && "rounded-full",
            launcher.shape === "rounded" && "rounded-2xl",
            launcher.shape === "pill" && "rounded-full px-5 py-3 gap-2.5",
            // Size for circle / rounded
            launcher.shape !== "pill" && {
              "w-11 h-11": launcher.size === "small",
              "w-14 h-14": launcher.size === "medium" || !launcher.size,
              "w-16 h-16": launcher.size === "large",
            },
            // Size for pill
            launcher.shape === "pill" && {
              "h-10 px-4 text-xs font-medium": launcher.size === "small",
              "h-12 px-5 text-sm font-semibold": launcher.size === "medium" || !launcher.size,
              "h-14 px-6 text-base font-semibold": launcher.size === "large",
            },
            // Attention Animation
            launcher.attention === "pulse" && "animate-pulse",
            launcher.attention === "bounce" && "animate-bounce"
          )}
        >
          <LauncherIcon launcher={launcher} />
          {launcher.shape === "pill" && (
            <span className="font-semibold select-none">
              {launcher.label?.text || "Chat with us"}
            </span>
          )}
        </button>

        {/* Notification Badge - only show if badge is explicitly enabled AND label bubble is NOT active */}
        {launcher.badge?.enabled && (!launcher.label?.enabled || isLabelDismissed) && !isChatOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] px-1 items-center justify-center rounded-full bg-rose-500 text-white text-[10px] font-bold shadow-md pointer-events-none animate-in zoom-in duration-150">
            {launcher.badge.count || 1}
          </span>
        )}
      </div>
    </div>
  );
}
