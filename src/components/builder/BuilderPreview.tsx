"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { BuilderConfig, DEFAULT_LAUNCHER_CONFIG } from "./types";
import { CHATKIT_TOKENS } from "./theme";
import { PreviewHeader, HistoryItem } from "./preview/PreviewHeader";
import { PreviewStartScreen } from "./preview/PreviewStartScreen";
import { PreviewMessages, PreviewMessage } from "./preview/PreviewMessages";
import { PreviewComposer } from "./preview/PreviewComposer";
import { PreviewLauncherWidget, LauncherIcon } from "./preview/PreviewLauncherWidget";
import { MessengerWidget } from "./preview/MessengerWidget";

interface BuilderPreviewProps {
  config: BuilderConfig;
  agentName?: string;
  initialDevice?: "desktop" | "mobile";
  agentId?: string;
}

export function BuilderPreview({
  config,
  agentName = "Chatbot",
  initialDevice = "desktop",
  agentId,
}: BuilderPreviewProps) {
  const [messages, setMessages] = useState<PreviewMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [statusText, setStatusText] = useState<string>("Thinking...");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeHistoryId, setActiveHistoryId] = useState<string>("");

  // Device state
  const [device, setDevice] = useState<"desktop" | "mobile">(initialDevice);
  const [isExpanded, setIsExpanded] = useState(false);

  // Label dismissal state
  const [isLabelDismissed, setIsLabelDismissed] = useState(false);

  // Launcher active state: chat is open by default for designing in the preview.
  const [isChatOpen, setIsChatOpen] = useState(true);

  useEffect(() => {
    setIsLabelDismissed(false);
  }, [config.launcher?.label?.text, config.launcher?.label?.enabled]);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const singleTextareaRef = useRef<HTMLTextAreaElement>(null);
  const chatScrollContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    if (messagesEndRef.current && typeof messagesEndRef.current.scrollIntoView === "function") {
      messagesEndRef.current.scrollIntoView({ behavior, block: "end" });
    } else if (chatScrollContainerRef.current && typeof chatScrollContainerRef.current.scrollTo === "function") {
      chatScrollContainerRef.current.scrollTo({
        top: chatScrollContainerRef.current.scrollHeight,
        behavior,
      });
    }
  };

  useEffect(() => {
    scrollToBottom("smooth");
    const timer = setTimeout(() => {
      scrollToBottom("smooth");
    }, 80);
    return () => clearTimeout(timer);
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const el = textareaRef.current || singleTextareaRef.current;
    if (el) {
      if (!inputText) {
        el.style.height = "auto";
        el.style.overflowY = "hidden";
        return;
      }
      el.style.height = "0px";
      const scrollHeight = el.scrollHeight;
      if (scrollHeight > 160) {
        el.style.height = "160px";
        el.style.overflowY = "auto";
      } else {
        el.style.height = `${Math.max(24, scrollHeight)}px`;
        el.style.overflowY = "hidden";
      }
    }
  }, [inputText]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Dynamic Card Dimensions
  const [cardWidth, setCardWidth] = useState(440);
  const [cardHeight, setCardHeight] = useState(500);
  const [isResizing, setIsResizing] = useState(false);
  const [activeHandle, setActiveHandle] = useState<
    "left" | "right" | "bottom" | "corner" | null
  >(null);

  const isDark = config.colorScheme === "dark";

  const getSmartBotReply = (question: string) => {
    const q = question.toLowerCase();
    if (q.includes("website") || q.includes("build") || q.includes("description")) {
      return "I can help you build and deploy a modern website from your description! Tell me about the design style, sections, and features you'd like to include.";
    }
    if (q.includes("expert") || q.includes("business") || q.includes("ai")) {
      return "Our AI experts are tailored to automate customer inquiries, streamline sales pipelines, and handle routine business tasks 24/7. What specific tasks would you like to automate?";
    }
    if (q.includes("compare") || q.includes("options")) {
      return "We offer flexible tiers from Starter to Pro and Enterprise. You can compare features like custom chatbot styling, advanced analytics, and custom integrations.";
    }
    if (q.includes("subscription") || q.includes("plan")) {
      return "To change your subscription plan, navigate to Settings > Billing > Plans. You can upgrade or downgrade your tier anytime, and changes take effect immediately.";
    }
    if (q.includes("billing") || q.includes("invoice") || q.includes("payment")) {
      return "You can update your billing details and payment methods under Settings > Billing. Invoices can also be downloaded directly from that page.";
    }
    if (q.includes("cancellation") || q.includes("cancel")) {
      return "Our cancellation policy allows workspace admins to cancel anytime from the Billing tab. Your workspace remains fully active until the end of your billing cycle.";
    }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hello! How can I assist you with your chatbot and workspace today?";
    }
    return `I've received your request: "${question}". Let me know if you'd like more details or if you have any questions!`;
  };

  const handleNewChat = () => {
    abortRef.current?.abort();
    setMessages([]);
    setInputText("");
    setIsTyping(false);
    setActiveHistoryId("");
    setShowHistory(false);
    setSessionId(null);
  };

  const handleSelectHistory = (item: HistoryItem) => {
    abortRef.current?.abort();
    setActiveHistoryId(item.id);
    setMessages(item.messages);
    setShowHistory(false);
    setSessionId(null);
  };

  const executeStreamingChat = useCallback(
    async (userMsg: string) => {
      if (!userMsg.trim()) return;

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const userMsgId = `u-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const botMsgId = `a-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

      setMessages((prev) => [
        ...prev,
        {
          id: userMsgId,
          role: "user",
          text: userMsg,
        },
      ]);
      setIsTyping(true);
      setStatusText("Thinking...");

      const delayMs = Math.round((config.responseDelay ?? 1) * 1000);
      setTimeout(() => {
        if (controller.signal.aborted) return;
        const reply = getSmartBotReply(userMsg);
        setMessages((prev) => [
          ...prev,
          {
            id: botMsgId,
            role: "assistant",
            text: reply,
            hasThinking: config.responseIndicator === "thinking",
          },
        ]);
        setIsTyping(false);
      }, delayMs);
    },
    [config.responseDelay, config.responseIndicator]
  );

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText.trim();
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.overflowY = "hidden";
    }
    if (singleTextareaRef.current) {
      singleTextareaRef.current.style.height = "auto";
      singleTextareaRef.current.style.overflowY = "hidden";
    }
    executeStreamingChat(userMsg);
  };

  const handleSendQuestion = (question: string) => {
    executeStreamingChat(question);
  };

  const handleRetry = (messageId: string) => {
    const idx = messages.findIndex((m) => m.id === messageId);
    if (idx === -1) return;
    let userQuery = "";
    for (let i = idx - 1; i >= 0; i--) {
      if (messages[i].role === "user") {
        userQuery = messages[i].text;
        break;
      }
    }
    if (!userQuery) return;
    setMessages((prev) => prev.filter((m) => m.id !== messageId));
    executeStreamingChat(userQuery);
  };

  // Dynamic Resize Drag Handler
  const handleResizeStart = (
    e: React.MouseEvent | React.TouchEvent,
    direction: "left" | "right" | "bottom" | "corner"
  ) => {
    e.preventDefault();
    setIsResizing(true);
    setActiveHandle(direction);

    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const startX = clientX;
    const startY = clientY;
    const startWidth = cardWidth;
    const startHeight = cardHeight;

    const onMove = (moveEvent: MouseEvent | TouchEvent) => {
      const currentX =
        "touches" in moveEvent
          ? moveEvent.touches[0].clientX
          : moveEvent.clientX;
      const currentY =
        "touches" in moveEvent
          ? moveEvent.touches[0].clientY
          : moveEvent.clientY;

      if (direction === "right") {
        const deltaX = (currentX - startX) * 2;
        const newW = Math.max(320, Math.min(840, startWidth + deltaX));
        setCardWidth(Math.round(newW));
      } else if (direction === "left") {
        const deltaX = (startX - currentX) * 2;
        const newW = Math.max(320, Math.min(840, startWidth + deltaX));
        setCardWidth(Math.round(newW));
      } else if (direction === "bottom") {
        const deltaY = currentY - startY;
        const newH = Math.max(380, Math.min(880, startHeight + deltaY));
        setCardHeight(Math.round(newH));
      } else if (direction === "corner") {
        const deltaX = (currentX - startX) * 2;
        const deltaY = currentY - startY;
        const newW = Math.max(320, Math.min(840, startWidth + deltaX));
        const newH = Math.max(380, Math.min(880, startHeight + deltaY));
        setCardWidth(Math.round(newW));
        setCardHeight(Math.round(newH));
      }
    };

    const onEnd = () => {
      setIsResizing(false);
      setActiveHandle(null);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onEnd);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onEnd);
  };

  // Border radius map matching ChatKit: Pill, Round, Soft, Sharp
  const getRadiusClass = () => {
    switch (config.radius) {
      case "Pill":
        return "rounded-[28px]";
      case "Round":
        return "rounded-[20px]";
      case "Soft":
        return "rounded-[12px]";
      case "Sharp":
        return "rounded-[2px]";
      default:
        return "rounded-[28px]";
    }
  };

  const getComposerRadiusClass = () => {
    switch (config.radius) {
      case "Pill":
        return "rounded-[22px]";
      case "Round":
        return "rounded-[16px]";
      case "Soft":
        return "rounded-[10px]";
      case "Sharp":
        return "rounded-[2px]";
      default:
        return "rounded-[22px]";
    }
  };

  const getButtonRadiusClass = () => {
    switch (config.radius) {
      case "Pill":
        return "rounded-full";
      case "Round":
        return "rounded-xl";
      case "Soft":
        return "rounded-lg";
      case "Sharp":
        return "rounded-[2px]";
      default:
        return "rounded-xl";
    }
  };

  const getDensityClass = () => {
    switch (config.density) {
      case "Compact":
        return "px-3 pt-3 pb-1.5 space-y-2";
      case "Spacious":
        return "px-6 pt-6 pb-2.5 space-y-5";
      case "Normal":
      default:
        return "px-4 pt-4 pb-2 sm:px-5 sm:pt-5 sm:pb-2.5 space-y-3.5";
    }
  };

  // Dynamically load Google Font if a custom font is selected
  useEffect(() => {
    const standard = ["OpenAI Sans", "Inter", "Geist Sans", "Roboto", "System", "Custom", ""];
    if (config.fontFamily && !standard.includes(config.fontFamily)) {
      const fontName = config.fontFamily.trim().replace(/\s+/g, "+");
      const linkId = "custom-google-font";
      let link = document.getElementById(linkId) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement("link");
        link.id = linkId;
        link.rel = "stylesheet";
        document.head.appendChild(link);
      }
      link.href = `https://fonts.googleapis.com/css2?family=${fontName}:wght@400;500;600;700&display=swap`;
    }
  }, [config.fontFamily]);

  const getFontFamilyStyle = () => {
    switch (config.fontFamily) {
      case "Inter":
        return "var(--font-inter), 'Inter', sans-serif";
      case "Geist Sans":
        return "var(--font-geist-sans), 'Geist', sans-serif";
      case "Roboto":
        return "'Roboto', system-ui, sans-serif";
      case "OpenAI Sans":
      case "System":
      case "Custom":
      case "":
        return "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      default:
        return `'${config.fontFamily}', system-ui, -apple-system, sans-serif`;
    }
  };

  const getTintedColors = () => {
    if (!config.tintedGrayscale) return null;
    const hue = config.tintedGrayscaleHue ?? 75;
    const tintVal = config.tintedGrayscaleTint ?? 0;
    const shadeVal = config.tintedGrayscaleShade ?? 0;

    const sat = Math.max(4, Math.min(70, Math.round(24 + tintVal * 0.3)));
    const bgLightness = isDark
      ? Math.max(5, Math.min(24, Math.round(11 - shadeVal * 0.08)))
      : Math.max(72, Math.min(97, Math.round(93 - shadeVal * 0.16)));

    const fgLightness = isDark
      ? Math.min(30, bgLightness + 4)
      : Math.min(99, bgLightness + 4);

    const fgSat = Math.max(3, Math.round(sat * 0.75));

    return {
      bg: `hsl(${hue}, ${sat}%, ${bgLightness}%)`,
      fg: `hsl(${hue}, ${fgSat}%, ${fgLightness}%)`,
      border: `hsl(${hue}, ${sat}%, ${isDark ? bgLightness + 8 : bgLightness - 8}%)`,
    };
  };

  const tinted = getTintedColors();

  const getCardBg = () => {
    if (config.customSurfaceColors) {
      if (config.surfaceBgType === "gradient") {
        const from = config.surfaceBgGradient?.from || "#ffffff";
        const to = config.surfaceBgGradient?.to || "#f3f4f6";
        const angle = config.surfaceBgGradient?.angle ?? 135;
        return `linear-gradient(${angle}deg, ${from}, ${to})`;
      }
      if (config.surfaceBgColor) {
        return config.surfaceBgColor;
      }
    }
    if (tinted) {
      return tinted.bg;
    }
    return undefined;
  };

  const getFooterBg = () => {
    if (config.customSurfaceColors && config.surfaceBgType === "gradient") {
      return "transparent";
    }
    if (config.customSurfaceColors && config.surfaceBgColor) {
      return config.surfaceBgColor;
    }
    if (tinted) {
      return tinted.bg;
    }
    return undefined;
  };

  const getComposerBg = () => {
    if (config.composerBgColorEnabled && config.composerBgColor) {
      return config.composerBgColor;
    }
    if (config.customSurfaceColors && config.surfaceFgColor) {
      return config.surfaceFgColor;
    }
    if (tinted) {
      return tinted.fg;
    }
    return undefined;
  };

  const getLuminance = (color?: string, fallbackIsDark = false): number => {
    if (!color) return fallbackIsDark ? 30 : 240;

    if (color.startsWith("#")) {
      let hex = color.replace("#", "");
      if (hex.length === 3) {
        hex = hex.split("").map((c) => c + c).join("");
      }
      const r = parseInt(hex.substring(0, 2), 16) || 0;
      const g = parseInt(hex.substring(2, 4), 16) || 0;
      const b = parseInt(hex.substring(4, 6), 16) || 0;
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    if (color.startsWith("hsl")) {
      const match = color.match(/hsl\(\s*[\d.]+\s*,\s*[\d.]+%?\s*,\s*([\d.]+)%?\s*\)/i);
      if (match) {
        const lightness = parseFloat(match[1]);
        return (lightness / 100) * 255;
      }
    }

    if (color.startsWith("rgb")) {
      const match = color.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
      if (match) {
        const r = parseFloat(match[1]);
        const g = parseFloat(match[2]);
        const b = parseFloat(match[3]);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
    }

    return fallbackIsDark ? 30 : 240;
  };

  const effectiveFooterBg = getFooterBg() || (isDark ? "#111318" : "#ffffff");
  const isFooterDark = getLuminance(effectiveFooterBg, isDark) < 145;

  const effectiveChatBg =
    (config.customSurfaceColors && config.surfaceBgColor) ||
    getCardBg() ||
    (isDark ? "#111318" : "#ffffff");
  const isChatDark = getLuminance(effectiveChatBg, isDark) < 145;

  const getFooterTextColor = () => {
    return isFooterDark ? "rgba(255, 255, 255, 0.78)" : "rgba(30, 41, 59, 0.72)";
  };

  const getColoredGlow = (hexColor: string, alpha = 0.25) => {
    if (!hexColor || !hexColor.startsWith("#")) {
      return `0 4px 14px 0 rgba(103, 61, 230, ${alpha})`;
    }
    let hex = hexColor.replace("#", "");
    if (hex.length === 3) {
      hex = hex.split("").map((c) => c + c).join("");
    }
    const r = parseInt(hex.substring(0, 2), 16) || 0;
    const g = parseInt(hex.substring(2, 4), 16) || 0;
    const b = parseInt(hex.substring(4, 6), 16) || 0;
    return `0 4px 14px 0 rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const getEffectiveAccentColor = () => {
    if (!config.accentEnabled || !config.accentColor) return undefined;
    const hex = config.accentColor;
    const level = config.accentLevel ?? 1;
    if (level === 1 || !hex.startsWith("#")) return hex;

    let cleanHex = hex.replace("#", "");
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map((c) => c + c).join("");
    }
    const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
    const g = parseInt(cleanHex.substring(2, 4), 16) || 0;
    const b = parseInt(cleanHex.substring(4, 6), 16) || 0;

    const clamp = (val: number) => Math.max(0, Math.min(255, Math.round(val)));
    const multipliers: Record<number, number> = {
      0: 1.25,
      1: 1.0,
      2: 0.88,
      3: 0.76,
      4: 0.65,
    };
    const mult = multipliers[level] ?? 1.0;
    const nr = mult > 1.0 ? clamp(r + (255 - r) * 0.3) : clamp(r * mult);
    const ng = mult > 1.0 ? clamp(g + (255 - g) * 0.3) : clamp(g * mult);
    const nb = mult > 1.0 ? clamp(b + (255 - b) * 0.3) : clamp(b * mult);

    return `rgb(${nr}, ${ng}, ${nb})`;
  };

  const effectiveAccent = getEffectiveAccentColor() || "#673DE6";

  const shadowXs = { boxShadow: CHATKIT_TOKENS.shadows.xs };
  const cardShadow = { boxShadow: CHATKIT_TOKENS.shadows.card2xl };

  const launcher = config.launcher || DEFAULT_LAUNCHER_CONFIG;

  const getOpenAnimationClass = () => {
    switch (config.launcher?.openAnimation) {
      case "slide":
        return "animate-in motion-safe:slide-in-from-bottom-5 fade-in duration-200";
      case "fade":
        return "animate-in fade-in duration-200";
      case "scale":
      default:
        return "animate-in zoom-in-95 fade-in duration-200";
    }
  };

  const isChatVisible = !launcher?.enabled || isChatOpen;

  return (
    <div className="flex-1 min-h-0 min-w-0 h-full flex flex-col bg-[#F9FAFB] relative overflow-hidden select-none">
      {/* Main Preview Area */}
      <div className="flex-1 min-h-0 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto builder-scrollbar relative">
        {isChatVisible ? (
          <div
            className={cn(
              "relative flex items-center justify-center",
              getOpenAnimationClass(),
              device === "mobile" &&
                "w-[380px] h-[680px] max-h-[92vh] rounded-[42px] border-[10px] border-slate-800 shadow-2xl bg-slate-800 flex flex-col ring-1 ring-black/10 overflow-hidden"
            )}
          >
            {/* Mobile Status Bar if in Mobile view */}
            {device === "mobile" && (
              <div className="h-7 bg-slate-800 text-white px-7 flex items-center justify-between text-[11px] font-semibold shrink-0 select-none w-full">
                <span>9:41</span>
                <div className="w-20 h-4 bg-black rounded-b-xl -mt-1 mx-auto" />
                <div className="flex items-center gap-1.5 text-[10px]">
                  <span>5G</span>
                  <div className="w-4 h-2 rounded-xs border border-white p-[1px] flex items-center">
                    <div className="w-full h-full bg-white rounded-2xs" />
                  </div>
                </div>
              </div>
            )}

            {/* Desktop Dimension Indicator & Resize Handles */}
            {device === "desktop" && isResizing && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-neutral-900/85 text-white text-[11px] font-mono tracking-tight pointer-events-none shadow-md backdrop-blur-xs z-30">
                {isExpanded ? "Expanded (720px)" : `${cardWidth} × ${cardHeight}px`}
              </div>
            )}

            {device === "desktop" && !isExpanded && (
              <div
                onMouseDown={(e) => handleResizeStart(e, "left")}
                onTouchStart={(e) => handleResizeStart(e, "left")}
                onDoubleClick={() => setCardWidth(480)}
                title="Drag to resize width (Double-click to reset)"
                className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 w-4 h-16 items-center justify-center cursor-ew-resize group z-20"
              >
                <div
                  style={{
                    backgroundColor:
                      activeHandle === "left"
                        ? "#1F1F1F"
                        : CHATKIT_TOKENS.colors.neutral300,
                  }}
                  className={cn(
                    "rounded-full transition-all duration-150",
                    activeHandle === "left"
                      ? "w-[4px] h-12 ring-2 ring-neutral-400/50"
                      : "w-[3px] h-10 group-hover:w-[4px] group-hover:h-12 group-hover:bg-neutral-600"
                  )}
                />
              </div>
            )}

            {/* Chatbot Card */}
            <div
              style={{
                width:
                  device === "mobile"
                    ? "100%"
                    : isExpanded
                    ? "720px"
                    : `${cardWidth}px`,
                height:
                  device === "mobile"
                    ? "100%"
                    : isExpanded
                    ? "700px"
                    : `${cardHeight}px`,
                maxWidth: device === "mobile" ? "100%" : "92vw",
                maxHeight: device === "mobile" ? "100%" : "88vh",
                fontFamily: getFontFamilyStyle(),
                fontSize: config.fontSize,
                backgroundColor: getCardBg()?.startsWith("linear-gradient")
                  ? undefined
                  : getCardBg(),
                backgroundImage: getCardBg()?.startsWith("linear-gradient")
                  ? getCardBg()
                  : undefined,
                ...(device === "desktop" ? cardShadow : {}),
              }}
              className={cn(
                "flex flex-col overflow-hidden",
                !isResizing && "transition-[width,height] duration-150",
                device === "mobile" ? "rounded-[32px] h-full" : getRadiusClass(),
                isDark ? "bg-[#111318] text-[#E4E6EB]" : "bg-white text-[#1F1F1F]"
              )}
            >
              {config.layout === "messenger" ? (
                <MessengerWidget
                  config={config}
                  device={device}
                  isCompactWidth={device === "mobile" || cardWidth < 480}
                  isDark={isDark}
                  isChatDark={isChatDark}
                  effectiveAccent={effectiveAccent}
                  tinted={tinted}
                  shadowXs={shadowXs}
                  isExpanded={isExpanded}
                  setIsExpanded={setIsExpanded}
                  setIsChatOpen={setIsChatOpen}
                  messages={messages}
                  isTyping={isTyping}
                  statusText={statusText}
                  agentName={agentName}
                  inputText={inputText}
                  setInputText={setInputText}
                  handleSendMessage={handleSendMessage}
                  handleSendQuestion={handleSendQuestion}
                  handleKeyDown={handleKeyDown}
                  handleNewChat={handleNewChat}
                  handleRetry={handleRetry}
                  handleSelectHistory={handleSelectHistory}
                  activeHistoryId={activeHistoryId}
                  chatScrollContainerRef={chatScrollContainerRef}
                  messagesEndRef={messagesEndRef}
                  textareaRef={textareaRef}
                  singleTextareaRef={singleTextareaRef}
                  getDensityClass={getDensityClass}
                  getButtonRadiusClass={getButtonRadiusClass}
                  getColoredGlow={getColoredGlow}
                  getComposerRadiusClass={getComposerRadiusClass}
                  getFooterBg={getFooterBg}
                  getComposerBg={getComposerBg}
                  getFooterTextColor={getFooterTextColor}
                />
              ) : (
                <>
                  {/* Header and Chat History view */}
                  <PreviewHeader
                    config={config}
                    header={config.header}
                    device={device}
                    isDark={isDark}
                    showHistory={showHistory}
                    setShowHistory={setShowHistory}
                    isExpanded={isExpanded}
                    setIsExpanded={setIsExpanded}
                    setIsChatOpen={setIsChatOpen}
                    handleNewChat={handleNewChat}
                    handleSelectHistory={handleSelectHistory}
                    activeHistoryId={activeHistoryId}
                    tinted={tinted}
                  />

                  {!showHistory && (
                    <>
                      {/* Messages Scroll Area */}
                      <div
                        ref={chatScrollContainerRef}
                        className={cn(
                          "flex-1 min-h-0 overflow-y-auto leading-relaxed scroll-smooth flex flex-col",
                          isDark ? "builder-scrollbar-dark" : "builder-scrollbar",
                          getDensityClass()
                        )}
                      >
                        {/* Start Screen (Greeting + Quick Questions) */}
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

                        {/* Chat Messages */}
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

                      {/* Input Composer & Footer */}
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
              )}
            </div>

            {/* Desktop Resize Handles */}
            {device === "desktop" && !isExpanded && (
              <>
                {/* Right Resize Handle */}
                <div
                  onMouseDown={(e) => handleResizeStart(e, "right")}
                  onTouchStart={(e) => handleResizeStart(e, "right")}
                  onDoubleClick={() => setCardWidth(480)}
                  title="Drag to resize width (Double-click to reset)"
                  className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 w-4 h-16 items-center justify-center cursor-ew-resize group z-20"
                >
                  <div
                    style={{
                      backgroundColor:
                        activeHandle === "right"
                          ? "#1F1F1F"
                          : CHATKIT_TOKENS.colors.neutral300,
                    }}
                    className={cn(
                      "rounded-full transition-all duration-150",
                      activeHandle === "right"
                        ? "w-[4px] h-12 ring-2 ring-neutral-400/50"
                        : "w-[3px] h-10 group-hover:w-[4px] group-hover:h-12 group-hover:bg-neutral-600"
                    )}
                  />
                </div>

                {/* Bottom Resize Handle */}
                <div
                  onMouseDown={(e) => handleResizeStart(e, "bottom")}
                  onTouchStart={(e) => handleResizeStart(e, "bottom")}
                  onDoubleClick={() => setCardHeight(560)}
                  title="Drag to resize height (Double-click to reset)"
                  className="hidden sm:flex absolute -bottom-5 left-1/2 -translate-x-1/2 h-4 w-16 items-center justify-center cursor-ns-resize group z-20"
                >
                  <div
                    style={{
                      backgroundColor:
                        activeHandle === "bottom"
                          ? "#1F1F1F"
                          : CHATKIT_TOKENS.colors.neutral300,
                    }}
                    className={cn(
                      "rounded-full transition-all duration-150",
                      activeHandle === "bottom"
                        ? "h-[4px] w-12 ring-2 ring-neutral-400/50"
                        : "h-[3px] w-10 group-hover:h-[4px] group-hover:w-12 group-hover:bg-neutral-600"
                    )}
                  />
                </div>

                {/* Corner Resize Handle */}
                <div
                  onMouseDown={(e) => handleResizeStart(e, "corner")}
                  onTouchStart={(e) => handleResizeStart(e, "corner")}
                  onDoubleClick={() => {
                    setCardWidth(480);
                    setCardHeight(560);
                  }}
                  title="Drag to resize width and height (Double-click to reset)"
                  className="hidden sm:flex absolute -bottom-3 -right-3 w-6 h-6 items-center justify-center cursor-nwse-resize group z-20"
                >
                  <div className="w-2 h-2 rounded-full bg-neutral-400/60 group-hover:bg-neutral-700 transition-colors" />
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-6 select-none animate-in fade-in duration-300">
            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="w-14 h-14 rounded-2xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#1F1F1F] mb-3 shadow-xs hover:scale-105 hover:border-slate-300 cursor-pointer transition-all group"
              title="Click to open chatbot"
            >
              <LauncherIcon launcher={launcher} />
            </button>
            <p className="text-sm font-semibold text-[#1F1F1F]">Chatbot is minimized</p>
            <p className="text-xs text-[#6B7280] mt-1 max-w-[280px]">
              Click the launcher button at the {launcher.position === "bottom-left" ? "bottom-left" : "bottom-right"} to open the chatbot.
            </p>
            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="mt-3.5 px-3.5 py-1.5 rounded-lg bg-white border border-[#E5E7EB] text-xs font-semibold text-[#1F1F1F] hover:bg-[#F9FAFB] shadow-xs cursor-pointer transition-colors"
            >
              Open chatbot
            </button>
          </div>
        )}

      </div>

      {/* Floating Launcher Widget (Live Preview - pinned to preview canvas) */}
      <PreviewLauncherWidget
        launcher={launcher}
        layout={config.layout}
        isChatOpen={isChatOpen}
        setIsChatOpen={setIsChatOpen}
        isLabelDismissed={isLabelDismissed}
        setIsLabelDismissed={setIsLabelDismissed}
        isDark={isDark}
      />
    </div>
  );
}
