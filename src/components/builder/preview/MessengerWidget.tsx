"use client";

import React, { useState, useRef } from "react";
import {
  Home,
  MessageSquare,
  Newspaper,
  ArrowRight,
  ChevronRight,
  X,
  ExternalLink,
  Loader2,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  BuilderConfig,
  DEFAULT_MESSENGER_CONFIG,
  MessengerTabId,
} from "../types";
import { PreviewHeader, HistoryItem } from "./PreviewHeader";
import { PreviewStartScreen } from "./PreviewStartScreen";
import { PreviewMessages, PreviewMessage } from "./PreviewMessages";
import { PreviewComposer } from "./PreviewComposer";

interface MessengerWidgetProps {
  config: BuilderConfig;
  device: "desktop" | "mobile";
  isCompactWidth?: boolean;
  isDark: boolean;
  isChatDark: boolean;
  effectiveAccent: string;
  tinted: { bg: string; fg: string; text?: string; border?: string } | null;
  shadowXs: { boxShadow: string };
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
  setIsChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  // Chat & history props
  messages: PreviewMessage[];
  isTyping: boolean;
  statusText: string;
  agentName: string;
  inputText: string;
  setInputText: React.Dispatch<React.SetStateAction<string>>;
  handleSendMessage: (e?: React.FormEvent) => void;
  handleSendQuestion: (question: string) => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  handleNewChat: () => void;
  handleRetry: (messageId: string) => void;
  handleSelectHistory: (item: HistoryItem) => void;
  activeHistoryId: string | null;
  historyItems?: HistoryItem[];
  isLoadingHistory?: boolean;
  chatScrollContainerRef: React.RefObject<HTMLDivElement | null>;
  messagesEndRef: React.RefObject<HTMLDivElement | null>;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  singleTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  getDensityClass: () => string;
  getButtonRadiusClass: () => string;
  getColoredGlow: (hexColor: string, alpha?: number) => string;
  getComposerRadiusClass: () => string;
  getFooterBg: () => string | undefined;
  getComposerBg: () => string | undefined;
  getFooterTextColor: () => string;
}

function getTabIcon(icon: MessengerTabId, className = "w-4 h-4") {
  switch (icon) {
    case "messages":
      return <MessageSquare className={className} />;
    case "news":
      return <Newspaper className={className} />;
    case "home":
    default:
      return <Home className={className} />;
  }
}

export function MessengerWidget({
  config,
  device,
  isCompactWidth = false,
  isDark,
  isChatDark,
  effectiveAccent,
  tinted,
  shadowXs,
  isExpanded,
  setIsExpanded,
  setIsChatOpen,
  messages,
  isTyping,
  statusText,
  agentName,
  inputText,
  setInputText,
  handleSendMessage,
  handleSendQuestion,
  handleKeyDown,
  handleNewChat,
  handleRetry,
  handleSelectHistory,
  activeHistoryId,
  historyItems = [],
  isLoadingHistory = false,
  chatScrollContainerRef,
  messagesEndRef,
  textareaRef,
  singleTextareaRef,
  getDensityClass,
  getButtonRadiusClass,
  getColoredGlow,
  getComposerRadiusClass,
  getFooterBg,
  getComposerBg,
  getFooterTextColor,
}: MessengerWidgetProps) {
  const messenger = config.messenger || DEFAULT_MESSENGER_CONFIG;
  const enabledTabs = [...(messenger.tabs || DEFAULT_MESSENGER_CONFIG.tabs)]
    .filter((t) => t.enabled)
    .sort((a, b) => a.order - b.order);

  const [prevDefaultTab, setPrevDefaultTab] = useState(messenger.defaultTab);
  const [selectedTab, setActiveTab] = useState<MessengerTabId>(messenger.defaultTab || "home");
  if (prevDefaultTab !== messenger.defaultTab) {
    setPrevDefaultTab(messenger.defaultTab);
    setActiveTab(messenger.defaultTab || "home");
  }
  const activeTab =
    enabledTabs.length > 0 && !enabledTabs.some((t) => t.id === selectedTab)
      ? enabledTabs[0].id
      : selectedTab;

  const [inChat, setInChat] = useState(false);
  const [showHeaderHistory, setShowHeaderHistory] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleCloseWidget = () => {
    if (config.launcher?.enabled) {
      setIsChatOpen(false);
    } else {
      setInChat(false);
      setActiveTab(messenger.defaultTab || "home");
    }
  };

  const openNewChatScreen = () => {
    handleNewChat();
    setShowHeaderHistory(false);
    setInChat(true);
  };

  const openHistoryConversation = (item: HistoryItem) => {
    handleSelectHistory(item);
    setShowHeaderHistory(false);
    setInChat(true);
  };

  const openExternalUrl = (url?: string) => {
    if (!url || !url.trim()) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Chat conversation screen (reuses existing chat components + header with Back arrow)
  if (inChat) {
    return (
      <>
        <PreviewHeader
          config={config}
          header={config.header}
          device={device}
          isDark={isDark}
          showHistory={showHeaderHistory}
          setShowHistory={setShowHeaderHistory}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          setIsChatOpen={setIsChatOpen}
          handleNewChat={handleNewChat}
          handleSelectHistory={openHistoryConversation}
          activeHistoryId={activeHistoryId}
          tinted={tinted}
        />

        {!showHeaderHistory && (
          <>
            <div
              ref={chatScrollContainerRef}
              className={cn(
                "flex-1 overflow-y-auto leading-relaxed scroll-smooth flex flex-col",
                isDark ? "builder-scrollbar-dark" : "builder-scrollbar",
                getDensityClass()
              )}
            >
              <PreviewStartScreen
                config={config}
                isDark={isDark}
                isChatDark={isChatDark}
                messagesLength={messages.length}
                handleSendQuestion={handleSendQuestion}
                getButtonRadiusClass={getButtonRadiusClass}
                shadowXs={shadowXs}
                getColoredGlow={getColoredGlow}
              />

              <PreviewMessages
                messages={messages}
                config={config}
                isDark={isDark}
                effectiveAccent={effectiveAccent}
                tinted={tinted}
                isTyping={isTyping}
                messagesEndRef={messagesEndRef}
                onRetry={handleRetry}
                statusText={statusText}
              />
            </div>

            <PreviewComposer
              config={config}
              inputText={inputText}
              setInputText={setInputText}
              handleSendMessage={handleSendMessage}
              handleKeyDown={handleKeyDown}
              textareaRef={textareaRef}
              singleTextareaRef={singleTextareaRef}
              isDark={isDark}
              effectiveAccent={effectiveAccent}
              tinted={tinted}
              shadowXs={shadowXs}
              getComposerRadiusClass={getComposerRadiusClass}
              getFooterBg={getFooterBg}
              getComposerBg={getComposerBg}
              getFooterTextColor={getFooterTextColor}
            />
          </>
        )}
      </>
    );
  }

  const hero = messenger.home?.hero || DEFAULT_MESSENGER_CONFIG.home.hero;
  const heroBg = hero.background || DEFAULT_MESSENGER_CONFIG.home.hero.background;
  const heroStyle: React.CSSProperties =
    heroBg.type === "image" && heroBg.image
      ? {
          backgroundImage: `url(${heroBg.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : heroBg.type === "solid"
      ? { backgroundColor: heroBg.color || heroBg.from || "#111827" }
      : {
          backgroundImage: `linear-gradient(${heroBg.angle ?? 135}deg, ${heroBg.from || "#111827"}, ${heroBg.to || "#4F46E5"})`,
        };

  const hasCustomSurface = Boolean(config.customSurfaceColors || tinted);
  const contentFadeColor =
    config.customSurfaceColors && config.surfaceBgType === "gradient"
      ? "transparent"
      : config.customSurfaceColors && config.surfaceBgColor
      ? config.surfaceBgColor
      : tinted
      ? tinted.bg
      : isDark
      ? "#111318"
      : "#F9FAFB";

  const cardSurfaceBg =
    config.customSurfaceColors && config.surfaceFgColor
      ? config.surfaceFgColor
      : tinted
      ? tinted.fg
      : undefined;

  const cardSurfaceStyle: React.CSSProperties = {
    ...(cardSurfaceBg ? { backgroundColor: cardSurfaceBg } : {}),
    ...(tinted?.border ? { borderColor: tinted.border } : {}),
  };

  const surfaceTextStyle: React.CSSProperties =
    config.surfaceTextColorEnabled && config.surfaceTextColor
      ? { color: config.surfaceTextColor }
      : {};

  const isCompactHero = device === "mobile" || isCompactWidth;

  const sortedBlocks = [...(messenger.home?.blocks || [])]
    .filter((b) => b.enabled)
    .sort((a, b) => a.order - b.order);

  const newsItems = messenger.news?.items || [];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = enabledTabs.length;
    if (total === 0) return;
    let nextIdx = -1;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % total;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + total) % total;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = total - 1;

    if (nextIdx !== -1) {
      e.preventDefault();
      const targetTab = enabledTabs[nextIdx];
      if (targetTab) {
        setActiveTab(targetTab.id);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  return (
    <div
      style={surfaceTextStyle}
      className={cn(
        "flex-1 flex flex-col min-h-0 overflow-hidden",
        hasCustomSurface
          ? "bg-transparent"
          : isDark
          ? "bg-[#111318]"
          : "bg-[#F9FAFB]",
        !(config.surfaceTextColorEnabled && config.surfaceTextColor) &&
          (isDark ? "text-[#E4E6EB]" : "text-[#111827]")
      )}
    >
      {/* Active Tab Body */}
      <div
        role="tabpanel"
        aria-label={activeTab}
        className={cn(
          "flex-1 overflow-y-auto min-h-0 flex flex-col",
          isDark ? "builder-scrollbar-dark" : "builder-scrollbar"
        )}
      >
        {activeTab === "home" && (
          <div className="flex-1 flex flex-col">
            {/* Hero Banner */}
            <div
              style={{
                ...heroStyle,
                color: hero.textColor || "#FFFFFF",
              }}
              className={cn(
                "relative px-5 pt-4 pb-10 flex flex-col justify-between shrink-0 overflow-hidden",
                isCompactHero ? "min-h-[160px]" : "min-h-[210px]"
              )}
            >
              {/* Optional Dark Overlay for contrast */}
              {hero.darkOverlay && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/45 pointer-events-none"
                />
              )}

              {/* Bottom Fade into Content Area */}
              <div
                aria-hidden="true"
                style={{
                  background: `linear-gradient(to bottom, transparent 0%, ${contentFadeColor} 100%)`,
                }}
                className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
              />

              {/* Top Row: Logo (left) & Close button (right) */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center min-w-0">
                  {hero.logo ? (
                    <img
                      src={hero.logo}
                      alt="Brand logo"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-8 w-8 rounded-lg object-contain bg-white/10 p-0.5 shrink-0"
                    />
                  ) : (
                    <div className="h-8" />
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleCloseWidget}
                  aria-label="Close chat"
                  title="Close chat"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 shrink-0"
                >
                  <X className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>

              {/* Hero Greeting & Title */}
              <div className="relative z-10 mt-4 space-y-1">
                {hero.greeting && (
                  <p className="text-[15px] font-medium opacity-80 leading-snug break-words">
                    {hero.greeting}
                  </p>
                )}
                {hero.title && (
                  <h2 className="text-[22px] sm:text-[24px] font-bold tracking-tight leading-tight break-words">
                    {hero.title}
                  </h2>
                )}
              </div>
            </div>

            {/* Overlapping Home Blocks */}
            <div className="-mt-6 relative z-10 px-4 pb-5 space-y-3">
              {sortedBlocks.map((block) => {
                const cardClass = cn(
                  "rounded-xl border transition-all",
                  isDark
                    ? "bg-[#1B1E24] border-white/10 text-white shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                    : "bg-white border-black/[0.06] text-[#111827] shadow-[0_4px_16px_rgba(16,24,40,0.06)]"
                );

                if (block.type === "askCard") {
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={openNewChatScreen}
                      style={cardSurfaceStyle}
                      className={cn(
                        cardClass,
                        "w-full p-4 flex items-center justify-between gap-3 text-left hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-[14px] font-semibold leading-snug truncate"
                          style={block.config.titleColor ? { color: block.config.titleColor } : undefined}
                        >
                          {block.config.title || "Send us a message"}
                        </p>
                        {block.config.subtitle && (
                          <p
                            className={cn(
                              "text-[12.5px] mt-0.5 truncate",
                              !block.config.subtitleColor &&
                                (isDark ? "text-white/65" : "text-[#6B7280]")
                            )}
                            style={
                              block.config.subtitleColor
                                ? { color: block.config.subtitleColor }
                                : undefined
                            }
                          >
                            {block.config.subtitle}
                          </p>
                        )}
                      </div>
                      <span
                        style={{ color: block.config.buttonColor || effectiveAccent }}
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-current/10"
                      >
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                      </span>
                    </button>
                  );
                }

                if (block.type === "imageCard") {
                  const hasUrl = Boolean(block.config.url?.trim());
                  return (
                    <div
                      key={block.id}
                      style={cardSurfaceStyle}
                      className={cn(cardClass, "overflow-hidden")}
                    >
                      <button
                        type="button"
                        onClick={() => openExternalUrl(block.config.url)}
                        disabled={!hasUrl}
                        className={cn(
                          "w-full text-left block focus:outline-none focus-visible:ring-2",
                          hasUrl ? "cursor-pointer" : "cursor-default"
                        )}
                      >
                        {block.config.image ? (
                          <img
                            src={block.config.image}
                            alt={block.config.title || "Featured image"}
                            className="w-full h-36 object-cover"
                          />
                        ) : (
                          <div
                            className={cn(
                              "w-full h-28 flex items-center justify-center text-xs",
                              isDark ? "bg-white/5 text-white/40" : "bg-[#F3F4F6] text-[#9CA3AF]"
                            )}
                          >
                            No image set
                          </div>
                        )}
                        {block.config.title && (
                          <div className="p-3.5 flex items-center justify-between gap-2">
                            <span className="text-[13.5px] font-semibold truncate">
                              {block.config.title}
                            </span>
                            {hasUrl && <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />}
                          </div>
                        )}
                      </button>
                    </div>
                  );
                }

                if (block.type === "linkList") {
                  const links = block.config.links || [];
                  return (
                    <div key={block.id} style={cardSurfaceStyle} className={cn(cardClass, "p-2")}>
                      {block.config.title && (
                        <p
                          className={cn(
                            "px-2.5 pt-1.5 pb-1 text-[11.5px] font-semibold uppercase tracking-wide",
                            isDark ? "text-white/50" : "text-[#6B7280]"
                          )}
                        >
                          {block.config.title}
                        </p>
                      )}
                      {links.length === 0 ? (
                        <p className="px-2.5 py-2 text-xs opacity-60">No links added yet.</p>
                      ) : (
                        <div className="divide-y divide-black/[0.05] dark:divide-white/10">
                          {links.map((link) => (
                            <button
                              key={link.id}
                              type="button"
                              onClick={() => openExternalUrl(link.url)}
                              className={cn(
                                "w-full px-2.5 py-2.5 flex items-center justify-between gap-2 text-left rounded-lg text-[13.5px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",
                                isDark ? "hover:bg-white/5" : "hover:bg-[#F9FAFB]"
                              )}
                            >
                              <span className="truncate">{link.label || link.url}</span>
                              <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                if (block.type === "newsFeed") {
                  const limit = block.config.maxItems ?? 2;
                  const latest = newsItems.slice(0, limit);
                  return (
                    <div key={block.id} style={cardSurfaceStyle} className={cn(cardClass, "p-3.5 space-y-2.5")}>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[13px] font-semibold"
                          style={block.config.titleColor ? { color: block.config.titleColor } : undefined}
                        >
                          {block.config.title || "Latest updates"}
                        </span>
                        {enabledTabs.some((t) => t.id === "news") && (
                          <button
                            type="button"
                            onClick={() => setActiveTab("news")}
                            className="text-[11.5px] font-medium hover:underline cursor-pointer"
                            style={{ color: block.config.actionColor || effectiveAccent }}
                          >
                            View all
                          </button>
                        )}
                      </div>

                      {latest.length === 0 ? (
                        <p className="text-xs opacity-60">No news items yet.</p>
                      ) : (
                        <div className="space-y-2">
                          {latest.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() =>
                                item.url
                                  ? openExternalUrl(item.url)
                                  : setActiveTab("news")
                              }
                              className={cn(
                                "w-full p-2.5 rounded-lg border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",
                                isDark
                                  ? "border-white/10 hover:bg-white/5"
                                  : "border-black/[0.06] hover:bg-[#F9FAFB]"
                              )}
                            >
                              <p className="text-[13px] font-medium leading-snug line-clamp-1">
                                {item.title}
                              </p>
                              {item.description && (
                                <p
                                  className={cn(
                                    "text-[12px] mt-0.5 line-clamp-2",
                                    isDark ? "text-white/60" : "text-[#6B7280]"
                                  )}
                                >
                                  {item.description}
                                </p>
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return null;
              })}
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div className="flex-1 flex flex-col">
            <div
              style={cardSurfaceStyle}
              className={cn(
                "h-[54px] px-4 flex items-center justify-between border-b shrink-0",
                !cardSurfaceBg && (isDark ? "border-white/10 bg-[#111318]" : "border-black/[0.06] bg-white"),
                cardSurfaceBg && (isDark ? "border-white/10" : "border-black/[0.06]")
              )}
            >
              <h2 className="text-[15.5px] font-semibold">Messages</h2>
              <button
                type="button"
                onClick={handleCloseWidget}
                aria-label="Close chat"
                title="Close chat"
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                )}
              >
                <X className="w-4 h-4 stroke-[2]" />
              </button>
            </div>

            <div className="flex-1 p-4 space-y-3">
              {isLoadingHistory ? (
                <div className="py-12 flex items-center justify-center">
                  <Loader2 className="w-5 h-5 animate-spin opacity-60" />
                </div>
              ) : historyItems.length === 0 ? (
                <div className="py-12 px-4 flex flex-col items-center justify-center text-center space-y-2">
                  <MessageSquare className="w-8 h-8 opacity-35 mb-1" />
                  <p className="text-[14.5px] font-semibold">
                    {messenger.messages?.emptyTitle || "No conversations yet"}
                  </p>
                  <p
                    className={cn(
                      "text-[13px] max-w-[240px]",
                      isDark ? "text-white/60" : "text-[#6B7280]"
                    )}
                  >
                    {messenger.messages?.emptyText || "Start a new chat and ask us anything."}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {historyItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openHistoryConversation(item)}
                      style={cardSurfaceStyle}
                      className={cn(
                        "w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",
                        isDark
                          ? "bg-[#1B1E24] border-white/10 hover:bg-white/5"
                          : "bg-white border-black/[0.06] hover:bg-[#F9FAFB]"
                      )}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[13.5px] font-medium truncate">
                          {item.title || "Conversation"}
                        </p>
                        {item.messages?.[item.messages.length - 1]?.text && (
                          <p
                            className={cn(
                              "text-[12px] truncate mt-0.5",
                              isDark ? "text-white/55" : "text-[#6B7280]"
                            )}
                          >
                            {item.messages[item.messages.length - 1].text}
                          </p>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-50 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {messenger.messages?.showNewChatButton !== false && (
              <div className="p-4 pt-0 flex justify-center">
                <button
                  type="button"
                  onClick={openNewChatScreen}
                  style={{
                    backgroundColor: messenger.messages?.newChatButtonBgColor || effectiveAccent,
                    color: messenger.messages?.newChatButtonTextColor || "#FFFFFF",
                  }}
                  className={cn(
                    "px-4 py-2.5 text-[13px] font-semibold shadow-md hover:opacity-95 transition-opacity flex items-center gap-1.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                    messenger.messages?.newChatButtonRadius === "square"
                      ? "rounded-md"
                      : messenger.messages?.newChatButtonRadius === "rounded"
                      ? "rounded-xl"
                      : "rounded-full"
                  )}
                >
                  <Plus className="w-4 h-4 stroke-[2.2]" />
                  <span>{messenger.messages?.newChatButtonText || "Start new chat"}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "news" && (
          <div className="flex-1 flex flex-col">
            <div
              style={cardSurfaceStyle}
              className={cn(
                "h-[54px] px-4 flex items-center justify-between border-b shrink-0",
                !cardSurfaceBg && (isDark ? "border-white/10 bg-[#111318]" : "border-black/[0.06] bg-white"),
                cardSurfaceBg && (isDark ? "border-white/10" : "border-black/[0.06]")
              )}
            >
              <h2 className="text-[15.5px] font-semibold">News</h2>
              <button
                type="button"
                onClick={handleCloseWidget}
                aria-label="Close chat"
                title="Close chat"
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2",
                  isDark ? "hover:bg-white/10" : "hover:bg-black/5"
                )}
              >
                <X className="w-4 h-4 stroke-[2]" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {newsItems.length === 0 ? (
                <div className="py-12 text-center text-[13px] opacity-60">
                  No news items yet.
                </div>
              ) : (
                newsItems.map((item) => (
                  <div
                    key={item.id}
                    style={cardSurfaceStyle}
                    className={cn(
                      "rounded-xl border overflow-hidden transition-shadow",
                      isDark
                        ? "bg-[#1B1E24] border-white/10"
                        : "bg-white border-black/[0.06] shadow-[0_2px_10px_rgba(16,24,40,0.05)]"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => openExternalUrl(item.url)}
                      disabled={!item.url?.trim()}
                      className={cn(
                        "w-full text-left block focus:outline-none focus-visible:ring-2",
                        item.url?.trim() ? "cursor-pointer" : "cursor-default"
                      )}
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-36 object-cover"
                        />
                      )}
                      <div className="p-3.5 space-y-1">
                        {item.date && (
                          <span
                            className={cn(
                              "text-[11px] font-medium block",
                              isDark ? "text-white/50" : "text-[#6B7280]"
                            )}
                          >
                            {item.date}
                          </span>
                        )}
                        <h3 className="text-[14px] font-semibold leading-snug">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p
                            className={cn(
                              "text-[12.5px] leading-relaxed",
                              isDark ? "text-white/65" : "text-[#6B7280]"
                            )}
                          >
                            {item.description}
                          </p>
                        )}
                      </div>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Tab Bar (hidden if < 2 enabled tabs) */}
      {enabledTabs.length >= 2 && (
        <div
          role="tablist"
          aria-label="Messenger navigation"
          style={{
            backgroundColor:
              cardSurfaceBg && (!messenger.tabBar?.background || messenger.tabBar.background === "#FFFFFF")
                ? cardSurfaceBg
                : messenger.tabBar?.background || (isDark ? "#181B20" : "#FFFFFF"),
            ...(tinted?.border ? { borderColor: tinted.border } : {}),
          }}
          className={cn(
            "h-[56px] border-t flex items-center justify-around px-2 shrink-0",
            isDark ? "border-white/10" : "border-black/[0.08]"
          )}
        >
          {enabledTabs.map((tab, idx) => {
            const isSelected = activeTab === tab.id;
            const tabColor = isSelected
              ? messenger.tabBar?.activeColor || "#111827"
              : messenger.tabBar?.inactiveColor || "#6B7280";

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={tab.label}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                style={{ color: tabColor }}
                className="flex-1 h-full flex flex-col items-center justify-center gap-1 rounded-lg cursor-pointer transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
              >
                {getTabIcon(tab.icon, "w-[18px] h-[18px] stroke-[2]")}
                {messenger.tabBar?.showLabels !== false && (
                  <span
                    className={cn(
                      "text-[11px] leading-none truncate max-w-[84px]",
                      isSelected ? "font-bold" : "font-medium"
                    )}
                  >
                    {tab.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
