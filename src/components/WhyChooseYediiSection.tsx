import React from "react";
import Link from "next/link";
import {
  Brain,
  Database,
  Sliders,
  PlaySquare,
  ArrowRight,
} from "lucide-react";

interface DifferentiatorCard {
  icon: React.ElementType;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}

const differentiators: DifferentiatorCard[] = [
  {
    icon: Brain,
    title: "Smarter Responsess",
    description: "Your AI agents use your business information to answer customer questions and provide helpful, relevant responses.",
    linkText: "Explore Platform",
    linkHref: "#features",
  },
  {
    icon: Database,
    title: "Your Data, Your AI",
    description: "Connect your website, PDFs, and documents to give your AI agents the knowledge they need to understand your business and help your customers.",
    linkText: "View Knowledge Base",
    linkHref: "/knowledge-base",
  },
  {
    icon: Sliders,
    title: "Complete Customization",
    description: "Choose a chat template and customize its colors, layout, and appearance to fit your website and brand.",
    linkText: "See Customization",
    linkHref: "/builder",
  },
  {
    icon: PlaySquare,
    title: "Ai Playground",
    description: "Try different customer questions, see how your AI agent responds, and make improvements before making it available to your customers.",
    linkText: "Try the Playground",
    linkHref: "/ai-playground",
  },
];

export function WhyChooseYediiSection() {
  return (
    <section id="why-yedii" className="py-8 md:py-12 bg-transparent border-t border-zinc-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 md:mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-zinc-200 text-zinc-700 text-xs font-semibold mb-3.5 shadow-2xs">
            <span>AI-Powered Customer Support Platform</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans leading-[1.15]">
            What Makes Yedii Different
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            Not just answering questions. Understanding context, solving problems, and creating better customer experiences at scale..
          </p>
        </div>

        {/* 4 Feature Cards Grid: 2 cols on tablet/desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {differentiators.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative bg-white/40 backdrop-blur-xs border border-zinc-200/80 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-zinc-300 hover:bg-white/70 hover:shadow-md"
              >
                <div>
                  {/* Icon Container: Inverted Dark Mode Style (Dark background with white icon) */}
                  <div className="w-11 h-11 rounded-xl bg-[#141C2E] border border-zinc-800 flex items-center justify-center text-white mb-6 group-hover:scale-105 transition-transform duration-200 shadow-xs">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[14.5px] text-zinc-600 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Card Footer Link */}
                <div className="mt-6 pt-5 border-t border-zinc-100">
                  <Link
                    href={card.linkHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-800 group-hover:text-black transition-colors"
                  >
                    <span>{card.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
