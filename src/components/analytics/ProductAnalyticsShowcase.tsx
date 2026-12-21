"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const AGENTS = [
  "All agents",
  "Customer Support",
  "Technical Specialist",
  "Sales Inbound",
] as const;

const RANGES = [
  "This month GMT+05:30",
  "Last 7 days",
  "Last 90 days",
] as const;

type AgentKey = (typeof AGENTS)[number];
type RangeKey = (typeof RANGES)[number];

interface CountryRow {
  flag: string;
  name: string;
  code: string;
  convs: number;
  share: string;
  barPct: number;
}

const ALL_COUNTRIES: CountryRow[] = [
  { flag: "🇮🇳", name: "India", code: "IN", convs: 12, share: "33.3%", barPct: 33.3 },
  { flag: "🇸🇬", name: "Singapore", code: "SG", convs: 4, share: "11.1%", barPct: 11.1 },
  { flag: "🇺🇸", name: "United States", code: "US", convs: 3, share: "8.3%", barPct: 8.3 },
  { flag: "🇲🇦", name: "Morocco", code: "MA", convs: 2, share: "5.6%", barPct: 5.6 },
  { flag: "🇦🇫", name: "Afghanistan", code: "AF", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇦🇽", name: "Åland Islands", code: "AX", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇦🇱", name: "Albania", code: "AL", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇩🇿", name: "Algeria", code: "DZ", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇦🇷", name: "Argentina", code: "AR", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇦🇺", name: "Australia", code: "AU", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇧🇷", name: "Brazil", code: "BR", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇨🇦", name: "Canada", code: "CA", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇩🇪", name: "Germany", code: "DE", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇫🇷", name: "France", code: "FR", convs: 0, share: "0.0%", barPct: 0 },
  { flag: "🇬🇧", name: "United Kingdom", code: "GB", convs: 0, share: "0.0%", barPct: 0 },
];

const ACTIVITY_BY_RANGE: Record<
  RangeKey,
  {
    date: string;
    label: string;
    conversations: number;
    messages: number;
  }[]
> = {
  "This month GMT+05:30": [
    { date: "Nov 30", label: "Mon, Nov 30", conversations: 0, messages: 0 },
    { date: "Dec 2", label: "Wed, Dec 2", conversations: 0, messages: 0 },
    { date: "Dec 4", label: "Fri, Dec 4", conversations: 0, messages: 0 },
    { date: "Dec 6", label: "Sun, Dec 6", conversations: 1, messages: 3 },
    { date: "Dec 7", label: "Mon, Dec 7", conversations: 4, messages: 19 },
    { date: "Dec 8", label: "Tue, Dec 8", conversations: 4, messages: 10 },
    { date: "Dec 9", label: "Wed, Dec 9", conversations: 0, messages: 1 },
    { date: "Dec 10", label: "Thu, Dec 10", conversations: 1, messages: 3 },
    { date: "Dec 11", label: "Fri, Dec 11", conversations: 0, messages: 0 },
    { date: "Dec 12", label: "Sat, Dec 12", conversations: 4, messages: 9 },
    { date: "Dec 13", label: "Sun, Dec 13", conversations: 9, messages: 30 },
    { date: "Dec 14", label: "Mon, Dec 14", conversations: 4, messages: 9 },
    { date: "Dec 15", label: "Tue, Dec 15", conversations: 1, messages: 1 },
    { date: "Dec 16", label: "Wed, Dec 16", conversations: 1, messages: 1 },
    { date: "Dec 17", label: "Thu, Dec 17", conversations: 4, messages: 9 },
    { date: "Dec 18", label: "Fri, Dec 18", conversations: 0, messages: 0 },
    { date: "Dec 19", label: "Sat, Dec 19", conversations: 1, messages: 1 },
    { date: "Dec 20", label: "Sun, Dec 20", conversations: 1, messages: 1 },
    { date: "Dec 24", label: "Thu, Dec 24", conversations: 0, messages: 0 },
    { date: "Dec 30", label: "Wed, Dec 30", conversations: 0, messages: 0 },
    { date: "Dec 31", label: "Thu, Dec 31", conversations: 0, messages: 0 },
  ],
  "Last 7 days": [
    { date: "Dec 15", label: "Tue, Dec 15", conversations: 1, messages: 4 },
    { date: "Dec 16", label: "Wed, Dec 16", conversations: 3, messages: 11 },
    { date: "Dec 17", label: "Thu, Dec 17", conversations: 4, messages: 14 },
    { date: "Dec 18", label: "Fri, Dec 18", conversations: 2, messages: 8 },
    { date: "Dec 19", label: "Sat, Dec 19", conversations: 5, messages: 16 },
    { date: "Dec 20", label: "Sun, Dec 20", conversations: 2, messages: 6 },
    { date: "Dec 21", label: "Mon, Dec 21", conversations: 3, messages: 9 },
  ],
  "Last 90 days": [
    { date: "Oct 1", label: "Thu, Oct 1", conversations: 6, messages: 21 },
    { date: "Oct 15", label: "Thu, Oct 15", conversations: 12, messages: 42 },
    { date: "Nov 1", label: "Sun, Nov 1", conversations: 15, messages: 54 },
    { date: "Nov 15", label: "Sun, Nov 15", conversations: 11, messages: 38 },
    { date: "Dec 1", label: "Tue, Dec 1", conversations: 18, messages: 62 },
    { date: "Dec 13", label: "Sun, Dec 13", conversations: 24, messages: 85 },
    { date: "Dec 21", label: "Mon, Dec 21", conversations: 14, messages: 48 },
  ],
};

interface RangeMetrics {
  agentsCount: number;
  totalMessages: number;
  conversations: number;
  aiResolvedPct: string;
  satisfactionPct: string;
  topRegion: string;
  topRegionShare: string;
  msgDelta: string;
  convDelta: string;
  resolvedDelta: string;
  satDelta: string;
  peakDay: string;
  resolvedCount: number;
  unresolvedCount: number;
  avgConfidence: number;
  confHigh: { pct: number; count: number };
  confMed: { pct: number; count: number };
  confLow: { pct: number; count: number };
  satPositive: { pct: number; count: number };
  satNeutral: { pct: number; count: number };
  satNegative: { pct: number; count: number };
  avgResponseTime: string;
  avgConvLength: string;
  unresolvedQuestions: number;
}

const METRICS_BY_RANGE: Record<RangeKey, RangeMetrics> = {
  "This month GMT+05:30": {
    agentsCount: 1,
    totalMessages: 109,
    conversations: 36,
    aiResolvedPct: "85.9%",
    satisfactionPct: "7.5%",
    topRegion: "India",
    topRegionShare: "33.3% of conversations",
    msgDelta: "+100%",
    convDelta: "+100%",
    resolvedDelta: "-0.1 pts",
    satDelta: "-0.1 pts",
    peakDay: "Dec 13",
    resolvedCount: 27,
    unresolvedCount: 27,
    avgConfidence: 64,
    confHigh: { pct: 0, count: 0 },
    confMed: { pct: 85, count: 46 },
    confLow: { pct: 15, count: 8 },
    satPositive: { pct: 7, count: 4 },
    satNeutral: { pct: 93, count: 50 },
    satNegative: { pct: 0, count: 0 },
    avgResponseTime: "12.5s",
    avgConvLength: "3 msgs",
    unresolvedQuestions: 26,
  },
  "Last 7 days": {
    agentsCount: 1,
    totalMessages: 68,
    conversations: 20,
    aiResolvedPct: "88.2%",
    satisfactionPct: "14.0%",
    topRegion: "India",
    topRegionShare: "40.0% of conversations",
    msgDelta: "+24%",
    convDelta: "+18%",
    resolvedDelta: "+2.3 pts",
    satDelta: "+1.2 pts",
    peakDay: "Dec 19",
    resolvedCount: 16,
    unresolvedCount: 12,
    avgConfidence: 71,
    confHigh: { pct: 25, count: 7 },
    confMed: { pct: 64, count: 18 },
    confLow: { pct: 11, count: 3 },
    satPositive: { pct: 14, count: 4 },
    satNeutral: { pct: 86, count: 24 },
    satNegative: { pct: 0, count: 0 },
    avgResponseTime: "8.4s",
    avgConvLength: "3.4 msgs",
    unresolvedQuestions: 11,
  },
  "Last 90 days": {
    agentsCount: 1,
    totalMessages: 350,
    conversations: 100,
    aiResolvedPct: "84.4%",
    satisfactionPct: "11.2%",
    topRegion: "India",
    topRegionShare: "36.0% of conversations",
    msgDelta: "+142%",
    convDelta: "+116%",
    resolvedDelta: "+4.1 pts",
    satDelta: "+0.8 pts",
    peakDay: "Dec 13",
    resolvedCount: 78,
    unresolvedCount: 64,
    avgConfidence: 68,
    confHigh: { pct: 18, count: 25 },
    confMed: { pct: 70, count: 100 },
    confLow: { pct: 12, count: 17 },
    satPositive: { pct: 11, count: 16 },
    satNeutral: { pct: 87, count: 123 },
    satNegative: { pct: 2, count: 3 },
    avgResponseTime: "10.8s",
    avgConvLength: "3.5 msgs",
    unresolvedQuestions: 58,
  },
};

function DarkChartTooltip({
  active,
  payload,
  unit,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { label: string } }>;
  unit: string;
}) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0];
  return (
    <div
      className="bg-[#141C2E] text-white px-3 py-2 shadow-lg text-center pointer-events-none"
      style={{ borderRadius: "8px" }}
    >
      <div className="text-[11.5px] font-semibold leading-tight">
        {item.payload.label}
      </div>
      <div className="text-[11px] text-zinc-300 mt-0.5 tabular-nums">
        {item.value} {unit}
      </div>
    </div>
  );
}

export function ProductAnalyticsShowcase() {
  const [selectedAgent, setSelectedAgent] = useState<AgentKey>("All agents");
  const [selectedRange, setSelectedRange] = useState<RangeKey>(
    "This month GMT+05:30"
  );
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");

  useEffect(() => {
    if (!isCountryModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCountryModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isCountryModalOpen]);

  const metrics = METRICS_BY_RANGE[selectedRange];
  const activity = useMemo(() => {
    const base = ACTIVITY_BY_RANGE[selectedRange];
    const mult =
      selectedAgent === "All agents"
        ? 1
        : selectedAgent === "Customer Support"
        ? 0.75
        : selectedAgent === "Technical Specialist"
        ? 0.55
        : 0.4;
    if (mult === 1) return base;
    return base.map((d) => ({
      ...d,
      conversations: Math.round(d.conversations * mult),
      messages: Math.round(d.messages * mult),
    }));
  }, [selectedRange, selectedAgent]);

  const totalReplies = metrics.resolvedCount + metrics.unresolvedCount;
  const pctResolved =
    totalReplies > 0 ? metrics.resolvedCount / totalReplies : 0;
  const pctUnresolved =
    totalReplies > 0 ? metrics.unresolvedCount / totalReplies : 0;
  const resolvedDisplayPct = Math.round(pctResolved * 100);
  const unresolvedDisplayPct = Math.round(pctUnresolved * 100);

  // Donut geometry matching Yedii_Application AiResolutionCard.tsx
  const size = 140;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const lenResolved = circumference * pctResolved;
  const lenUnresolved = circumference * pctUnresolved;

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return ALL_COUNTRIES;
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const satTotal =
    metrics.satPositive.count +
    metrics.satNeutral.count +
    metrics.satNegative.count;

  const isDeltaPositive = (d: string) => d.startsWith("+");

  return (
    <div
      className="product-showcase-scope w-full max-w-[1216px] mx-auto bg-[#FBFBFC] border border-[#E8E9EC] p-4 sm:p-6 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.04)] flex flex-col gap-4 font-sans text-[#141C2E]"
      style={{ borderRadius: "16px" }}
    >
      {/* TOP ROW: TITLE, SUBTITLE & HEADER CONTROLS */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
        <div className="flex flex-col">
          <h2 className="text-[18px] font-semibold text-[#141C2E] leading-[23.4px] tracking-[-0.32px]">
            Analytics
          </h2>
          <p className="text-[13px] font-normal text-[#6B7280] leading-[18px] mt-0.5">
            Track your AI support performance and understand how your agents are
            helping customers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          {/* All agents dropdown */}
          <div className="relative">
            <select
              aria-label="Filter by agent"
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value as AgentKey)}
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
              onChange={(e) => setSelectedRange(e.target.value as RangeKey)}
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

      {/* 6 KPI TOP METRIC CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Agents */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            Agents
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] tabular-nums">
            {metrics.agentsCount}
          </span>
          <span className="text-[12px] text-[#6B7280] leading-none truncate">
            of {metrics.agentsCount} agents
          </span>
        </div>

        {/* Total messages */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            Total messages
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] tabular-nums">
            {metrics.totalMessages.toLocaleString()}
          </span>
          <div className="flex items-center gap-1 text-[11.5px] leading-none truncate">
            <span className="inline-flex items-center font-semibold text-[#0FCB86] shrink-0">
              <ArrowUpRight className="w-3 h-3" />
              {metrics.msgDelta}
            </span>
            <span className="text-[#8A9099] truncate">vs previous period</span>
          </div>
        </div>

        {/* Conversations */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            Conversations
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] tabular-nums">
            {metrics.conversations.toLocaleString()}
          </span>
          <div className="flex items-center gap-1 text-[11.5px] leading-none truncate">
            <span className="inline-flex items-center font-semibold text-[#0FCB86] shrink-0">
              <ArrowUpRight className="w-3 h-3" />
              {metrics.convDelta}
            </span>
            <span className="text-[#8A9099] truncate">vs previous period</span>
          </div>
        </div>

        {/* AI resolved */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            AI resolved
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] tabular-nums">
            {metrics.aiResolvedPct}
          </span>
          <div className="flex items-center gap-1 text-[11.5px] leading-none truncate">
            <span
              className={`inline-flex items-center font-semibold shrink-0 ${
                isDeltaPositive(metrics.resolvedDelta)
                  ? "text-[#0FCB86]"
                  : "text-[#E44739]"
              }`}
            >
              {isDeltaPositive(metrics.resolvedDelta) ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {metrics.resolvedDelta}
            </span>
            <span className="text-[#8A9099] truncate">vs previous period</span>
          </div>
        </div>

        {/* Satisfaction */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            Satisfaction
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] tabular-nums">
            {metrics.satisfactionPct}
          </span>
          <div className="flex items-center gap-1 text-[11.5px] leading-none truncate">
            <span
              className={`inline-flex items-center font-semibold shrink-0 ${
                isDeltaPositive(metrics.satDelta)
                  ? "text-[#0FCB86]"
                  : "text-[#E44739]"
              }`}
            >
              {isDeltaPositive(metrics.satDelta) ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {metrics.satDelta}
            </span>
            <span className="text-[#8A9099] truncate">vs previous period</span>
          </div>
        </div>

        {/* Top region */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99.2px] hover:border-[#D0D5DD] transition-colors"
          style={{ borderRadius: "12px" }}
        >
          <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
            Top region
          </span>
          <span className="text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] truncate">
            {metrics.topRegion}
          </span>
          <span className="text-[12px] text-[#6B7280] leading-none truncate">
            {metrics.topRegionShare}
          </span>
        </div>
      </div>

      {/* ACTIVITY CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Conversation activity */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col gap-4"
          style={{ borderRadius: "12px" }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
                Conversation activity
              </h3>
              <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
                How many customer conversations your AI agents handled.
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[18px] font-semibold text-[#141C2E] leading-tight tabular-nums">
                {metrics.conversations}
              </div>
              <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                Peak day: {metrics.peakDay}
              </div>
            </div>
          </div>

          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={activity}
                margin={{ top: 10, right: 10, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F0F1F3"
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#8A9099" }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#8A9099" }}
                />
                <Tooltip
                  content={<DarkChartTooltip unit="conversations" />}
                  cursor={{
                    stroke: "#9CA3AF",
                    strokeWidth: 1,
                    strokeDasharray: "3 3",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="conversations"
                  stroke="#141C2E"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: "#141C2E", stroke: "#fff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Message activity */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col gap-4"
          style={{ borderRadius: "12px" }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
                Message activity
              </h3>
              <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
                Total customer and AI messages exchanged.
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[18px] font-semibold text-[#141C2E] leading-tight tabular-nums">
                {metrics.totalMessages}
              </div>
              <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                Highest activity: {metrics.peakDay}
              </div>
            </div>
          </div>

          <div className="w-full h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activity}
                margin={{ top: 10, right: 10, left: -24, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F0F1F3"
                />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#8A9099" }}
                  interval="preserveStartEnd"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#8A9099" }}
                />
                <Tooltip
                  content={<DarkChartTooltip unit="messages" />}
                  cursor={{ fill: "rgba(20, 28, 46, 0.04)" }}
                />
                <Bar
                  dataKey="messages"
                  fill="#141C2E"
                  barSize={8}
                  radius={[4, 4, 4, 4]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI RESOLUTION & AI CONFIDENCE ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* AI resolution donut */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] min-h-[250px]"
          style={{ borderRadius: "12px" }}
        >
          <div>
            <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
              AI resolution
            </h3>
            <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
              How effectively Yedii AI resolves replies
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mt-4 my-auto">
            {/* SVG Donut */}
            <div className="relative w-[140px] h-[140px] shrink-0 flex items-center justify-center">
              <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="-rotate-90"
              >
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#F0F1F3"
                  strokeWidth={strokeWidth}
                />
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#0FCB86"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${lenResolved} ${circumference}`}
                  strokeDashoffset={0}
                />
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#FFAE1F"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${lenUnresolved} ${circumference}`}
                  strokeDashoffset={-lenResolved}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[22px] font-semibold text-[#141C2E] leading-none tabular-nums">
                  {resolvedDisplayPct}%
                </span>
                <span className="text-[11px] text-[#8A9099] mt-1">
                  AI resolved
                </span>
              </div>
            </div>

            {/* Right Legend Breakdown */}
            <div className="flex-1 w-full space-y-3 text-[13px]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#141C2E]">
                  <span className="w-2 h-2 rounded-[2px] bg-[#0FCB86] shrink-0" />
                  <span>Resolved</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-semibold text-[#141C2E]">
                    {metrics.resolvedCount}
                  </span>
                  <span className="text-[#8A9099] w-9 text-right">
                    {resolvedDisplayPct}%
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#141C2E]">
                  <span className="w-2 h-2 rounded-[2px] bg-[#FFAE1F] shrink-0" />
                  <span>Unresolved</span>
                </div>
                <div className="flex items-center gap-4 tabular-nums">
                  <span className="font-semibold text-[#141C2E]">
                    {metrics.unresolvedCount}
                  </span>
                  <span className="text-[#8A9099] w-9 text-right">
                    {unresolvedDisplayPct}%
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F0F1F3] flex items-center justify-between">
                <span className="text-[#8A9099]">Total replies</span>
                <span className="font-semibold text-[#141C2E] tabular-nums">
                  {totalReplies}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* AI confidence */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] min-h-[250px]"
          style={{ borderRadius: "12px" }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
                AI confidence
              </h3>
              <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
                How confident the AI was when answering
              </p>
            </div>
            <span className="text-[12.5px] font-semibold text-[#141C2E] tabular-nums shrink-0">
              Avg. {metrics.avgConfidence}%
            </span>
          </div>

          <div className="space-y-4 mt-4 my-auto">
            {[
              {
                label: "High",
                color: "#0FCB86",
                pct: metrics.confHigh.pct,
                count: metrics.confHigh.count,
              },
              {
                label: "Medium",
                color: "#FFAE1F",
                pct: metrics.confMed.pct,
                count: metrics.confMed.count,
              },
              {
                label: "Low",
                color: "#E44739",
                pct: metrics.confLow.pct,
                count: metrics.confLow.count,
              },
            ].map((tier) => (
              <div key={tier.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-medium text-[#141C2E]">
                    {tier.label}
                  </span>
                  <span className="font-semibold text-[#141C2E] tabular-nums">
                    {tier.pct}%
                  </span>
                </div>
                <div className="w-full h-[6px] bg-[#F0F1F3] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${tier.pct}%`,
                      backgroundColor: tier.color,
                    }}
                  />
                </div>
                <div className="text-[11.5px] text-[#8A9099] tabular-nums">
                  {tier.count} responses
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: USAGE BY COUNTRY + SATISFACTION & PERFORMANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Usage by country */}
        <div
          className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)]"
          style={{ borderRadius: "12px" }}
        >
          <div>
            <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
              Usage by country
            </h3>
            <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
              Where your conversations come from
            </p>

            <div className="mt-4 flex items-center justify-between text-[11.5px] font-medium text-[#8A9099] pb-2 border-b border-[#F0F1F3]">
              <span>Country</span>
              <div className="flex items-center gap-6">
                <span className="w-10 text-right">Convs.</span>
                <span className="w-11 text-right">Share</span>
              </div>
            </div>

            <div className="divide-y divide-[#F6F7F8]">
              {ALL_COUNTRIES.slice(0, 6).map((c) => (
                <div
                  key={c.code}
                  className="py-2.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <span className="text-base leading-none shrink-0">
                      {c.flag}
                    </span>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[12.5px]">
                        <span className="font-medium text-[#141C2E] truncate">
                          {c.name}
                        </span>
                        <span className="text-[10.5px] text-[#8A9099] font-medium">
                          {c.code}
                        </span>
                      </div>
                      <div className="w-full h-[3px] bg-[#F0F1F3] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#141C2E] rounded-full transition-all duration-300"
                          style={{ width: `${Math.max(c.barPct, 0)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-[12.5px] tabular-nums shrink-0">
                    <span className="font-semibold text-[#141C2E] w-10 text-right">
                      {c.convs}
                    </span>
                    <span className="text-[#6B7280] w-11 text-right">
                      {c.share}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCountryModalOpen(true)}
            className="mt-3 pt-3 border-t border-[#F0F1F3] text-center text-[12.5px] font-medium text-[#141C2E] hover:text-black transition-colors cursor-pointer"
          >
            View all 250 countries →
          </button>
        </div>

        {/* Right Stacked Column: User Satisfaction + AI Performance */}
        <div className="flex flex-col gap-4">
          {/* User satisfaction */}
          <div
            className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] space-y-4"
            style={{ borderRadius: "12px" }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
                  User satisfaction
                </h3>
                <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
                  Feedback customers left on AI conversations
                </p>
              </div>
              <span className="text-[12px] text-[#8A9099] tabular-nums shrink-0">
                {satTotal} responses
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-baseline gap-1.5">
                <span className="text-[22px] font-semibold text-[#141C2E] leading-none tabular-nums">
                  {metrics.satPositive.pct}%
                </span>
                <span className="text-[12.5px] text-[#6B7280]">
                  satisfaction
                </span>
              </div>

              <div className="w-full h-[8px] rounded-[3px] bg-[#F0F1F3] overflow-hidden flex">
                <div
                  className="h-full bg-[#0FCB86] transition-all duration-300"
                  style={{ width: `${metrics.satPositive.pct}%` }}
                />
                <div
                  className="h-full bg-[#9CA3AF] transition-all duration-300"
                  style={{ width: `${metrics.satNeutral.pct}%` }}
                />
                <div
                  className="h-full bg-[#E44739] transition-all duration-300"
                  style={{ width: `${metrics.satNegative.pct}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] pt-0.5 tabular-nums">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0FCB86]" />
                  <span className="text-[#6B7280]">Positive</span>
                  <span className="font-semibold text-[#141C2E]">
                    {metrics.satPositive.pct}%
                  </span>
                  <span className="text-[#8A9099]">
                    · {metrics.satPositive.count}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#9CA3AF]" />
                  <span className="text-[#6B7280]">Neutral</span>
                  <span className="font-semibold text-[#141C2E]">
                    {metrics.satNeutral.pct}%
                  </span>
                  <span className="text-[#8A9099]">
                    · {metrics.satNeutral.count}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#E44739]" />
                  <span className="text-[#6B7280]">Negative</span>
                  <span className="font-semibold text-[#141C2E]">
                    {metrics.satNegative.pct}%
                  </span>
                  <span className="text-[#8A9099]">
                    · {metrics.satNegative.count}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* AI performance */}
          <div
            className="w-full bg-white border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex-1 flex flex-col justify-between"
            style={{ borderRadius: "12px" }}
          >
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight tracking-[-0.14px]">
                AI performance
              </h3>
              <p className="text-[12.5px] font-normal text-[#8A9099] leading-tight mt-1">
                How Yedii AI responds across conversations
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-4 mt-auto">
              <div>
                <div className="text-[12px] text-[#6B7280]">
                  Avg. response time
                </div>
                <div className="text-[18px] font-semibold text-[#141C2E] mt-1 tabular-nums leading-tight">
                  {metrics.avgResponseTime}
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                  From customer message to AI reply
                </div>
              </div>

              <div>
                <div className="text-[12px] text-[#6B7280]">
                  Avg. conversation length
                </div>
                <div className="text-[18px] font-semibold text-[#141C2E] mt-1 tabular-nums leading-tight">
                  {metrics.avgConvLength}
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                  Messages per conversation
                </div>
              </div>

              <div>
                <div className="text-[12px] text-[#6B7280]">
                  Unresolved questions
                </div>
                <div className="text-[18px] font-semibold text-[#141C2E] mt-1 tabular-nums leading-tight">
                  {metrics.unresolvedQuestions}
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                  AI couldn&apos;t find an answer
                </div>
              </div>

              <div>
                <div className="text-[12px] text-[#6B7280]">
                  Avg. AI confidence
                </div>
                <div className="text-[18px] font-semibold text-[#141C2E] mt-1 tabular-nums leading-tight">
                  {metrics.avgConfidence}%
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-0.5">
                  Across all AI responses
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* USAGE BY COUNTRY MODAL (Matches screenshot 4) */}
      {isCountryModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="country-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141C2E]/25 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCountryModalOpen(false);
          }}
        >
          <div
            className="w-full max-w-[440px] bg-white border border-[#E8E9EC] shadow-[0_24px_60px_-15px_rgba(20,28,46,0.25)] overflow-hidden flex flex-col max-h-[80vh]"
            style={{ borderRadius: "16px" }}
          >
            {/* Modal Header */}
            <div className="p-5 pb-4 flex items-start justify-between gap-3">
              <div>
                <h3
                  id="country-modal-title"
                  className="text-[16px] font-semibold text-[#141C2E] leading-tight"
                >
                  Usage by country
                </h3>
                <p className="text-[12.5px] text-[#6B7280] mt-1">
                  See how your customers are distributed across countries.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCountryModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 flex items-center justify-center border border-[#141C2E] text-[#141C2E] hover:bg-zinc-50 transition-colors cursor-pointer shrink-0"
                style={{ borderRadius: "8px" }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="px-5 pb-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8A9099] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search countries..."
                  className="w-full h-[38px] pl-9 pr-3 bg-white border border-[#E4E5E8] text-[13px] text-[#141C2E] placeholder:text-[#8A9099] focus:outline-none focus:border-[#141C2E] transition-colors"
                  style={{ borderRadius: "8px" }}
                />
              </div>
              <div className="text-[11.5px] text-[#8A9099] mt-2.5">
                250 countries · 21 conversations
              </div>
            </div>

            {/* Column Header */}
            <div className="px-5 py-2 border-y border-[#F0F1F3] bg-[#FAFAFB] flex items-center justify-between text-[11.5px] font-medium text-[#8A9099]">
              <span>Country</span>
              <div className="flex items-center gap-6">
                <span className="w-16 text-right">Conversations</span>
                <span className="w-11 text-right">Share</span>
              </div>
            </div>

            {/* Scrollable Country List */}
            <div className="px-5 py-1 overflow-y-auto divide-y divide-[#F6F7F8]">
              {filteredCountries.map((c) => (
                <div
                  key={c.code}
                  className="py-2.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2.5 flex-1 min-w-0">
                    <span className="text-base leading-none shrink-0">
                      {c.flag}
                    </span>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[12.5px]">
                        <span className="font-medium text-[#141C2E] truncate">
                          {c.name}
                        </span>
                        <span className="text-[10.5px] text-[#8A9099] font-medium">
                          {c.code}
                        </span>
                      </div>
                      <div className="w-full h-[3px] bg-[#F0F1F3] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#141C2E] rounded-full"
                          style={{ width: `${Math.max(c.barPct, 0)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-[12.5px] tabular-nums shrink-0">
                    <span className="font-semibold text-[#141C2E] w-16 text-right">
                      {c.convs}
                    </span>
                    <span className="text-[#6B7280] w-11 text-right">
                      {c.share}
                    </span>
                  </div>
                </div>
              ))}
              {filteredCountries.length === 0 && (
                <div className="py-8 text-center text-[13px] text-[#8A9099]">
                  No countries match &ldquo;{countrySearch}&rdquo;.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
