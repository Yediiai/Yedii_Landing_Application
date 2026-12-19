import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, ShieldCheck, Globe, Smile } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductAnalyticsShowcase } from "@/components/analytics/ProductAnalyticsShowcase";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Agent Analytics | Resolution Rates, Sentiment & CSAT",
  description:
    "Monitor AI agent resolution rates, conversation volume, customer satisfaction, confidence scores, and geographic usage in real time.",
  alternates: { canonical: `${SITE_URL}/agent-analytics` },
  openGraph: {
    title: "Yedii Agent Analytics | Real-Time AI Support Insights",
    description:
      "Filter by AI agent and date range to measure resolution rates, sentiment, and user satisfaction.",
    url: `${SITE_URL}/agent-analytics`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Agent Analytics" }],
  },
};

const ANALYTICS_PILLARS = [
  {
    icon: BarChart3,
    title: "Conversation & Message Volume",
    desc: "Track daily conversation and message trends filtered by individual AI agent and custom date ranges.",
  },
  {
    icon: ShieldCheck,
    title: "AI Resolution & Confidence",
    desc: "Measure how many inquiries are resolved autonomously vs. escalated, alongside retrieval confidence.",
  },
  {
    icon: Smile,
    title: "Sentiment & User Satisfaction",
    desc: "Monitor customer satisfaction (CSAT) and positive/negative sentiment shifts across support threads.",
  },
  {
    icon: Globe,
    title: "Usage by Country",
    desc: "See where your customers are reaching out from to optimize regional coverage and language support.",
  },
];

export default function AgentAnalyticsPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1 product-showcase-scope">
        {/* Hero */}
        <section className="pt-24 pb-8 md:pt-28 md:pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/85 border border-[#E8E9EC] text-xs font-semibold text-[#141C2E] mb-4 shadow-2xs">
            Agent Analytics
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-[52px] font-bold tracking-tight text-[#141C2E] leading-[1.1] max-w-4xl mx-auto">
            Measure Resolution, Sentiment, and AI Performance in Real Time.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#565C66] max-w-2xl mx-auto leading-relaxed">
            Understand how your AI agents perform across every conversation. Filter by agent and
            time range to track resolution rates, confidence scores, and customer satisfaction.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#analytics-preview"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#141C2E] text-white text-sm font-semibold hover:bg-black transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Explore Agent Analytics</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="https://app.yedii.com/signup"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-white text-[#141C2E] text-sm font-semibold border border-[#E0E2E6] hover:bg-zinc-50 transition-colors inline-flex items-center justify-center shadow-2xs"
            >
              Get Started
            </Link>
          </div>
        </section>

        {/* Interactive Showcase */}
        <section id="analytics-preview" className="pb-10 md:pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <ProductAnalyticsShowcase />
        </section>

        {/* Alternating Card + Content Deep-Dive Sections */}
        <section className="py-10 md:py-12 px-4 sm:px-6 lg:px-8 border-t border-zinc-200/70">
          <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
            {/* 1. Conversation & Message Activity (Card Left, Content Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 bg-[#FBFBFC] border border-[#E8E9EC] p-4 sm:p-5 shadow-xs">
                <div className="builder-preview-scope product-showcase-scope bg-white rounded-xl border border-[#E8E9EC] p-5 space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#141C2E]">
                        Conversation activity
                      </h3>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Daily customer threads handled by AI agents
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#EAF8EE] text-[#15803D] text-[11px] font-semibold">
                      +14% vs last month
                    </span>
                  </div>

                  <div className="pt-2">
                    <svg viewBox="0 0 420 140" className="w-full h-[140px] overflow-visible">
                      <defs>
                        <linearGradient id="deepDiveFreqGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#141C2E" stopOpacity="0.16" />
                          <stop offset="100%" stopColor="#141C2E" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      {[0, 0.5, 1].map((r, i) => {
                        const y = 12 + 98 * (1 - r);
                        const lbl = r === 0 ? "0" : r === 0.5 ? "175" : "350";
                        return (
                          <g key={i}>
                            <line
                              x1="32"
                              y1={y}
                              x2="408"
                              y2={y}
                              stroke="#F0F1F3"
                              strokeDasharray={r === 0 ? undefined : "3 3"}
                              strokeWidth="1"
                            />
                            <text x="24" y={y + 3} textAnchor="end" className="fill-[#9AA0A8] text-[10px]">
                              {lbl}
                            </text>
                          </g>
                        );
                      })}
                      <path
                        d="M 32 71 L 94 53 L 157 62 L 220 34 L 282 22 L 345 48 L 408 38 L 408 110 L 32 110 Z"
                        fill="url(#deepDiveFreqGrad)"
                      />
                      <path
                        d="M 32 71 L 94 53 L 157 62 L 220 34 L 282 22 L 345 48 L 408 38"
                        fill="none"
                        stroke="#141C2E"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {[
                        { x: 32, y: 71, label: "Mon" },
                        { x: 94, y: 53, label: "Tue" },
                        { x: 157, y: 62, label: "Wed" },
                        { x: 220, y: 34, label: "Thu" },
                        { x: 282, y: 22, label: "Fri", peak: true },
                        { x: 345, y: 48, label: "Sat" },
                        { x: 408, y: 38, label: "Sun" },
                      ].map((pt) => (
                        <g key={pt.label}>
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={pt.peak ? 4.5 : 3}
                            fill={pt.peak ? "#141C2E" : "#FFFFFF"}
                            stroke="#141C2E"
                            strokeWidth={pt.peak ? 2 : 1.75}
                          />
                          <text x={pt.x} y="130" textAnchor="middle" className="fill-[#9AA0A8] text-[10px]">
                            {pt.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                  </div>

                  <div className="pt-3 border-t border-[#F0F1F3] flex items-center justify-between text-xs text-[#6B7280]">
                    <span>Peak day: <strong className="text-[#141C2E]">Friday (315 chats)</strong></span>
                    <span>Avg response: <strong className="text-[#141C2E]">0.9s</strong></span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E8E9EC] text-xs font-semibold text-[#141C2E]">
                  Conversation &amp; Message Activity
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141C2E] leading-[1.2]">
                  Spot peak traffic hours and message volume trends instantly.
                </h2>
                <p className="text-sm sm:text-base text-[#565C66] leading-relaxed">
                  Track every customer conversation and AI message exchanged across your workspace.
                  Filter by individual AI agent or custom date range to identify high-traffic days,
                  seasonal surges, and support demand shifts before queues build up.
                </p>
                <ul className="space-y-2 text-sm text-[#3A4049]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0FCB86]" />
                    <span>Compare current volume against the previous period automatically</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0FCB86]" />
                    <span>Isolate traffic per agent (Support, Sales, Technical)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 2. AI Resolution & Confidence (Content Left, Card Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4 order-2 lg:order-1">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E8E9EC] text-xs font-semibold text-[#141C2E]">
                  Resolution &amp; Confidence Scoring
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141C2E] leading-[1.2]">
                  Know how much your AI resolves autonomously — and why.
                </h2>
                <p className="text-sm sm:text-base text-[#565C66] leading-relaxed">
                  Every reply is scored for retrieval confidence and resolution outcome. See what
                  percentage of tickets are resolved end-to-end by AI versus escalated to your human
                  team, and pinpoint low-confidence topics where adding a help article boosts
                  accuracy.
                </p>
                <ul className="space-y-2 text-sm text-[#3A4049]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    <span>Live AI resolution rate breakdown vs. human handoff</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    <span>High (80–100%), Medium, and Low retrieval confidence buckets</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6 bg-[#FBFBFC] border border-[#E8E9EC] p-4 sm:p-5 shadow-xs order-1 lg:order-2">
                <div className="builder-preview-scope product-showcase-scope bg-white rounded-xl border border-[#E8E9EC] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#141C2E]">
                        AI resolution &amp; confidence
                      </h3>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Autonomous deflection and grounding quality
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#141C2E]">81.2% resolved</span>
                  </div>

                  <div className="space-y-3 pt-1">
                    {[
                      { label: "High confidence (80–100%)", pct: 81, color: "#0FCB86" },
                      { label: "Medium confidence (50–79%)", pct: 14, color: "#FFAE1F" },
                      { label: "Low confidence (0–49%)", pct: 5, color: "#E44739" },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#3A4049]">{row.label}</span>
                          <span className="font-semibold text-[#141C2E]">{row.pct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. CSAT & Usage by Country (Card Left, Content Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 bg-[#FBFBFC] border border-[#E8E9EC] p-4 sm:p-5 shadow-xs">
                <div className="builder-preview-scope product-showcase-scope bg-white rounded-xl border border-[#E8E9EC] p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-[15px] font-semibold text-[#141C2E]">
                        Usage by country &amp; CSAT
                      </h3>
                      <p className="text-xs text-[#6B7280] mt-0.5">
                        Regional distribution and customer sentiment
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F4F5F7] text-[#141C2E] text-[11px] font-semibold">
                      95.1% CSAT
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      { code: "US", country: "United States", pct: 42 },
                      { code: "IN", country: "India", pct: 24 },
                      { code: "GB", country: "United Kingdom", pct: 15 },
                      { code: "DE", country: "Germany", pct: 11 },
                    ].map((r) => (
                      <div key={r.code} className="flex items-center gap-3 text-xs">
                        <span className="w-7 h-5 rounded-sm bg-[#F4F5F7] border border-[#E4E6EA] text-[10px] font-bold text-[#4A5058] inline-flex items-center justify-center shrink-0">
                          {r.code}
                        </span>
                        <span className="w-28 font-medium text-[#141C2E] truncate">{r.country}</span>
                        <div className="flex-1 h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#141C2E]"
                            style={{ width: `${r.pct}%` }}
                          />
                        </div>
                        <span className="w-9 text-right font-semibold text-[#141C2E]">{r.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#E8E9EC] text-xs font-semibold text-[#141C2E]">
                  Sentiment &amp; Global Reach
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141C2E] leading-[1.2]">
                  Understand customer satisfaction across every region.
                </h2>
                <p className="text-sm sm:text-base text-[#565C66] leading-relaxed">
                  Monitor positive, neutral, and negative sentiment across thousands of conversations
                  alongside real-time country breakdowns. Spot where international customers need
                  localized knowledge sources and keep CSAT consistently high.
                </p>
                <ul className="space-y-2 text-sm text-[#3A4049]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0FCB86]" />
                    <span>Track CSAT score changes over 7, 30, or 90-day windows</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0FCB86]" />
                    <span>Identify top-performing regions and language coverage needs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="py-10 md:py-12 px-4 sm:px-6 lg:px-8 border-t border-zinc-200/70">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8A9099] mb-2">
                Actionable Insights
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E]">
                Everything You Need to Optimize Support.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ANALYTICS_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white border border-[#E8E9EC] p-6 space-y-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#F4F5F7] border border-[#E8E9EC] flex items-center justify-center text-[#141C2E]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#141C2E]">{item.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
