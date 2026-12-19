"use client";

import React, { useState } from "react";
import { ArrowUpRight, Calendar, ChevronDown, Check } from "lucide-react";

const AGENTS = [
  "All agents",
  "Customer Support",
  "Technical Specialist",
  "Sales Inbound",
] as const;

const RANGES = ["Last 7 days", "Last 30 days", "Last 90 days"] as const;

interface RangeDataset {
  agents: string;
  agentsSub: string;
  messages: string;
  messagesDelta: string;
  conversations: string;
  conversationsDelta: string;
  resolved: string;
  resolvedDelta: string;
  satisfaction: string;
  satisfactionDelta: string;
  topRegion: string;
  topRegionPct: string;
  convPeakDay: string;
  msgPeakDay: string;
  convSeries: { label: string; value: number }[];
  msgSeries: { label: string; value: number }[];
  resolvedPct: number;
  resolvedCount: string;
  unresolvedCount: string;
  avgConfidence: number;
  confidenceLevels: {
    label: string;
    range: string;
    pct: number;
    responses: string;
    color: string;
  }[];
  countries: { code: string; name: string; count: string; pct: number }[];
  sentiment: { positive: number; neutral: number; negative: number; totalResponses: string };
}

const DATA_BY_RANGE: Record<(typeof RANGES)[number], RangeDataset> = {
  "Last 7 days": {
    agents: "4",
    agentsSub: "of 4 active agents",
    messages: "6,890",
    messagesDelta: "+12%",
    conversations: "1,420",
    conversationsDelta: "+9%",
    resolved: "78.4%",
    resolvedDelta: "+3.1 pts",
    satisfaction: "94.2%",
    satisfactionDelta: "+1.8 pts",
    topRegion: "United States",
    topRegionPct: "41%",
    convPeakDay: "Dec 18",
    msgPeakDay: "Dec 18",
    convSeries: [
      { label: "Dec 13", value: 145 },
      { label: "Dec 14", value: 178 },
      { label: "Dec 15", value: 162 },
      { label: "Dec 16", value: 215 },
      { label: "Dec 17", value: 232 },
      { label: "Dec 18", value: 268 },
      { label: "Dec 19", value: 220 },
    ],
    msgSeries: [
      { label: "Dec 13", value: 680 },
      { label: "Dec 14", value: 840 },
      { label: "Dec 15", value: 790 },
      { label: "Dec 16", value: 1050 },
      { label: "Dec 17", value: 1120 },
      { label: "Dec 18", value: 1340 },
      { label: "Dec 19", value: 1070 },
    ],
    resolvedPct: 78,
    resolvedCount: "1,113",
    unresolvedCount: "307",
    avgConfidence: 91,
    confidenceLevels: [
      { label: "High", range: "(80-100%)", pct: 76, responses: "1,079 responses", color: "#0FCB86" },
      { label: "Medium", range: "(50-79%)", pct: 18, responses: "256 responses", color: "#FFAE1F" },
      { label: "Low", range: "(0-49%)", pct: 6, responses: "85 responses", color: "#E44739" },
    ],
    countries: [
      { code: "us", name: "United States", count: "582", pct: 41 },
      { code: "in", name: "India", count: "340", pct: 24 },
      { code: "gb", name: "United Kingdom", count: "227", pct: 16 },
      { code: "de", name: "Germany", count: "156", pct: 11 },
    ],
    sentiment: { positive: 86, neutral: 10, negative: 4, totalResponses: "1,180 responses" },
  },
  "Last 30 days": {
    agents: "4",
    agentsSub: "of 4 active agents",
    messages: "29,180",
    messagesDelta: "+18%",
    conversations: "6,240",
    conversationsDelta: "+14%",
    resolved: "81.2%",
    resolvedDelta: "+4.2 pts",
    satisfaction: "95.1%",
    satisfactionDelta: "+2.1 pts",
    topRegion: "United States",
    topRegionPct: "42%",
    convPeakDay: "Dec 18",
    msgPeakDay: "Dec 18",
    convSeries: [
      { label: "Nov 30", value: 150 },
      { label: "Dec 6", value: 195 },
      { label: "Dec 12", value: 230 },
      { label: "Dec 18", value: 315 },
      { label: "Dec 24", value: 265 },
      { label: "Dec 31", value: 290 },
    ],
    msgSeries: [
      { label: "Nov 30", value: 710 },
      { label: "Dec 6", value: 920 },
      { label: "Dec 12", value: 1080 },
      { label: "Dec 18", value: 1480 },
      { label: "Dec 24", value: 1210 },
      { label: "Dec 31", value: 1360 },
    ],
    resolvedPct: 81,
    resolvedCount: "5,067",
    unresolvedCount: "1,173",
    avgConfidence: 93,
    confidenceLevels: [
      { label: "High", range: "(80-100%)", pct: 81, responses: "5,054 responses", color: "#0FCB86" },
      { label: "Medium", range: "(50-79%)", pct: 14, responses: "874 responses", color: "#FFAE1F" },
      { label: "Low", range: "(0-49%)", pct: 5, responses: "312 responses", color: "#E44739" },
    ],
    countries: [
      { code: "us", name: "United States", count: "2,620", pct: 42 },
      { code: "in", name: "India", count: "1,498", pct: 24 },
      { code: "gb", name: "United Kingdom", count: "936", pct: 15 },
      { code: "de", name: "Germany", count: "686", pct: 11 },
    ],
    sentiment: { positive: 89, neutral: 8, negative: 3, totalResponses: "4,920 responses" },
  },
  "Last 90 days": {
    agents: "4",
    agentsSub: "of 4 active agents",
    messages: "88,410",
    messagesDelta: "+24%",
    conversations: "18,950",
    conversationsDelta: "+21%",
    resolved: "83.6%",
    resolvedDelta: "+5.8 pts",
    satisfaction: "96.0%",
    satisfactionDelta: "+2.9 pts",
    topRegion: "United States",
    topRegionPct: "43%",
    convPeakDay: "Dec 18",
    msgPeakDay: "Dec 18",
    convSeries: [
      { label: "Oct 1", value: 130 },
      { label: "Oct 18", value: 185 },
      { label: "Nov 4", value: 215 },
      { label: "Nov 21", value: 260 },
      { label: "Dec 8", value: 305 },
      { label: "Dec 18", value: 345 },
    ],
    msgSeries: [
      { label: "Oct 1", value: 620 },
      { label: "Oct 18", value: 890 },
      { label: "Nov 4", value: 1020 },
      { label: "Nov 21", value: 1250 },
      { label: "Dec 8", value: 1460 },
      { label: "Dec 18", value: 1640 },
    ],
    resolvedPct: 84,
    resolvedCount: "15,842",
    unresolvedCount: "3,108",
    avgConfidence: 94,
    confidenceLevels: [
      { label: "High", range: "(80-100%)", pct: 84, responses: "15,918 responses", color: "#0FCB86" },
      { label: "Medium", range: "(50-79%)", pct: 12, responses: "2,274 responses", color: "#FFAE1F" },
      { label: "Low", range: "(0-49%)", pct: 4, responses: "758 responses", color: "#E44739" },
    ],
    countries: [
      { code: "us", name: "United States", count: "8,148", pct: 43 },
      { code: "in", name: "India", count: "4,358", pct: 23 },
      { code: "gb", name: "United Kingdom", count: "2,842", pct: 15 },
      { code: "de", name: "Germany", count: "2,084", pct: 11 },
    ],
    sentiment: { positive: 91, neutral: 7, negative: 2, totalResponses: "14,810 responses" },
  },
};

function ActivityAreaChart({
  points,
  strokeColor,
  gradientId,
}: {
  points: { label: string; value: number }[];
  strokeColor: string;
  gradientId: string;
}) {
  const width = 500;
  const height = 165;
  const padL = 36;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const rawMax = Math.max(...points.map((p) => p.value), 10);
  const yMax = Math.ceil(rawMax / 50) * 50;
  const yMid = Math.round(yMax / 2);

  const coords = points.map((pt, i) => {
    const x = padL + (i / Math.max(points.length - 1, 1)) * chartW;
    const y = padT + chartH - (pt.value / yMax) * chartH;
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    padT + chartH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + chartH).toFixed(1)} Z`;

  const peakPoint = coords.reduce((best, curr) => (curr.value > best.value ? curr : best), coords[0]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[165px] overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Horizontal Grid Lines */}
      {[0, 0.5, 1].map((ratio, idx) => {
        const y = padT + chartH * (1 - ratio);
        const label = ratio === 0 ? "0" : ratio === 0.5 ? String(yMid) : String(yMax);
        return (
          <g key={idx}>
            <line
              x1={padL}
              y1={y}
              x2={width - padR}
              y2={y}
              stroke="#F0F1F3"
              strokeDasharray={ratio === 0 ? undefined : "3 3"}
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={y + 3}
              textAnchor="end"
              className="fill-[#9AA0A8] text-[10px]"
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* Area & Line */}
      <path d={areaPath} fill={`url(#${gradientId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Data Points */}
      {coords.map((pt) => {
        const isPeak = pt.label === peakPoint.label;
        return (
          <g key={pt.label}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isPeak ? 4.5 : 3}
              fill={isPeak ? strokeColor : "#FFFFFF"}
              stroke={strokeColor}
              strokeWidth={isPeak ? 2 : 1.75}
            />
            <text
              x={pt.x}
              y={height - 6}
              textAnchor="middle"
              className="fill-[#9AA0A8] text-[10px]"
            >
              {pt.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ProductAnalyticsShowcase() {
  const [selectedAgent, setSelectedAgent] = useState<(typeof AGENTS)[number]>("All agents");
  const [isAgentMenuOpen, setIsAgentMenuOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState<(typeof RANGES)[number]>("Last 30 days");
  const [isRangeMenuOpen, setIsRangeMenuOpen] = useState(false);

  const data = DATA_BY_RANGE[selectedRange];

  // Donut math (matches AiResolutionCard.tsx)
  const size = 132;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const lenResolved = (data.resolvedPct / 100) * circumference;
  const lenUnresolved = ((100 - data.resolvedPct) / 100) * circumference;

  return (
    <div className="w-full bg-[#FBFBFC] rounded-none border border-[#E8E9EC] p-4 sm:p-5 shadow-sm flex flex-col gap-4 text-[#141C2E]">
      {/* TOP HEADER ROW (Matches AnalyticsPageContent.tsx) */}
      <div className="builder-preview-scope product-showcase-scope w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-col">
          <h2 className="text-[18px] font-semibold text-[#141C2E] leading-[23.4px] tracking-[-0.32px]">
            Analytics
          </h2>
          <p className="text-[13px] font-normal text-[#6B7280] leading-[18px] mt-0.5">
            Track your AI support performance and understand how your agents are helping customers.
          </p>
        </div>

        {/* RIGHT: ALL AGENTS DROPDOWN & DATE RANGE PICKER */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto relative z-30">
          {/* All agents dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsAgentMenuOpen((prev) => !prev);
                setIsRangeMenuOpen(false);
              }}
              className="h-[34px] px-3 rounded-lg border-[0.8px] border-[#E4E6EA] bg-white hover:bg-slate-50 text-[13px] font-medium text-[#141C2E] flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
            >
              <span>{selectedAgent}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>

            {isAgentMenuOpen && (
              <div className="absolute right-0 top-10 w-[190px] rounded-xl border-[0.8px] border-[#E4E5E8] bg-white shadow-lg p-1.5 z-40">
                {AGENTS.map((agent) => (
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

          {/* Date range picker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsRangeMenuOpen((prev) => !prev);
                setIsAgentMenuOpen(false);
              }}
              className="h-[34px] px-3 rounded-lg border-[0.8px] border-[#E4E6EA] bg-white hover:bg-slate-50 text-[13px] font-medium text-[#141C2E] flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
            >
              <Calendar className="w-3.5 h-3.5 text-[#6B7280]" />
              <span>{selectedRange} · GMT+05:30</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
            </button>

            {isRangeMenuOpen && (
              <div className="absolute right-0 top-10 w-[170px] rounded-xl border-[0.8px] border-[#E4E5E8] bg-white shadow-lg p-1.5 z-40">
                {RANGES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSelectedRange(r);
                      setIsRangeMenuOpen(false);
                    }}
                    className={`w-full px-2.5 py-1.5 rounded-lg text-left text-[12.5px] flex items-center justify-between cursor-pointer ${
                      selectedRange === r
                        ? "bg-[#F4F6FA] font-semibold text-[#141C2E]"
                        : "text-[#4A5058] hover:bg-slate-50"
                    }`}
                  >
                    <span>{r}</span>
                    {selectedRange === r && <Check className="w-3.5 h-3.5 text-[#141C2E]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* INNER ANALYTICS GRID */}
      <div className="builder-preview-scope product-showcase-scope w-full flex flex-col gap-4">
        {/* ROW 1: 6 TOP METRIC CARDS (Matches AnalyticsTopMetrics.tsx) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { title: "Agents", value: data.agents, sub: data.agentsSub, positive: false },
            {
              title: "Total messages",
              value: data.messages,
              delta: data.messagesDelta,
              sub: "vs previous period",
              positive: true,
            },
            {
              title: "Conversations",
              value: data.conversations,
              delta: data.conversationsDelta,
              sub: "vs previous period",
              positive: true,
            },
            {
              title: "AI resolved",
              value: data.resolved,
              delta: data.resolvedDelta,
              sub: "vs previous period",
              positive: true,
            },
            {
              title: "Satisfaction",
              value: data.satisfaction,
              delta: data.satisfactionDelta,
              sub: "vs previous period",
              positive: true,
            },
            {
              title: "Top region",
              value: data.topRegion,
              sub: `${data.topRegionPct} of conversations`,
              positive: false,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] pt-[14px] pb-[13px] px-[14px] flex flex-col justify-between shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] h-[99px]"
            >
              <span className="text-[12.5px] font-medium text-[#6B7280] leading-none">
                {card.title}
              </span>
              <span className="text-[20px] sm:text-[22px] font-semibold text-[#141C2E] leading-[26.4px] tracking-[-0.48px] truncate">
                {card.value}
              </span>
              <div className="flex items-center gap-1 text-[11.5px] truncate leading-none">
                {card.positive && card.delta && (
                  <span className="text-[#0FCB86] font-semibold inline-flex items-center shrink-0">
                    <ArrowUpRight className="w-3 h-3 mr-0.5" />
                    {card.delta}
                  </span>
                )}
                <span className="text-[#8A9099] truncate">{card.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ROW 2: CONVERSATION ACTIVITY & MESSAGE ACTIVITY CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Conversation Activity */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                  Conversation activity
                </h3>
                <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                  How many customer conversations your AI agents handled.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[16px] font-semibold text-[#141C2E] leading-none">
                  {data.conversations}
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-1">
                  Peak day: {data.convPeakDay}
                </div>
              </div>
            </div>
            <ActivityAreaChart
              points={data.convSeries}
              strokeColor="#141C2E"
              gradientId="convGradient"
            />
          </div>

          {/* Message Activity */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                  Message activity
                </h3>
                <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                  Total customer and AI messages exchanged.
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-[16px] font-semibold text-[#141C2E] leading-none">
                  {data.messages}
                </div>
                <div className="text-[11.5px] text-[#8A9099] mt-1">
                  Highest activity: {data.msgPeakDay}
                </div>
              </div>
            </div>
            <ActivityAreaChart
              points={data.msgSeries}
              strokeColor="#2563EB"
              gradientId="msgGradient"
            />
          </div>
        </div>

        {/* ROW 3: AI RESOLUTION & AI CONFIDENCE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* AI Resolution */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                AI resolution
              </h3>
              <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                How effectively Yedii AI resolves replies
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
              <div className="relative w-[132px] h-[132px] shrink-0 flex items-center justify-center">
                <svg width={size} height={size} className="transform -rotate-90">
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="#F3F4F6"
                    strokeWidth={strokeWidth}
                  />
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="#0FCB86"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${lenResolved} ${circumference}`}
                    strokeDashoffset={0}
                  />
                  <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="transparent"
                    stroke="#FFAE1F"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${lenUnresolved} ${circumference}`}
                    strokeDashoffset={-lenResolved}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[22px] font-semibold text-[#141C2E] leading-none">
                    {data.resolvedPct}%
                  </span>
                  <span className="text-[11px] text-[#8A9099] mt-1">AI resolved</span>
                </div>
              </div>

              <div className="flex-1 w-full flex flex-col gap-3">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="flex items-center gap-2 text-[#141C2E] font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0FCB86]" />
                    Resolved by AI
                  </span>
                  <span className="text-[#6B7280]">
                    <strong className="text-[#141C2E]">{data.resolvedCount}</strong> ({data.resolvedPct}%)
                  </span>
                </div>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="flex items-center gap-2 text-[#141C2E] font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFAE1F]" />
                    Escalated / Unresolved
                  </span>
                  <span className="text-[#6B7280]">
                    <strong className="text-[#141C2E]">{data.unresolvedCount}</strong> (
                    {100 - data.resolvedPct}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Confidence */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                  AI confidence
                </h3>
                <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                  How confident the AI was when answering
                </p>
              </div>
              <span className="text-[12.5px] font-semibold text-[#141C2E] shrink-0">
                Avg. {data.avgConfidence}%
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {data.confidenceLevels.map((lvl) => (
                <div key={lvl.label} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <div>
                      <span className="font-medium text-[#141C2E]">{lvl.label}</span>
                      <span className="text-[#9AA0A8] ml-1.5">{lvl.range}</span>
                    </div>
                    <span className="font-semibold text-[#141C2E]">{lvl.pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${lvl.pct}%`, backgroundColor: lvl.color }}
                    />
                  </div>
                  <span className="text-[11px] text-[#8A9099]">{lvl.responses}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ROW 4: USAGE BY COUNTRY & USER SATISFACTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Usage by country */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col gap-3.5">
            <div>
              <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                Usage by country
              </h3>
              <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                Where your support conversations originate
              </p>
            </div>
            <div className="space-y-3">
              {data.countries.map((c) => (
                <div key={c.code} className="space-y-1">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium text-[#141C2E] flex items-center gap-2">
                      <span className="w-5 h-3.5 rounded-sm bg-[#F4F5F7] border border-[#E4E6EA] text-[9px] font-bold text-[#4A5058] inline-flex items-center justify-center uppercase">
                        {c.code}
                      </span>
                      {c.name}
                    </span>
                    <span className="text-[#6B7280]">
                      <strong className="text-[#141C2E]">{c.count}</strong> ({c.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#141C2E] transition-all duration-500"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User satisfaction */}
          <div className="w-full bg-white rounded-xl border-[0.8px] border-[#E8E9EC] p-[18px] shadow-[0px_1px_2px_0px_rgba(16,24,40,0.03)] flex flex-col justify-between gap-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[14px] font-semibold text-[#141C2E] leading-tight">
                  User satisfaction
                </h3>
                <p className="text-[12.5px] text-[#8A9099] mt-0.5">
                  Feedback customers left on AI conversations
                </p>
              </div>
              <span className="text-[12px] text-[#8A9099] shrink-0">
                {data.sentiment.totalResponses}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-[26px] font-semibold text-[#141C2E] leading-none">
                {data.satisfaction}
              </span>
              <span className="text-[12px] font-medium text-[#0FCB86]">Positive CSAT</span>
            </div>

            <div className="space-y-2.5">
              {[
                { label: "Positive", pct: data.sentiment.positive, color: "#0FCB86" },
                { label: "Neutral", pct: data.sentiment.neutral, color: "#FFAE1F" },
                { label: "Negative", pct: data.sentiment.negative, color: "#E44739" },
              ].map((s) => (
                <div key={s.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#4A5058] font-medium">{s.label}</span>
                    <span className="text-[#141C2E] font-semibold">{s.pct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${s.pct}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
