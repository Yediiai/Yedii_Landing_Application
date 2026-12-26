import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  AlertTriangle,
  Sparkles,
  Bot,
  User,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DedicatedFaqAccordion } from "@/components/templates/DedicatedFaqAccordion";
import { USE_CASES_LIST } from "@/data/solutions/use-cases-data";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return USE_CASES_LIST.map((uc) => ({ slug: uc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const uc = USE_CASES_LIST.find((item) => item.slug === slug);
  if (!uc) return {};

  return {
    title: `${uc.title} Solution | Yedii AI Customer Support`,
    description: uc.shortDesc,
    alternates: { canonical: `${SITE_URL}/solutions/use-cases/${uc.slug}` },
    openGraph: {
      title: `${uc.title} | Yedii Solutions`,
      description: uc.heroSubtitle,
      url: `${SITE_URL}/solutions/use-cases/${uc.slug}`,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: uc.title }],
    },
  };
}

async function UseCaseContent({ params }: PageProps) {
  const { slug } = await params;
  const uc = USE_CASES_LIST.find((item) => item.slug === slug);

  if (!uc) {
    notFound();
  }

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="py-10 md:py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#141C2E] leading-tight max-w-4xl mx-auto">
          {uc.heroTitle}
        </h1>

        <p className="mt-4 text-sm sm:text-base md:text-lg text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
          {uc.heroSubtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="https://app.yedii.com/signup"
            className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-[#141C2E] text-white font-semibold text-xs sm:text-sm hover:bg-black transition-all shadow-xs inline-flex items-center justify-center gap-2"
          >
            <span>Deploy {uc.title} Agent</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <Link
            href="/pricing"
            className="w-full sm:w-auto px-6 py-3 rounded-[8px] bg-white text-[#141C2E] font-semibold text-xs sm:text-sm border border-[#E4E5E8] hover:bg-zinc-50 transition-all shadow-2xs inline-flex items-center justify-center gap-2"
          >
            <span>View Pricing &amp; Plans</span>
          </Link>
        </div>
      </section>

      {/* 2. BUSINESS CHALLENGES */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8A9099]">
            The Problem
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#141C2E] mt-1">
            Common bottlenecks before automating {uc.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {uc.businessChallenges.map((ch, idx) => (
            <div
              key={idx}
              className="rounded-[14px] border border-[#EAEAEC] bg-white p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-[8px] bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center mb-3">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-[#141C2E]">{ch.problem}</h3>
                <p className="mt-2 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
                  {ch.impact}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW YEDII HELPS */}
      <section className="py-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-[#EAEAEC] rounded-[20px] my-8 shadow-xs">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8A9099]">
            Architecture Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#141C2E] mt-1">
            How Yedii automates {uc.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {uc.howItWorks.map((step, idx) => (
            <div key={idx} className="relative space-y-3">
              <div className="text-2xl font-mono font-bold text-[#141C2E]/20">{step.step}</div>
              <h3 className="text-sm font-bold text-[#141C2E]">{step.title}</h3>
              <p className="text-xs text-[#6B7280] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. KEY AI CAPABILITIES */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8A9099]">
            Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#141C2E] mt-1">
            Engineered for verified domain accuracy
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {uc.keyCapabilities.map((cap, idx) => (
            <div
              key={idx}
              className="rounded-[14px] border border-[#EAEAEC] bg-white p-6 shadow-xs flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-[8px] bg-[#141C2E] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#141C2E]">{cap.title}</h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#6B7280] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. REAL-WORLD CUSTOMER SCENARIOS */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8A9099]">
            Scenarios in Action
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#141C2E] mt-1">
            Sample customer interactions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {uc.scenarios.map((sc, idx) => (
            <div
              key={idx}
              className="rounded-[16px] border border-[#EAEAEC] bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-3.5 h-3.5 text-zinc-600" />
                </div>
                <div className="rounded-[12px] bg-[#F4F5F7] px-3.5 py-2 text-xs sm:text-[13px] font-medium text-[#141C2E]">
                  &ldquo;{sc.query}&rdquo;
                </div>
              </div>

              <div className="pl-10 text-[11px] font-mono text-zinc-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span>{sc.agentAction}</span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-[8px] bg-[#141C2E] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="rounded-[12px] bg-white border border-[#E4E5E8] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#374151] leading-relaxed">
                  {sc.resolution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. RELATED USE CASES */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h3 className="text-lg font-bold text-[#141C2E]">Explore Related Use Cases</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {uc.relatedUseCases.map((rel, idx) => (
            <Link
              key={idx}
              href={`/solutions/use-cases/${rel.slug}`}
              className="rounded-[14px] border border-[#EAEAEC] bg-white p-6 shadow-xs hover:border-[#141C2E] transition-all flex items-center justify-between group"
            >
              <div>
                <h4 className="text-base font-bold text-[#141C2E] group-hover:text-black">
                  {rel.title}
                </h4>
                <p className="text-xs text-[#6B7280] mt-1">{rel.desc}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8A9099] group-hover:text-black group-hover:translate-x-1 transition-all" />
            </Link>
          ))}
        </div>
      </section>

      {/* 10. FAQS */}
      <section className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 text-left">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8A9099]">
              Questions &amp; Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#141C2E] mt-1">
              {uc.title} FAQs
            </h2>
            <p className="text-xs sm:text-sm text-[#6B7280] mt-2 leading-relaxed">
              Common questions about automating {uc.title} with Yedii.
            </p>
          </div>

          <div className="lg:col-span-8">
            <DedicatedFaqAccordion
              items={
                uc.faqs ?? [
                  {
                    q: `How does Yedii automate ${uc.title} workflows?`,
                    a: `Yedii connects to your verified documentation, policies, and help center content so AI agents can resolve ${uc.title} inquiries instantly with grounded, accurate answers.`,
                  },
                  {
                    q: "Can we test responses before deploying to customers?",
                    a: "Yes. You can test prompts, compare AI models side by side, and review responses in the AI Playground before going live.",
                  },
                  {
                    q: "What happens when a conversation needs human attention?",
                    a: "Conversations are seamlessly handed off to your team inside the Yedii Inbox with full message history, AI summaries, and sentiment context.",
                  },
                  {
                    q: "How do we keep the agent updated when policies change?",
                    a: "Update or re-sync your website, sitemap, or PDF documents in the knowledge base, and your agent reflects the latest information automatically.",
                  },
                  {
                    q: "Can we measure performance and resolution rates?",
                    a: "Yes. Yedii Analytics tracks conversation volume, AI resolution rates, confidence scores, and customer satisfaction in real time.",
                  },
                ]
              }
            />
          </div>
        </div>
      </section>
    </>
  );
}

function UseCaseLoadingShell() {
  return (
    <div className="py-12 max-w-5xl mx-auto px-4 text-center animate-pulse space-y-4">
      <div className="h-6 w-48 bg-zinc-200 rounded-full mx-auto" />
      <div className="h-12 w-3/4 bg-zinc-200 rounded-xl mx-auto" />
      <div className="h-5 w-1/2 bg-zinc-100 rounded-lg mx-auto" />
    </div>
  );
}

export default function UseCaseDetailPage({ params }: PageProps) {
  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] font-sans selection:bg-[#141C2E] selection:text-white flex flex-col relative z-10">
      <Navbar />

      <main className="flex-1 w-full pt-20 pb-10">
        <Suspense fallback={<UseCaseLoadingShell />}>
          <UseCaseContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
