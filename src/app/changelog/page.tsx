import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WaitlistForm } from "@/components/changelog/WaitlistForm";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Road to Launch | Yedii",
  description:
    "Yedii is launching soon. See what's ready for day one, what's in progress, and join the waitlist.",
  alternates: { canonical: `${SITE_URL}/changelog` },
  openGraph: {
    title: "Road to Launch | Yedii",
    description:
      "Yedii is launching soon. See what's ready for day one, what's in progress, and join the waitlist.",
    url: `${SITE_URL}/changelog`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Road to Launch" }],
  },
};

const READY_FOR_LAUNCH = [
  {
    name: "AI Agents",
    desc: "Build role-specialized support agents grounded in your company knowledge.",
  },
  {
    name: "Data Sources",
    desc: "Connect websites, sitemaps, and PDFs for semantic vector retrieval.",
  },
  {
    name: "Playground",
    desc: "Test individual models, compare outputs side by side, and refine system prompts.",
  },
  {
    name: "Website widget",
    desc: "Customize Classic chat or Messenger home layouts and embed with one script tag.",
  },
  {
    name: "Inbox",
    desc: "Manage customer conversations with Open/Resolved filters, AI summaries, and sentiment.",
  },
  {
    name: "Analytics",
    desc: "Track conversation volume, resolution rates, confidence scores, and usage by country.",
  },
];

export interface LaunchUpdate {
  date: string; // ISO date e.g. "2026-12-30"
  title: string;
  note: string;
}

/**
 * Add dated launch notes here (e.g. { date: "2026-12-30", title: "...", note: "..." }).
 * Sorted newest first automatically. Section stays hidden while empty.
 */
const LAUNCH_UPDATES: LaunchUpdate[] = [];

export default function ChangelogPage() {
  const sortedUpdates = [...LAUNCH_UPDATES].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-10 px-4 md:px-8 max-w-4xl mx-auto border-b border-[#141C2E]/10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#141C2E] mb-6 font-sans">
            Road to launch
          </h1>
          <p className="text-lg md:text-xl text-[#141C2E]/70 max-w-2xl leading-relaxed">
            Yedii is launching soon. Here&apos;s what we&apos;re building, and what you&apos;ll be able to use on day one.
          </p>
        </section>

        {/* Roadmap Sections */}
        <section className="py-10 px-4 md:px-8 max-w-4xl mx-auto space-y-10">
          {/* Ready for launch */}
          <div className="bg-white border border-[#E5E7EB] p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="w-4 h-4 text-[#141C2E]" aria-hidden="true" />
              <h2 className="text-lg sm:text-xl font-bold text-[#141C2E]">
                Ready for launch
              </h2>
            </div>
            <ul className="divide-y divide-[#F0F1F3]">
              {READY_FOR_LAUNCH.map((item) => (
                <li
                  key={item.name}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <span className="text-sm font-semibold text-[#141C2E] sm:w-40 shrink-0">
                    {item.name}
                  </span>
                  <span className="text-sm text-[#6B7280] leading-relaxed">
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Updates (hidden while LAUNCH_UPDATES is empty) */}
          {sortedUpdates.length > 0 && (
            <div className="bg-white border border-[#E5E7EB] p-6 sm:p-8 shadow-2xs">
              <h2 className="text-lg sm:text-xl font-bold text-[#141C2E] mb-5">
                Updates
              </h2>
              <ul className="divide-y divide-[#F0F1F3]">
                {sortedUpdates.map((upd, idx) => (
                  <li key={`${upd.date}-${idx}`} className="py-4 first:pt-0 last:pb-0">
                    <div className="text-xs font-mono text-[#8A9099]">
                      {upd.date}
                    </div>
                    <div className="text-sm font-semibold text-[#141C2E] mt-1">
                      {upd.title}
                    </div>
                    <p className="text-sm text-[#6B7280] mt-1 leading-relaxed">
                      {upd.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Join Waitlist CTA */}
          <div className="bg-white border border-[#E5E7EB] p-6 sm:p-8 shadow-2xs">
            <h2 className="text-xl sm:text-2xl font-bold text-[#141C2E]">
              Join waitlist
            </h2>
            <p className="text-sm text-[#6B7280] mt-1.5 leading-relaxed max-w-xl">
              Be the first to know when Yedii opens for early access.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
