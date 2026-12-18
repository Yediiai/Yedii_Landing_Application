import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Search, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductInboxShowcase } from "@/components/inbox/ProductInboxShowcase";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Inbox | Unified Team Inbox for Customer Conversations",
  description:
    "Manage live and AI-handled customer conversations in one unified inbox with AI summaries, sentiment tracking, and instant resolution controls.",
  alternates: { canonical: `${SITE_URL}/inbox` },
  openGraph: {
    title: "Yedii Inbox | Every Customer Conversation in One Workspace",
    description:
      "Review message history, filter open and resolved threads, and inspect AI conversation summaries.",
    url: `${SITE_URL}/inbox`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Inbox" }],
  },
};

const INBOX_CAPABILITIES = [
  {
    icon: Search,
    title: "Open & Resolved Filters",
    desc: "Filter conversations by Open or Resolved status, search messages, and quickly find unread conversations.",
  },
  {
    icon: Sparkles,
    title: "AI Summary & Sentiment",
    desc: "Get a quick overview of conversations, see resolution status, and understand customer sentiment without reading every message.",
  },
  {
    icon: CheckCircle2,
    title: "Complete Conversation Context",
    desc: "View assigned agents, customer details, metadata, and timestamps alongside the full conversation.",
  },
  {
    icon: MapPin,
    title: "Customer Location",
    desc: "See where your customers are connecting from with location details such as country and available geographic information.",
  },
];

export default function InboxPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1 product-showcase-scope">
        {/* Hero */}
        <section className="pt-24 pb-8 md:pt-28 md:pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl md:text-[52px] font-bold tracking-tight text-[#141C2E] leading-[1.1] max-w-4xl mx-auto">
            All Your Customer Conversations in One Place.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#565C66] max-w-2xl mx-auto leading-relaxed">
            Manage customer conversations from a single inbox. Keep track of chats, review
            conversation history, and make it easier for your team to stay organized and support
            customers.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#inbox-preview"
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#141C2E] text-white text-sm font-semibold hover:bg-black transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Explore Inbox</span>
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
        <section id="inbox-preview" className="pb-10 md:pb-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <ProductInboxShowcase />
        </section>

        {/* Capabilities */}
        <section className="py-10 md:py-12 px-4 sm:px-6 lg:px-8 border-t border-zinc-200/70">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8A9099] mb-2">
                Conversation Management
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E]">
                Full Visibility Into Every Conversation.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {INBOX_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <div
                    key={cap.title}
                    className="rounded-2xl bg-white border border-[#E8E9EC] p-6 space-y-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#F4F5F7] border border-[#E8E9EC] flex items-center justify-center text-[#141C2E]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#141C2E]">{cap.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{cap.desc}</p>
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
