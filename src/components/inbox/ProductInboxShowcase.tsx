"use client";

import React, { useState } from "react";
import {
  Search,
  ListFilter,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Calendar,
  MoreVertical,
  Info,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  RotateCw,
  Sparkles,
  X,
  MessageSquare,
} from "lucide-react";

interface InboxMsg {
  id: string;
  sender: "customer" | "ai" | "agent";
  text: string;
  time: string;
}

interface ConversationThread {
  id: string;
  customer: string;
  email: string;
  country: string;
  agentName: string;
  status: "Open" | "Resolved";
  sentiment: "Positive" | "Neutral" | "Negative";
  unread: boolean;
  lastTime: string;
  summary: string;
  messages: InboxMsg[];
}

const INITIAL_THREADS: ConversationThread[] = [
  {
    id: "conv-1",
    customer: "Aarav Mehta",
    email: "aarav@fintechflow.io",
    country: "India",
    agentName: "Customer Support",
    status: "Open",
    sentiment: "Positive",
    unread: true,
    lastTime: "2m ago",
    summary:
      "Customer inquired about SSO configuration on the Growth plan and received step-by-step SAML setup instructions.",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Hi, can we enable Okta SAML SSO for our support workspace?",
        time: "10:14 AM",
      },
      {
        id: "m2",
        sender: "ai",
        text: "Yes! SAML SSO with Okta is supported. Go to Workspace Settings → Security → Single Sign-On to upload your metadata XML.",
        time: "10:14 AM",
      },
      {
        id: "m3",
        sender: "customer",
        text: "Great, can a specialist verify our callback URL before we switch it on?",
        time: "10:16 AM",
      },
    ],
  },
  {
    id: "conv-2",
    customer: "Elena Rostova",
    email: "elena@nordicretail.se",
    country: "Sweden",
    agentName: "Sales Inbound",
    status: "Resolved",
    sentiment: "Positive",
    unread: false,
    lastTime: "18m ago",
    summary:
      "Answered multi-currency billing and annual seat-discount questions; conversation marked resolved automatically.",
    messages: [
      {
        id: "m4",
        sender: "customer",
        text: "Do annual subscriptions support VAT invoicing for EU companies?",
        time: "09:42 AM",
      },
      {
        id: "m5",
        sender: "ai",
        text: "Yes. Our Merchant of Record (Paddle) automatically generates VAT-compliant invoices with your EU VAT ID at checkout.",
        time: "09:42 AM",
      },
    ],
  },
  {
    id: "conv-3",
    customer: "Marcus Vance",
    email: "mvance@cloudops.dev",
    country: "United States",
    agentName: "Technical Specialist",
    status: "Open",
    sentiment: "Neutral",
    unread: true,
    lastTime: "41m ago",
    summary:
      "Developer asked about webhook retry intervals and signature verification headers.",
    messages: [
      {
        id: "m6",
        sender: "customer",
        text: "What header does Yedii use to sign outgoing webhook payloads?",
        time: "09:15 AM",
      },
      {
        id: "m7",
        sender: "ai",
        text: "Every webhook request includes an `X-Yedii-Signature` HMAC-SHA256 header computed with your workspace signing secret.",
        time: "09:15 AM",
      },
    ],
  },
];

function getInitials(name: string): string {
  return (
    name
      .split(" ")
      .map((p) => p[0])
      .filter(Boolean)
      .join("")
      .slice(0, 2)
      .toUpperCase() || "AN"
  );
}

export function ProductInboxShowcase() {
  const [threads, setThreads] = useState<ConversationThread[]>(INITIAL_THREADS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_THREADS[0].id);
  const [selectedAgent, setSelectedAgent] = useState<string>("All agents");
  const [isAgentMenuOpen, setIsAgentMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"All" | "Open" | "Resolved">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [detailsTab, setDetailsTab] = useState<"details" | "summary">("details");
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [likedMap, setLikedMap] = useState<Record<string, "like" | "dislike" | null>>({});

  const agentOptions = [
    "All agents",
    ...Array.from(new Set(INITIAL_THREADS.map((t) => t.agentName))),
  ];

  const filteredThreads = threads.filter((t) => {
    if (selectedAgent !== "All agents" && t.agentName !== selectedAgent) return false;
    if (filterStatus !== "All" && t.status !== filterStatus) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.customer.toLowerCase().includes(q) ||
      t.agentName.toLowerCase().includes(q) ||
      t.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  });

  const activeThread =
    filteredThreads.find((t) => t.id === selectedId) ?? filteredThreads[0] ?? null;

  const handleSelectThread = (id: string) => {
    setSelectedId(id);
    setMobileView("chat");
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t))
    );
  };

  const handleToggleStatus = () => {
    if (!activeThread) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? { ...t, status: t.status === "Open" ? "Resolved" : "Open" }
          : t
      )
    );
  };

  const handleCopy = (msgId: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(msgId);
    setTimeout(() => setCopiedId((curr) => (curr === msgId ? null : curr)), 1500);
  };

  return (
    <div className="w-full bg-[#FBFBFC] rounded-none border border-[#E8E9EC] p-4 sm:p-5 shadow-sm flex flex-col gap-3.5 text-[#141C2E]">
      {/* TOP ROW: TITLE, SUBTITLE & HEADER CONTROLS (Matching Yedii App Inbox) */}
      <div className="builder-preview-scope product-showcase-scope w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div className="flex flex-col min-w-0">
          <h2 className="text-[17px] sm:text-[18px] font-semibold text-[#141C2E] leading-tight tracking-[-0.32px]">
            Inbox
          </h2>
          <p className="text-[12.5px] sm:text-[13px] font-normal text-[#6B7280] leading-tight mt-0.5">
            View and manage customer conversations handled by your support agents.
          </p>
        </div>

        {/* RIGHT: ALL AGENTS DROPDOWN & DATE RANGE PICKER */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto sm:justify-end relative z-30">
          {/* "All agents" dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsAgentMenuOpen((prev) => !prev)}
              className="h-[34px] px-3 rounded-lg border-[0.8px] border-[#E4E6EA] bg-white hover:bg-slate-50 text-[13px] font-medium text-[#141C2E] flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
            >
              <span>{selectedAgent}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>

            {isAgentMenuOpen && (
              <div className="absolute right-0 top-10 w-[190px] rounded-xl border-[0.8px] border-[#E4E5E8] bg-white shadow-lg p-1.5 z-40">
                {agentOptions.map((agent) => (
                  <button
                    key={agent}
                    type="button"
                    onClick={() => {
                      setSelectedAgent(agent);
                      setIsAgentMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] flex items-center justify-between cursor-pointer ${
                      selectedAgent === agent
                        ? "bg-[#F4F6FA] font-semibold text-[#141C2E]"
                        : "text-[#4A5058] hover:bg-slate-50"
                    }`}
                  >
                    <span className="truncate">{agent}</span>
                    {selectedAgent === agent && <Check className="w-3.5 h-3.5 text-[#141C2E]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* "This month GMT+05:30" date picker button */}
          <div className="h-[34px] px-3 rounded-lg border-[0.8px] border-[#E4E6EA] bg-white text-[13px] font-medium text-[#141C2E] flex items-center gap-2 shadow-2xs select-none">
            <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
            <span>This month GMT+05:30</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
          </div>
        </div>
      </div>

      {/* 2-COLUMN MAIN CONTAINER (Matching Yedii App Inbox) */}
      <div className="builder-preview-scope product-showcase-scope w-full h-[560px] sm:h-[600px] rounded-xl border-[0.8px] border-[#E8E9EC] bg-white shadow-[0px_1px_2px_0px_rgba(16,24,40,0.04)] overflow-hidden flex flex-row relative">
        {/* COLUMN 1: CONVERSATIONS LIST */}
        <div
          className={`h-full flex-col min-h-0 bg-white border-r border-[#E8E9EC] shrink-0 select-none w-full md:w-[270px] lg:w-[310px] xl:w-[340px] ${
            mobileView === "list" ? "flex" : "hidden md:flex"
          }`}
        >
          {/* 1. HEADER */}
          <div className="p-3.5 flex flex-col shrink-0 bg-white border-b border-[#EDEEF1]">
            {/* ROW 1: TITLE & TOTAL COUNT */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-[#141C2E] leading-none tracking-[-0.14px]">
                Conversations
              </span>
              <span className="text-[12px] font-normal text-[#8A9099] leading-none">
                {filteredThreads.length}{" "}
                {filteredThreads.length === 1 ? "conversation" : "conversations"}
              </span>
            </div>

            {/* ROW 2: SEARCH INPUT & FILTER BUTTON */}
            <div className="flex items-center gap-2 mt-2.5 relative">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#757575] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full h-[34px] rounded-lg border-[0.8px] border-[#E4E6EA] bg-white pl-8 pr-2.5 text-[13px] text-[#141C2E] placeholder:text-[#757575] focus:outline-none focus:border-[#141C2E] transition-colors"
                />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsFilterOpen((prev) => !prev)}
                  className={`h-[34px] px-2.5 rounded-lg border-[0.8px] border-[#E4E6EA] bg-white hover:bg-slate-50 flex items-center justify-center gap-1.5 text-[13px] font-medium text-[#2A2E36] transition-colors cursor-pointer shrink-0 shadow-2xs ${
                    filterStatus !== "All"
                      ? "border-[#141C2E] text-[#141C2E] font-semibold bg-[#F4F6FA]"
                      : ""
                  }`}
                >
                  <ListFilter className="w-3.5 h-3.5 text-[#2A2E36]" />
                  <span>Filter</span>
                </button>

                {isFilterOpen && (
                  <div className="absolute right-0 top-10 w-[160px] rounded-xl border-[0.8px] border-[#E4E5E8] bg-white shadow-lg p-1.5 z-40">
                    {(["All", "Open", "Resolved"] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => {
                          setFilterStatus(status);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] flex items-center justify-between cursor-pointer ${
                          filterStatus === status
                            ? "bg-[#F4F6FA] font-semibold text-[#141C2E]"
                            : "text-[#4A5058] hover:bg-slate-50"
                        }`}
                      >
                        <span>{status}</span>
                        {filterStatus === status && <Check className="w-3.5 h-3.5 text-[#141C2E]" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 2. BODY CONTENT: CONVERSATIONS LIST */}
          <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
            {filteredThreads.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2F6] flex items-center justify-center mb-3">
                  <MessageSquare className="w-5 h-5 text-[#141C2E]" />
                </div>
                <p className="text-[14px] font-semibold text-[#141C2E]">No conversations</p>
                <p className="text-[12.5px] text-[#6B7280] mt-1">
                  Try clearing your search or status filter.
                </p>
              </div>
            ) : (
              <div className="w-full divide-y divide-[#F3F4F6]">
                {filteredThreads.map((conv) => {
                  const isSelected = activeThread?.id === conv.id;
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  const initials = getInitials(conv.customer);

                  return (
                    <div
                      key={conv.id}
                      onClick={() => handleSelectThread(conv.id)}
                      className={`w-full min-h-[76px] p-[10px_14px] flex flex-col justify-between transition-all cursor-pointer border-b border-[#F3F4F6] ${
                        isSelected
                          ? "bg-[#F4F6FA] shadow-[inset_2px_0px_0px_0px_#2A3B63]"
                          : "bg-white hover:bg-[#FBFBFC]"
                      }`}
                    >
                      {/* ROW 1: AVATAR + NAME, TIME */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-[30px] h-[30px] rounded-full bg-[#E8EFFB] text-[#2F5FB8] flex items-center justify-center text-[11.5px] font-semibold shrink-0">
                            {initials}
                          </div>
                          <span className="text-[13.5px] font-medium text-[#141C2E] truncate">
                            {conv.customer}
                          </span>
                        </div>
                        <span className="text-[11.5px] font-normal text-[#9AA0A8] shrink-0 ml-1">
                          {conv.lastTime}
                        </span>
                      </div>

                      {/* ROW 2: SNIPPET */}
                      <p className="text-[12.5px] font-normal text-[#5A6070] line-clamp-1 leading-[17px] pl-[36px] mt-0.5">
                        {lastMsg?.text}
                      </p>

                      {/* ROW 3: AGENT & UNREAD BADGE */}
                      <div className="flex items-center justify-between pl-[36px] mt-1">
                        <span className="text-[11.5px] font-normal text-[#9AA0A8] truncate leading-none">
                          {conv.agentName}
                        </span>

                        {conv.unread && (
                          <div
                            className={`min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-semibold flex items-center justify-center shrink-0 ${
                              isSelected
                                ? "bg-[#141C2E] text-white"
                                : "bg-[#F0F2F5] text-[#5A6070]"
                            }`}
                          >
                            1
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. PAGINATION BAR */}
          {filteredThreads.length > 0 && (
            <div className="min-h-[44px] py-1.5 px-3.5 border-t border-[#EDEEF1] bg-white flex items-center justify-between shrink-0">
              <span className="text-[11.5px] font-normal text-[#8A9099] truncate mr-2">
                1–{filteredThreads.length} of {filteredThreads.length}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled
                  className="w-7 h-7 rounded-lg border border-[#E4E6EA] bg-white flex items-center justify-center text-[#4A5058] opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  className="w-7 h-7 min-w-[28px] rounded-lg text-[12px] bg-[#141C2E] text-white font-semibold flex items-center justify-center"
                >
                  1
                </button>
                <button
                  type="button"
                  disabled
                  className="w-7 h-7 rounded-lg border border-[#E4E6EA] bg-white flex items-center justify-center text-[#4A5058] opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* COLUMN 2: CHAT VIEW */}
        <div
          className={`flex-1 h-full bg-white flex-row min-w-0 overflow-hidden relative ${
            mobileView === "chat" ? "flex w-full" : "hidden md:flex"
          }`}
        >
          {!activeThread ? (
            <div className="flex-1 h-full flex flex-col items-center justify-center bg-white p-8 text-center text-[#8A9099] select-none">
              <div className="w-12 h-12 rounded-xl bg-[#EEF2F6] flex items-center justify-center mb-3">
                <MessageSquare className="w-6 h-6 text-[#141C2E]" />
              </div>
              <h3 className="text-[15px] font-semibold text-[#141C2E] leading-tight">
                No conversation selected
              </h3>
              <p className="text-[13px] text-[#6B7280] max-w-[280px] mt-1">
                Select a conversation from the left to view the messages.
              </p>
            </div>
          ) : (
            <div className="flex-1 h-full flex flex-col bg-white overflow-hidden relative select-none min-w-0">
              {/* 1. HEADER */}
              <div className="min-h-[56px] px-3 sm:px-5 py-2 border-b border-[#EDEEF1] bg-white flex items-center justify-between shrink-0">
                <div className="flex items-center justify-between gap-2 sm:gap-3 w-full min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => setMobileView("list")}
                      className="md:hidden -ml-1 w-9 h-9 rounded-lg hover:bg-slate-100 text-[#141C2E] flex items-center justify-center cursor-pointer transition-colors shrink-0"
                      aria-label="Back to conversations"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="w-8 h-8 rounded-full bg-[#E8EFFB] text-[#2F5FB8] flex items-center justify-center text-[13px] font-semibold shrink-0">
                      {getInitials(activeThread.customer)}
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className="text-[14.5px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px] truncate">
                        {activeThread.customer}
                      </span>
                      <span className="text-[12.5px] font-normal text-[#6B7280] leading-tight truncate mt-0.5">
                        {activeThread.agentName} · {activeThread.country}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT ACTION BUTTONS */}
                  <div className="flex items-center gap-1.5 shrink-0 relative">
                    <button
                      type="button"
                      onClick={() => setIsMoreMenuOpen((prev) => !prev)}
                      className="w-8 h-8 rounded-lg border border-[#E4E6EA] bg-white hover:bg-slate-50 flex items-center justify-center text-[#565C66] transition-colors cursor-pointer shadow-2xs"
                      title="More actions"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {isMoreMenuOpen && (
                      <div className="absolute right-0 top-10 w-[200px] rounded-xl border-[0.8px] border-[#E4E5E8] bg-white shadow-[0px_12px_30px_0px_rgba(16,24,40,0.14)] p-[6px] z-40 flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            handleToggleStatus();
                            setIsMoreMenuOpen(false);
                          }}
                          className="w-full h-[34px] px-3 rounded-lg text-left text-[13.5px] text-[#17181C] hover:bg-[#F4F6FA] flex items-center cursor-pointer"
                        >
                          {activeThread.status === "Resolved"
                            ? "Reopen conversation"
                            : "Mark as resolved"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsMoreMenuOpen(false)}
                          className="w-full h-[34px] px-3 rounded-lg text-left text-[13.5px] text-[#17181C] hover:bg-[#F4F6FA] flex items-center cursor-pointer"
                        >
                          Copy conversation link
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setIsDetailsOpen((prev) => !prev)}
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer shadow-2xs ${
                        isDetailsOpen
                          ? "border-[#141C2E] bg-[#F4F6FA] text-[#141C2E]"
                          : "border-[#E0E2E6] bg-white hover:bg-slate-50 text-[#565C66]"
                      }`}
                      title="Conversation details"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. CHAT MESSAGES CONTAINER */}
              <div className="flex-1 min-h-0 p-3.5 sm:p-5 lg:p-6 overflow-y-auto flex flex-col gap-5 bg-white">
                {/* Date separator */}
                <div className="w-full flex items-center justify-center my-1">
                  <span className="text-[11.5px] font-normal text-[#9AA0A8] select-none">
                    Today · {activeThread.lastTime}
                  </span>
                </div>

                {activeThread.messages.map((msg) => {
                  if (msg.sender === "customer") {
                    return (
                      <div
                        key={msg.id}
                        className="flex flex-col items-start gap-1 max-w-[90%] sm:max-w-[82%] lg:max-w-[78%] min-w-0"
                      >
                        <div className="flex items-start gap-2.5 min-w-0 max-w-full">
                          <div className="w-[30px] h-[30px] rounded-full bg-[#E8EFFB] text-[#2F5FB8] flex items-center justify-center text-[11.5px] font-semibold shrink-0 mt-0.5">
                            {getInitials(activeThread.customer)}
                          </div>
                          <div className="rounded-xl border-[0.8px] border-[#E4E6EA] bg-white p-[12px_16px] shadow-2xs min-w-0 max-w-full sm:max-w-[506px] break-words">
                            <p className="text-[13.5px] font-normal text-[#22262E] leading-[20.25px] whitespace-pre-wrap">
                              {msg.text}
                            </p>
                          </div>
                        </div>
                        <div className="pl-[40px] text-[11.5px] text-[#A0A6AE]">
                          <span>{msg.time}</span>
                        </div>
                      </div>
                    );
                  }

                  const isLiked = likedMap[msg.id] === "like";
                  const isDisliked = likedMap[msg.id] === "dislike";
                  const isCopied = copiedId === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className="flex flex-col items-end gap-1 self-end max-w-[90%] sm:max-w-[82%] lg:max-w-[78%] min-w-0"
                    >
                      <div className="flex items-center gap-1 text-[11.5px] font-medium text-[#6B7280] mb-0.5">
                        <span>{activeThread.agentName}</span>
                        <span className="text-[10px] text-[#2A3B63]">✦</span>
                      </div>

                      <div className="rounded-xl border-[0.8px] border-[#E4E6EA] bg-white p-[14px_16px] shadow-2xs text-left min-w-0 max-w-full sm:max-w-[560px] break-words">
                        <p className="text-[13.5px] font-normal text-[#1C2741] leading-[20.25px] whitespace-pre-wrap">
                          {msg.text}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-[11.5px] text-[#8A9099] pr-1 mt-0.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.id, msg.text)}
                          className="hover:text-[#141C2E] transition-colors p-0.5 cursor-pointer"
                          title={isCopied ? "Copied!" : "Copy message"}
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLikedMap((prev) => ({
                              ...prev,
                              [msg.id]: isLiked ? null : "like",
                            }))
                          }
                          className={`hover:text-[#141C2E] transition-colors p-0.5 cursor-pointer ${
                            isLiked ? "text-[#2A3B63]" : ""
                          }`}
                          title="Helpful"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLikedMap((prev) => ({
                              ...prev,
                              [msg.id]: isDisliked ? null : "dislike",
                            }))
                          }
                          className={`hover:text-[#141C2E] transition-colors p-0.5 cursor-pointer ${
                            isDisliked ? "text-[#DC2626]" : ""
                          }`}
                          title="Not helpful"
                        >
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          className="hover:text-[#141C2E] transition-colors p-0.5 cursor-pointer"
                          title="Revise AI response"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[#8A9099] ml-1">{msg.time}</span>
                        <span className="flex items-center gap-0.5 text-[#6B7280] font-normal">
                          <Check className="w-3 h-3 text-[#6B7280]" />
                          <span>Read</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* COLUMN 3: CONVERSATION DETAILS FLYOUT PANEL (Matching Yedii App Inbox) */}
          {isDetailsOpen && activeThread && (
            <>
              <div
                className="xl:hidden absolute inset-0 bg-black/20 z-10"
                onClick={() => setIsDetailsOpen(false)}
                aria-hidden="true"
              />
              <div className="w-full max-w-[340px] sm:w-[320px] xl:w-[300px] h-full bg-white border-l border-[#E8E9EC] flex flex-col shrink-0 absolute right-0 top-0 bottom-0 z-20 shadow-lg xl:relative xl:shadow-none select-none">
                {/* 1. HEADER */}
                <div className="w-full min-h-[58px] px-4 py-3 flex items-center justify-between border-b border-[#F0F1F3] shrink-0 bg-white">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="w-8 h-8 rounded-full bg-[#E8EFFB] text-[#2F5FB8] flex items-center justify-center text-[13px] font-semibold shrink-0">
                      {getInitials(activeThread.customer)}
                    </div>
                    <div className="flex flex-col min-w-0 flex-1 pr-1">
                      <span className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px] truncate">
                        Conversation Details
                      </span>
                      <span className="text-[12.5px] font-normal text-[#6B7280] leading-tight truncate mt-0.5">
                        {activeThread.customer} · {activeThread.agentName}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDetailsOpen(false)}
                    className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#8A9099] hover:text-[#141C2E] transition-colors cursor-pointer shrink-0"
                    aria-label="Close conversation details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* 2. TAB LIST */}
                <div className="h-[40px] px-4 flex items-center gap-[18px] border-b border-[#F0F1F3] shrink-0 bg-white text-[13px]">
                  <button
                    type="button"
                    onClick={() => setDetailsTab("details")}
                    className={`h-full relative flex items-center transition-colors cursor-pointer ${
                      detailsTab === "details"
                        ? "font-semibold text-[#141C2E] border-b-2 border-[#141C2E]"
                        : "font-medium text-[#6B7280] hover:text-[#141C2E]"
                    }`}
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setDetailsTab("summary")}
                    className={`h-full relative flex items-center transition-colors cursor-pointer ${
                      detailsTab === "summary"
                        ? "font-semibold text-[#141C2E] border-b-2 border-[#141C2E]"
                        : "font-medium text-[#6B7280] hover:text-[#141C2E]"
                    }`}
                  >
                    Summary
                  </button>
                </div>

                {/* 3. TAB CONTENT */}
                <div className="flex-1 min-h-0 overflow-y-auto">
                  {detailsTab === "summary" ? (
                    <div className="p-4 flex flex-col gap-3">
                      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#141C2E]">
                        <Sparkles className="w-3.5 h-3.5 text-[#2A3B63]" />
                        <span>Quick Summary</span>
                      </div>
                      <p className="text-[13px] font-normal text-[#3A4049] leading-[20.15px]">
                        {activeThread.summary}
                      </p>
                      <div className="flex flex-col gap-[9px] pt-3 border-t border-[#F4F5F7] text-[12px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#8A9099]">Outcome</span>
                          <span
                            className={`font-medium text-[12.5px] ${
                              activeThread.status === "Resolved"
                                ? "text-[#1B7A57]"
                                : "text-[#B45309]"
                            }`}
                          >
                            {activeThread.status === "Resolved" ? "Resolved" : "Unresolved"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#8A9099]">Sentiment</span>
                          <span
                            className={`font-medium text-[12.5px] ${
                              activeThread.sentiment === "Positive"
                                ? "text-[#1B7A57]"
                                : activeThread.sentiment === "Negative"
                                ? "text-[#DC2626]"
                                : "text-[#4B5563]"
                            }`}
                          >
                            {activeThread.sentiment}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 flex flex-col gap-3">
                      <h3 className="text-[13px] font-semibold text-[#141C2E]">
                        Visitor Context
                      </h3>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#E8EFFB] text-[#2F5FB8] flex items-center justify-center text-[12px] font-semibold shrink-0">
                          {getInitials(activeThread.customer)}
                        </div>
                        <div className="flex flex-col min-w-0 flex-1">
                          <span className="text-[13px] font-medium text-[#141C2E] truncate">
                            {activeThread.customer}
                          </span>
                          <span className="text-[12px] font-normal text-[#6B7280] truncate">
                            {activeThread.email}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 pt-2 border-t border-[#F4F5F7] text-[12px]">
                        <div className="flex items-center justify-between">
                          <span className="text-[#8A9099]">Location</span>
                          <span className="text-[#22262E] font-medium">
                            {activeThread.country}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#8A9099]">Agent</span>
                          <span className="text-[#22262E] font-medium">
                            {activeThread.agentName}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#8A9099]">Messages</span>
                          <span className="text-[#22262E] font-medium">
                            {activeThread.messages.length}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#8A9099]">Status</span>
                          <button
                            type="button"
                            onClick={handleToggleStatus}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold cursor-pointer ${
                              activeThread.status === "Resolved"
                                ? "bg-[#EAF8EE] text-[#1B7A57]"
                                : "bg-amber-50 text-[#B45309]"
                            }`}
                          >
                            {activeThread.status === "Resolved" ? "Resolved" : "Unresolved"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
