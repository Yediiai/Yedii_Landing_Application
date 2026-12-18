"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      q: "1. What is Yedii?",
      a: "Yedii is an AI agent platform for customer support. You connect your company’s knowledge (your website, PDFs, Notion pages, help docs) and Yedii builds an AI agent that answers your customers’ questions, guides them, and helps resolve issues 24/7. Every answer is based on your own content.",
    },
    {
      q: "2. How long does it take to set up an agent?",
      a: "Most teams go live in under 5 minutes. Sign up, add your website URL or upload documents, customize your agent’s tone and appearance, test it in the Playground, and add the widget to your site. You don’t need any coding.",
    },
    {
      q: "3. What data sources can I train my agent on?",
      a: "You can add website URLs (Yedii crawls them), PDF files, plain text, and Notion pages. On paid plans you can re-crawl and re-train at any time, so the agent stays current when your content changes.",
    },
    {
      q: "4. Where can I deploy my Yedii agent?",
      a: "Add Yedii to your website with our embeddable chat widget.",
    },
    {
      q: "5. Can I customize how the agent looks and behaves?",
      a: "Yes. You can set the agent’s name, personality, instructions, and widget appearance. Paid plans also let you remove Yedii branding, and the Pro plan includes advanced customization.",
    },
    {
      q: "6. How does Yedii make sure answers are accurate?",
      a: "Yedii answers only from the knowledge you provide, and it shows which source each answer came from. If the agent isn’t confident, it won’t guess. It hands the conversation to your team instead. You can test any scenario in the Playground before going live.",
    },
    {
      q: "7. Which AI models does Yedii use? Can I choose?",
      a: "Yes, you choose. Yedii supports leading AI models, including those from OpenAI, Anthropic (Claude), Google (Gemini), Mistral, Meta (Llama), DeepSeek, Cohere, and xAI (Grok). You can pick the model for each agent, and the models available to you depend on your plan. Higher plans unlock more advanced models.",
    },
    {
      q: "8. What languages does Yedii support?",
      a: "Yedii replies in your customer’s language automatically. If a customer writes in their own language, the agent answers in that same language, even if your documents are only in English. No extra setup or translation is needed.",
    },
    {
      q: "9. Is my company’s and my customers’ data secure?",
      a: "Yes. Each customer’s data is kept fully isolated from other accounts. Your data is used only to train your own Yedii agent. See our Privacy Policy, DPA, and AI Usage Policy for details.",
    },
    {
      q: "10. How does pricing work? Is there a free plan?",
      a: "Yes, you can start on the Free plan forever, with no credit card required. Paid plans scale with the number of agents, monthly AI credits, and storage. You can choose monthly or yearly billing, and yearly billing saves you more. Enterprise has custom limits.",
      link: { label: "See pricing →", href: "/pricing" },
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q.replace(/^\d+\.\s*/, ""),
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section className="py-10 md:py-14 bg-transparent border-t border-[#E5E7EB]">
      {/* FAQ Schema for SEO rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111827] leading-[1.15]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-sm">
              Learn how Yedii autonomous agents automate support, ground responses on company documents, and deliver verified zero-hallucination customer experiences.
            </p>
          </div>

          {/* Right Column: 10 Numbered Accordion FAQs */}
          <div className="lg:col-span-8 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 font-semibold text-[#111827] hover:text-black cursor-pointer group"
                  >
                    <span className="text-base sm:text-[17px] tracking-tight group-hover:text-black transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6B7280] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#111827]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pb-5 pt-1 text-sm sm:text-[15px] text-[#4B5563] leading-relaxed pr-8">
                      {faq.a}
                      {faq.link && (
                        <>
                          {" "}
                          <Link
                            href={faq.link.href}
                            className="font-semibold text-[#111827] hover:underline"
                          >
                            {faq.link.label}
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
