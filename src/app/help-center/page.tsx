import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Help Center & Customer Support Hub | Yedii",
  description:
    "Early setup guides and documentation for Yedii AI agents, data sources, Playground testing, and the website widget.",
  alternates: { canonical: `${SITE_URL}/help-center` },
  openGraph: {
    title: "Yedii Help Center & Setup Guides",
    description:
      "Yedii is launching soon. Explore early setup guides for agents, data sources, Playground testing, and widget installation.",
    url: `${SITE_URL}/help-center`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Help Center" }],
  },
};

interface GettingStartedGuide {
  step: string;
  title: string;
  summary: string;
  steps: string[];
  docHref: string;
  docLabel: string;
}

const GETTING_STARTED_GUIDES: GettingStartedGuide[] = [
  {
    step: "01",
    title: "Create your first agent",
    summary:
      "Set up an AI agent with a name, mission description, and specialized role.",
    steps: [
      "Open the Create Your Agent flow and enter your agent name and description.",
      "Pick your embedding model and vector dimensions (e.g., 384–1536), then run semantic indexing.",
      "TODO: Confirm exact dashboard navigation path and default workspace limits at launch.",
    ],
    docHref: "/docs/product/getting-started/create-your-first-ai-agent",
    docLabel: "Read full agent setup guide",
  },
  {
    step: "02",
    title: "Add a data source",
    summary:
      "Ground your agent in verified company knowledge from websites, sitemaps, or PDFs.",
    steps: [
      "Select Website (single page URL or sitemap.xml crawl) or PDF upload during agent setup.",
      "Review the extracted pages or document chunks queued for indexing.",
      "Run training to build your isolated vector search index for grounded replies.",
      "TODO: Confirm maximum file size and page crawl limits per plan.",
    ],
    docHref: "/docs/product/knowledge-base/website-crawling",
    docLabel: "Read knowledge base docs",
  },
  {
    step: "03",
    title: "Test in the Playground",
    summary:
      "Benchmark models, refine system prompts, and preview responses before going live.",
    steps: [
      "Use Single Model mode to test customer questions against your connected knowledge.",
      "Switch to Compare mode to evaluate two models side by side on the same prompt.",
      "Open System Prompt settings to adjust instructions and review character limits.",
      "TODO: Confirm which LLM providers and default models are enabled on day one.",
    ],
    docHref: "/ai-playground",
    docLabel: "Explore AI Playground",
  },
  {
    step: "04",
    title: "Install the website widget",
    summary:
      "Customize your chat appearance in the Builder and embed it on your site.",
    steps: [
      "Open the Builder and choose between Classic chat or Messenger home layout.",
      "Customize colors, typography, border radius (e.g., Soft), greeting text, and launcher style.",
      "Add the widget <script> tag with your workspace data-key before </body>.",
      "TODO: Confirm final production CDN script URL and allowed-domains verification steps.",
    ],
    docHref: "/docs/developer/widget-integration/widget-overview",
    docLabel: "Read widget installation docs",
  },
];

const topFaqs = [
  {
    q: "When will Yedii launch?",
    a: "TODO: Add target launch date or early-access timeline.",
  },
  {
    q: "How do I join the waitlist?",
    a: "TODO: Confirm waitlist link (e.g. /changelog waitlist form) and onboarding process.",
  },
  {
    q: "Will there be a free plan?",
    a: "TODO: Confirm free-tier limits and availability at launch.",
  },
  {
    q: "How is my data stored and used?",
    a: "TODO: Confirm final data storage, retention, and model-training policy wording.",
  },
];

export default function HelpCenterPage() {
  const hasCompleteFaqs = topFaqs.every(
    (faq) => faq.a.trim().length > 0 && !faq.a.startsWith("TODO")
  );

  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-10 px-4 md:px-8 max-w-6xl mx-auto border-b border-[#141C2E]/10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#141C2E] mb-6 font-sans">
            How can we help you today?
          </h1>
          <p className="text-lg md:text-xl text-[#141C2E]/70 max-w-2xl leading-relaxed">
            Early setup guides for creating AI agents, connecting data sources, testing in the Playground, and installing the website widget.
          </p>
        </section>

        {/* Getting Started Section (First) */}
        <section className="py-10 px-4 md:px-8 max-w-6xl mx-auto border-b border-[#141C2E]/10">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold font-sans mb-2">
              Getting started
            </h2>
            <p className="text-[#141C2E]/70 text-sm">
              Four step-by-step guides to go from zero to a live AI support widget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GETTING_STARTED_GUIDES.map((guide) => (
              <article
                key={guide.step}
                className="bg-white border border-[#E5E7EB] p-6 sm:p-7 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-bold text-[#141C2E] bg-[#F4F5F7] px-2.5 py-0.5">
                      Step {guide.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#141C2E] mb-1.5">
                    {guide.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B7280] leading-relaxed mb-4">
                    {guide.summary}
                  </p>

                  <ol className="space-y-2 text-xs sm:text-[13px] text-[#374151] list-decimal pl-4">
                    {guide.steps.map((s, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100">
                  <Link
                    href={guide.docHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141C2E] hover:underline"
                  >
                    <span>{guide.docLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Top FAQs Section (Hidden while answers contain TODO) */}
        {hasCompleteFaqs && (
          <section className="py-10 px-4 md:px-8 max-w-4xl mx-auto border-t border-[#141C2E]/10">
            <h2 className="text-2xl md:text-3xl font-bold font-sans mb-8 text-center">
              Frequently Asked Help Questions
            </h2>
            <div className="space-y-4">
              {topFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#141C2E]/10 p-5 shadow-sm"
                >
                  <h3 className="font-bold text-sm text-[#141C2E] mb-2 flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 text-[#141C2E] flex-shrink-0"
                      aria-hidden="true"
                    />
                    {faq.q}
                  </h3>
                  <p className="text-xs text-[#141C2E]/70 leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
