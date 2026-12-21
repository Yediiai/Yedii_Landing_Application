"use client";

import React, { useState, useMemo, useRef } from "react";
import {
  Search,
  ListFilter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  MoreVertical,
  Info,
  X,
  Sparkles,
  RotateCw,
  ArrowDown,
  Loader2,
  Check,
} from "lucide-react";

const AGENTS = ["All agents", "Yedii", "Technical Support", "Sales Inbound"] as const;
const RANGES = ["This month GMT+05:30", "Last 7 days", "Last 30 days"] as const;
type OutcomeFilter = "All" | "Resolved" | "Unresolved";

interface ChatBullet {
  bold: string;
  body: string;
}

interface ConversationSummary {
  overview: string;
  intent: string;
  issue: string;
  outcome: "Resolved" | "Unresolved";
  sentiment: "Positive" | "Neutral" | "Negative";
  followUp: string;
  actionsTaken: string[];
}

interface ShowcaseConversation {
  id: string;
  visitorId: string;
  initial: string;
  timeAgo: string;
  timestamp: string;
  visitDate: string;
  snippet: string;
  agent: string;
  channel: string;
  location: string;
  duration: string;
  messageCount: number;
  outcome: "Resolved" | "Unresolved";
  userMessage: string;
  aiIntro: string;
  aiBullets: ChatBullet[];
  aiOutro?: string;
  summary: ConversationSummary;
  hasInitialSummary?: boolean;
}

const CONVERSATIONS: ShowcaseConversation[] = [
  {
    id: "conv-1",
    visitorId: "89D68C016D30DEAC",
    initial: "8",
    timeAgo: "1d 11h ago",
    timestamp: "1:50 PM",
    visitDate: "Dec 20, 2026, 1:50 PM",
    snippet: "Yedii is built to take the load off support...",
    agent: "Yedii",
    channel: "Website",
    location: "Singapore, Singapore",
    duration: "8s",
    messageCount: 2,
    outcome: "Unresolved",
    userMessage: "What problems can Yedii solve?",
    aiIntro:
      "Yedii is built to take the load off support teams and make customer service faster, more accurate, and available around the clock. Based on our platform information, here are the core problems Yedii solves:",
    aiBullets: [
      {
        bold: "High volumes of repetitive tier-1 tickets",
        body: "— Yedii connects directly to your company knowledge base, documentation, and operational databases to resolve up to 75% of tier-1 customer inquiries instantly.",
      },
      {
        bold: "Hallucinated or unreliable AI answers",
        body: "— Answers are grounded in your own knowledge (websites, PDFs, and text content) and delivered with citations for accuracy.",
      },
      {
        bold: "24/7 multichannel coverage",
        body: "— Support customers across web chat, email, and escalating live threads without forcing teams onto disconnected tools.",
      },
      {
        bold: "Seamless human escalation",
        body: "— When empathy or specialized review is needed, full conversation context transfers cleanly into your shared Inbox.",
      },
    ],
    hasInitialSummary: true,
    summary: {
      overview:
        "The customer asked what problems Yedii can solve. The AI assistant provided a detailed overview of the platform's core capabilities, including tier-1 ticket deflection, grounded zero-hallucination answers, 24/7 multichannel support, human escalation, and task execution, and invited the customer to share a specific support challenge or explore the site.",
      intent: "Product Information",
      issue:
        "Customer wanted to understand which business problems Yedii is designed to solve.",
      outcome: "Resolved",
      sentiment: "Neutral",
      followUp: "None",
      actionsTaken: [
        "Provided an overview of the problems Yedii solves, covering tier-1 ticket volume, answer reliability, brand customization, coverage, escalation, tooling consolidation, testing, multilingual action execution, and shared links to the features page and free trial.",
      ],
    },
  },
  {
    id: "conv-2",
    visitorId: "40456C0160D15477",
    initial: "4",
    timeAgo: "2d 6h ago",
    timestamp: "11:24 AM",
    visitDate: "Dec 19, 2026, 11:24 AM",
    snippet: "Great question — here's how Yedii...",
    agent: "Yedii",
    channel: "Website",
    location: "Bengaluru, India",
    duration: "6s",
    messageCount: 2,
    outcome: "Resolved",
    userMessage: "How do I connect my PDF docs as a data source?",
    aiIntro: "Great question — here's how Yedii indexes your PDF documentation:",
    aiBullets: [
      {
        bold: "Open Data Source",
        body: "— Select your agent and navigate to Data Source from the left sidebar.",
      },
      {
        bold: "Upload files",
        body: "— Drag and drop PDFs, guides, or policy docs to extract and chunk text automatically.",
      },
      {
        bold: "Test in Playground",
        body: "— Verify responses and cited sources right away before deploying your widget.",
      },
    ],
    hasInitialSummary: false,
    summary: {
      overview:
        "The visitor asked how to connect PDF documentation as a knowledge source. The assistant walked through uploading documents inside Data Source and verifying citations in Playground.",
      intent: "Setup & Onboarding",
      issue: "Needed steps to train an AI agent using PDF documentation.",
      outcome: "Resolved",
      sentiment: "Positive",
      followUp: "None",
      actionsTaken: [
        "Shared the 3-step Data Source upload and indexing workflow.",
        "Recommended verifying citations inside AI Playground prior to launch.",
      ],
    },
  },
  {
    id: "conv-3",
    visitorId: "Prash",
    initial: "P",
    timeAgo: "4d 4h ago",
    timestamp: "4:12 PM",
    visitDate: "Dec 17, 2026, 4:12 PM",
    snippet: "Yedii is designed to address several key...",
    agent: "Yedii",
    channel: "Website",
    location: "Mumbai, India",
    duration: "11s",
    messageCount: 2,
    outcome: "Resolved",
    userMessage: "Can we switch between GPT-4o and Claude in one workspace?",
    aiIntro: "Yes — Yedii is designed to keep multi-model testing inside one workspace:",
    aiBullets: [
      {
        bold: "Model switcher",
        body: "— Pick GPT-4o, Claude 3.7 Sonnet, Gemini 2.5 Pro, and more from the unified dropdown.",
      },
      {
        bold: "Side-by-side compare",
        body: "— Run the same customer prompt across two models simultaneously to evaluate tone and clarity.",
      },
    ],
    hasInitialSummary: false,
    summary: {
      overview:
        "The customer asked whether multiple LLM providers can be switched inside one workspace. The AI confirmed multi-model support and side-by-side comparison mode.",
      intent: "Feature Inquiry",
      issue: "Evaluating multi-model flexibility across OpenAI and Anthropic.",
      outcome: "Resolved",
      sentiment: "Positive",
      followUp: "None",
      actionsTaken: [
        "Confirmed GPT-4o and Claude availability inside the Playground model selector.",
        "Highlighted side-by-side comparison mode for evaluating responses.",
      ],
    },
  },
  {
    id: "conv-4",
    visitorId: "06A88F03C76B7093",
    initial: "0",
    timeAgo: "4d 6h ago",
    timestamp: "2:05 PM",
    visitDate: "Dec 17, 2026, 2:05 PM",
    snippet: "Happy to dig in — since your question is...",
    agent: "Yedii",
    channel: "Website",
    location: "San Francisco, US",
    duration: "14s",
    messageCount: 4,
    outcome: "Resolved",
    userMessage: "Do you offer annual billing for growing support teams?",
    aiIntro: "Happy to dig in — here's how billing works on Yedii:",
    aiBullets: [
      {
        bold: "Flexible billing cycles",
        body: "— Switch between Monthly and Yearly directly from Plans & pricing.",
      },
      {
        bold: "Transparent tiers",
        body: "— Start on Free, launch on Starter, and scale smoothly into Growth or Enterprise.",
      },
    ],
    hasInitialSummary: false,
    summary: {
      overview:
        "Visitor inquired about annual billing options for a growing support team. The AI outlined Monthly vs. Yearly billing cycles and plan tiers.",
      intent: "Pricing & Billing",
      issue: "Wanted confirmation on annual billing availability.",
      outcome: "Resolved",
      sentiment: "Neutral",
      followUp: "None",
      actionsTaken: [
        "Explained Monthly and Yearly toggle options on the pricing page.",
      ],
    },
  },
  {
    id: "conv-5",
    visitorId: "C3C218029ED00BA4",
    initial: "C",
    timeAgo: "4d 7h ago",
    timestamp: "1:18 PM",
    visitDate: "Dec 17, 2026, 1:18 PM",
    snippet: "Happy to go a bit deeper on this. Here's th...",
    agent: "Technical Support",
    channel: "Website",
    location: "Casablanca, Morocco",
    duration: "9s",
    messageCount: 2,
    outcome: "Unresolved",
    userMessage: "Where can I copy the website chat widget embed snippet?",
    aiIntro: "Happy to go a bit deeper on this. Here's where to find your embed snippet:",
    aiBullets: [
      {
        bold: "Open Deploy",
        body: "— Inside your agent dashboard, open Deploy → Website Chat.",
      },
      {
        bold: "Copy one-line script",
        body: "— Paste the snippet before the closing body tag of your site.",
      },
    ],
    hasInitialSummary: false,
    summary: {
      overview:
        "User needed guidance locating the chat widget embed code for their website. Provided steps under Deploy → Website Chat.",
      intent: "Technical Support",
      issue: "Locating the JavaScript widget embed snippet.",
      outcome: "Unresolved",
      sentiment: "Neutral",
      followUp: "Verify installation after deployment",
      actionsTaken: ["Shared Deploy → Website Chat snippet instructions."],
    },
  },
];

export function ProductInboxShowcase() {
  const [selectedId, setSelectedId] = useState<string>("conv-1");
  const [selectedAgent, setSelectedAgent] = useState<(typeof AGENTS)[number]>("All agents");
  const [selectedRange, setSelectedRange] = useState<(typeof RANGES)[number]>("This month GMT+05:30");
  const [searchQuery, setSearchQuery] = useState("");
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(true);
  const [detailsTab, setDetailsTab] = useState<"details" | "summary">("details");
  const [generatedMap, setGeneratedMap] = useState<Record<string, boolean>>({
    "conv-1": true,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CONVERSATIONS.filter((c) => {
      if (selectedAgent !== "All agents" && c.agent !== selectedAgent) return false;
      if (outcomeFilter !== "All" && c.outcome !== outcomeFilter) return false;
      if (!q) return true;
      return (
        c.visitorId.toLowerCase().includes(q) ||
        c.snippet.toLowerCase().includes(q) ||
        c.userMessage.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedAgent, outcomeFilter]);

  const activeConv =
    filteredConversations.find((c) => c.id === selectedId) ||
    CONVERSATIONS.find((c) => c.id === selectedId) ||
    CONVERSATIONS[0];

  const hasSummary = Boolean(generatedMap[activeConv.id]);

  const handleSelectConversation = (conv: ShowcaseConversation) => {
    setSelectedId(conv.id);
    setIsGenerating(false);
  };

  const handleGenerateSummary = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedMap((prev) => ({ ...prev, [activeConv.id]: true }));
      setIsGenerating(false);
    }, 650);
  };

  const handleCopyVisitorId = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(activeConv.visitorId).catch(() => {});
    }
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

  const handleScrollToBottom = () => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="product-showcase-scope w-full max-w-[1216px] mx-auto flex flex-col gap-3.5 font-sans text-[#141C2E]">
      {/* TOP HEADER ROW (Matches InboxPageContent.tsx typography verbatim) */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div className="flex flex-col">
          <h2 className="text-[18px] font-semibold text-[#141C2E] leading-[23.4px] tracking-[-0.32px]">
            Inbox
          </h2>
          <p className="text-[13px] font-normal text-[#6B7280] leading-[18px] mt-0.5">
            View and manage customer conversations handled by your support agents.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {/* All agents dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by agent"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value as (typeof AGENTS)[number])}
              className="h-[34px] pl-3 pr-8 bg-white border-[0.8px] border-[#E4E5E8] text-[12.5px] font-medium text-[#141C2E] appearance-none cursor-pointer hover:border-[#D0D5DD] transition-colors shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] focus:outline-none focus:border-[#141C2E]"
              style={{ borderRadius: "8px" }}
            >
              {AGENTS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Date range dropdown */}
          <div className="relative flex items-center">
            <Calendar className="w-3.5 h-3.5 text-[#6B7280] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              aria-label="Filter by date range"
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value as (typeof RANGES)[number])}
              className="h-[34px] pl-8 pr-8 bg-white border-[0.8px] border-[#E4E5E8] text-[12.5px] font-medium text-[#141C2E] appearance-none cursor-pointer hover:border-[#D0D5DD] transition-colors shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] focus:outline-none focus:border-[#141C2E]"
              style={{ borderRadius: "8px" }}
            >
              {RANGES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* MAIN 3-COLUMN INBOX WORKSPACE */}
      <div
        className="w-full bg-white border-[0.8px] border-[#E8E9EC] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.04)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:h-[560px]"
        style={{ borderRadius: "14px" }}
      >
        {/* COLUMN 1: CONVERSATIONS LIST */}
        <div className="lg:col-span-3 xl:col-span-3 flex flex-col border-b lg:border-b-0 lg:border-r border-[#E8E9EC] bg-white min-w-0 lg:h-full overflow-hidden">
          {/* Column Header */}
          <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
              Conversations
            </h3>
            <span className="text-[11.5px] text-[#8A9099] font-normal tabular-nums">
              {outcomeFilter === "All" && !searchQuery
                ? "36 conversations"
                : `${filteredConversations.length} shown`}
            </span>
          </div>

          {/* Search & Filter Row */}
          <div className="px-3.5 pb-3 flex items-center gap-2 relative border-b border-[#F0F1F3]">
            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 text-[#8A9099] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search conversations"
                className="w-full h-[32px] pl-8 pr-2.5 bg-white border border-[#E4E5E8] text-[12.5px] text-[#141C2E] placeholder:text-[#8A9099] focus:outline-none focus:border-[#141C2E] transition-colors"
                style={{ borderRadius: "8px" }}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsFilterOpen((v) => !v)}
              className={`h-[32px] px-2.5 inline-flex items-center gap-1.5 border text-[12px] font-medium transition-colors cursor-pointer shrink-0 ${
                outcomeFilter !== "All" || isFilterOpen
                  ? "bg-[#F4F5F7] border-[#141C2E] text-[#141C2E]"
                  : "bg-white border-[#E4E5E8] text-[#141C2E] hover:bg-[#F9FAFB]"
              }`}
              style={{ borderRadius: "8px" }}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>

            {isFilterOpen && (
              <div
                className="absolute right-3.5 top-[38px] z-30 w-40 bg-white border border-[#E4E5E8] shadow-lg p-1 flex flex-col"
                style={{ borderRadius: "10px" }}
              >
                {(["All", "Resolved", "Unresolved"] as OutcomeFilter[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setOutcomeFilter(opt);
                      setIsFilterOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 text-left text-[12px] flex items-center justify-between hover:bg-[#F4F5F7] transition-colors cursor-pointer ${
                      outcomeFilter === opt
                        ? "font-semibold text-[#141C2E]"
                        : "text-[#6B7280]"
                    }`}
                    style={{ borderRadius: "6px" }}
                  >
                    <span>{opt === "All" ? "All outcomes" : opt}</span>
                    {outcomeFilter === opt && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Scrollable List */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#F0F1F3]">
            {filteredConversations.map((conv) => {
              const isSelected = conv.id === activeConv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => handleSelectConversation(conv)}
                  className={`w-full text-left px-3.5 py-3 flex items-start gap-2.5 transition-colors relative cursor-pointer ${
                    isSelected
                      ? "bg-[#F5F7FB] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[2.5px] before:bg-[#141C2E]"
                      : "bg-white hover:bg-[#FAFAFC]"
                  }`}
                >
                  <div
                    className="w-7 h-7 bg-[#EBF2FF] text-[#3B66C5] text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5"
                    style={{ borderRadius: "9999px" }}
                  >
                    {conv.initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold text-[#141C2E] truncate">
                        {conv.visitorId}
                      </span>
                      <span className="text-[10.5px] text-[#8A9099] shrink-0">
                        {conv.timeAgo}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#6B7280] truncate mt-0.5 leading-snug">
                      {conv.snippet}
                    </p>
                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      <span className="text-[11px] text-[#8A9099]">{conv.agent}</span>
                      <span
                        className={`min-w-[18px] h-[18px] px-1 text-[10.5px] font-semibold inline-flex items-center justify-center tabular-nums ${
                          isSelected
                            ? "bg-[#141C2E] text-white"
                            : "bg-[#EEF1F5] text-[#475467]"
                        }`}
                        style={{ borderRadius: "9999px" }}
                      >
                        {conv.messageCount}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
            {filteredConversations.length === 0 && (
              <div className="p-6 text-center text-[12px] text-[#8A9099]">
                No matching conversations.
              </div>
            )}
          </div>

          {/* Pagination Bar */}
          <div className="px-3.5 py-2.5 border-t border-[#F0F1F3] bg-white flex items-center justify-between gap-2 text-[11px] text-[#8A9099]">
            <span className="tabular-nums">1–10 of 36</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Previous page"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-6 h-6 inline-flex items-center justify-center border border-[#E4E5E8] text-[#6B7280] hover:text-[#141C2E] hover:bg-[#F9FAFB] cursor-pointer"
                style={{ borderRadius: "6px" }}
              >
                <ChevronLeft className="w-3 h-3" />
              </button>
              {[1, 2, 3, 4].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setCurrentPage(p)}
                  className={`w-6 h-6 inline-flex items-center justify-center text-[11px] font-medium cursor-pointer transition-colors ${
                    currentPage === p
                      ? "bg-[#141C2E] text-white"
                      : "text-[#141C2E] hover:bg-[#F4F5F7]"
                  }`}
                  style={{ borderRadius: "6px" }}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                aria-label="Next page"
                onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
                className="w-6 h-6 inline-flex items-center justify-center border border-[#E4E5E8] text-[#6B7280] hover:text-[#141C2E] hover:bg-[#F9FAFB] cursor-pointer"
                style={{ borderRadius: "6px" }}
              >
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* COLUMN 2: CHAT THREAD */}
        <div
          className={`${
            isDetailsOpen ? "lg:col-span-5 xl:col-span-6" : "lg:col-span-9 xl:col-span-9"
          } flex flex-col bg-white min-w-0 lg:h-full overflow-hidden relative transition-all duration-200 ${
            isDetailsOpen ? "border-b lg:border-b-0 lg:border-r border-[#E8E9EC]" : ""
          }`}
        >
          {/* Chat Header */}
          <div className="px-4 py-3 border-b border-[#F0F1F3] flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-7 h-7 bg-[#EBF2FF] text-[#3B66C5] text-[12px] font-semibold flex items-center justify-center shrink-0"
                style={{ borderRadius: "9999px" }}
              >
                {activeConv.initial}
              </div>
              <span className="text-[13.5px] font-semibold text-[#141C2E] truncate">
                {activeConv.visitorId}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyVisitorId}
                title="Copy conversation ID"
                aria-label="Copy conversation ID"
                className="w-8 h-8 inline-flex items-center justify-center border border-[#E4E5E8] text-[#475467] hover:text-[#141C2E] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
                style={{ borderRadius: "8px" }}
              >
                {copiedId ? (
                  <Check className="w-3.5 h-3.5 text-[#059669]" />
                ) : (
                  <MoreVertical className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsDetailsOpen((v) => !v)}
                title="Toggle conversation details"
                aria-label="Toggle conversation details"
                aria-pressed={isDetailsOpen}
                className={`w-8 h-8 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                  isDetailsOpen
                    ? "border-[#141C2E] text-[#141C2E] bg-[#FAFAFB]"
                    : "border-[#E4E5E8] text-[#475467] hover:text-[#141C2E] hover:bg-[#F9FAFB]"
                }`}
                style={{ borderRadius: "8px" }}
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Scrollable Messages */}
          <div
            ref={chatScrollRef}
            className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-5 bg-white"
          >
            {/* Center Timestamp */}
            <div className="text-center text-[11px] text-[#8A9099] font-normal">
              {activeConv.timestamp}
            </div>

            {/* Visitor Message Bubble */}
            <div className="flex items-start gap-2.5">
              <div
                className="w-7 h-7 bg-[#EBF2FF] text-[#3B66C5] text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5"
                style={{ borderRadius: "9999px" }}
              >
                {activeConv.initial}
              </div>
              <div className="space-y-1.5 max-w-[85%]">
                <div
                  className="bg-white border border-[#E8E9EC] px-3.5 py-2.5 text-[13px] leading-[20.25px] text-[#22262E] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.02)]"
                  style={{ borderRadius: "10px" }}
                >
                  {activeConv.userMessage}
                </div>
                <div className="text-[10.5px] text-[#8A9099] pl-0.5">
                  {activeConv.timestamp}
                </div>
              </div>
            </div>

            {/* AI Response Bubble */}
            <div className="flex flex-col items-end space-y-1.5">
              <div className="inline-flex items-center gap-1 text-[11px] font-medium text-[#475467]">
                <span>{activeConv.agent}</span>
                <Sparkles className="w-2.5 h-2.5 text-[#141C2E]" />
              </div>
              <div
                className="w-full sm:max-w-[92%] bg-white border border-[#E8E9EC] px-4 py-3.5 text-[13px] leading-[20.25px] text-[#374151] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] space-y-2.5"
                style={{ borderRadius: "12px" }}
              >
                <p className="whitespace-pre-wrap">{activeConv.aiIntro}</p>
                <ul className="list-disc pl-5 space-y-2">
                  {activeConv.aiBullets.map((b, idx) => (
                    <li key={idx}>
                      <strong className="font-bold text-[#1C2741]">{b.bold}</strong>{" "}
                      <span>{b.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Floating Scroll-to-Bottom Button */}
          <button
            type="button"
            onClick={handleScrollToBottom}
            aria-label="Scroll to latest message"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-white border border-[#E4E5E8] shadow-md flex items-center justify-center text-[#141C2E] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
            style={{ borderRadius: "9999px" }}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* COLUMN 3: CONVERSATION DETAILS & AI SUMMARY DRAWER */}
        {isDetailsOpen && (
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col bg-white min-w-0 lg:h-full overflow-hidden">
            {/* Panel Header */}
            <div className="px-4 py-3 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-7 h-7 bg-[#EBF2FF] text-[#3B66C5] text-[12px] font-semibold flex items-center justify-center shrink-0"
                  style={{ borderRadius: "9999px" }}
                >
                  {activeConv.initial}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[#141C2E] leading-tight truncate">
                    Conversation Details
                  </div>
                  <div className="text-[11px] text-[#8A9099] truncate">
                    {activeConv.visitorId} ·
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailsOpen(false)}
                aria-label="Close details panel"
                className="w-6 h-6 inline-flex items-center justify-center text-[#6B7280] hover:text-[#141C2E] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Tabs: Details / Summary */}
            <div className="px-4 border-b border-[#F0F1F3] flex items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => setDetailsTab("details")}
                className={`pb-2.5 text-[12.5px] font-medium border-b-2 transition-colors cursor-pointer ${
                  detailsTab === "details"
                    ? "border-[#141C2E] text-[#141C2E] font-semibold"
                    : "border-transparent text-[#6B7280] hover:text-[#141C2E]"
                }`}
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => setDetailsTab("summary")}
                className={`pb-2.5 text-[12.5px] font-medium border-b-2 transition-colors cursor-pointer ${
                  detailsTab === "summary"
                    ? "border-[#141C2E] text-[#141C2E] font-semibold"
                    : "border-transparent text-[#6B7280] hover:text-[#141C2E]"
                }`}
              >
                Summary
              </button>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {detailsTab === "details" ? (
                <div className="space-y-5">
                  {/* Visitor Context */}
                  <div className="space-y-3">
                    <h4 className="text-[12.5px] font-semibold text-[#141C2E]">
                      Visitor Context
                    </h4>
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 bg-[#EBF2FF] text-[#3B66C5] text-[12px] font-semibold flex items-center justify-center shrink-0"
                        style={{ borderRadius: "9999px" }}
                      >
                        {activeConv.initial}
                      </div>
                      <span className="text-[12.5px] font-medium text-[#141C2E] truncate">
                        {activeConv.visitorId}
                      </span>
                    </div>

                    <div className="space-y-2.5 text-[12px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Location</span>
                        <span className="font-medium text-[#141C2E] text-right">
                          {activeConv.location}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Visitor visit date</span>
                        <span className="font-medium text-[#141C2E] text-right">
                          {activeConv.visitDate}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Messages</span>
                        <span className="font-medium text-[#141C2E] tabular-nums">
                          {activeConv.messageCount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Conversation Details */}
                  <div className="pt-4 border-t border-[#F0F1F3] space-y-3">
                    <h4 className="text-[12.5px] font-semibold text-[#141C2E]">
                      Conversation Details
                    </h4>

                    <div className="space-y-2.5 text-[12px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Outcome</span>
                        <span className="font-semibold text-[#059669]">
                          {activeConv.outcome}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">AI Agent</span>
                        <span className="font-medium text-[#141C2E]">
                          {activeConv.agent}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Channel</span>
                        <span className="font-medium text-[#141C2E]">
                          {activeConv.channel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">Duration</span>
                        <span className="font-medium text-[#141C2E] tabular-nums">
                          {activeConv.duration}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#8A9099]">No. of Messages</span>
                        <span className="font-medium text-[#141C2E] tabular-nums">
                          {activeConv.messageCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : !hasSummary ? (
                /* Empty Summary State (Matches screenshot 3) */
                <div className="h-full min-h-[240px] flex flex-col items-center justify-center text-center px-3">
                  <p className="text-[12.5px] text-[#6B7280] leading-relaxed max-w-[200px]">
                    No summary generated for this conversation yet.
                  </p>
                  <button
                    type="button"
                    onClick={handleGenerateSummary}
                    disabled={isGenerating}
                    className="mt-4 px-4 py-2 bg-[#141C2E] hover:bg-black text-white text-[12.5px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-70"
                    style={{ borderRadius: "8px" }}
                  >
                    {isGenerating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{isGenerating ? "Generating..." : "Generate Summary"}</span>
                  </button>
                </div>
              ) : (
                /* Generated AI Quick Summary State (Matches screenshots 4 & 5) */
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#141C2E]">
                      <Sparkles className="w-3.5 h-3.5 text-[#141C2E]" />
                      <span>Quick Summary</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleGenerateSummary}
                      disabled={isGenerating}
                      className="inline-flex items-center gap-1 text-[11.5px] text-[#475467] hover:text-[#141C2E] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <RotateCw
                        className={`w-3 h-3 ${isGenerating ? "animate-spin" : ""}`}
                      />
                      <span>Regenerate</span>
                    </button>
                  </div>

                  <p className="text-[12px] text-[#475467] leading-[18.5px]">
                    {activeConv.summary.overview}
                  </p>

                  <div className="pt-3 border-t border-[#F0F1F3] space-y-2.5 text-[12px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#8A9099]">Intent</span>
                      <span className="font-semibold text-[#141C2E] text-right">
                        {activeConv.summary.intent}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[#8A9099]">Issue</div>
                      <p className="text-[#141C2E] leading-[17.5px]">
                        {activeConv.summary.issue}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-[#8A9099]">Outcome</span>
                      <span className="font-semibold text-[#059669]">
                        {activeConv.summary.outcome}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#8A9099]">Sentiment</span>
                      <span className="font-semibold text-[#141C2E]">
                        {activeConv.summary.sentiment}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#8A9099]">Follow up</span>
                      <span className="font-semibold text-[#141C2E]">
                        {activeConv.summary.followUp}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F0F1F3] space-y-2">
                    <div className="text-[12px] text-[#8A9099]">Actions Taken</div>
                    <ol className="list-decimal pl-4 space-y-1.5 text-[12px] text-[#475467] leading-[17.5px]">
                      {activeConv.summary.actionsTaken.map((action, idx) => (
                        <li key={idx}>{action}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
