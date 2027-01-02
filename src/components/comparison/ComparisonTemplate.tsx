import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompetitorComparison } from "@/data/comparisons/types";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ComparisonHero } from "./ComparisonHero";
import { PlatformOverview } from "./PlatformOverview";
import { FeatureComparisonTable } from "./FeatureComparisonTable";
import { WhyChooseYedii } from "./WhyChooseYedii";
import { WhenToChooseAndMigration } from "./WhenToChooseAndMigration";
import { ComparisonFAQ } from "./ComparisonFAQ";

export function ComparisonTemplate({ comparison }: { comparison: CompetitorComparison }) {
  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        {/* A. Hero Section */}
        <ComparisonHero comparison={comparison} />

        {/* B. Platform Overview */}
        <PlatformOverview comparison={comparison} />

        {/* C. Feature Comparison */}
        <FeatureComparisonTable comparison={comparison} />

        {/* F. Migration Steps */}
        <WhenToChooseAndMigration comparison={comparison} />

        {/* H. Why Choose Yedii? */}
        <WhyChooseYedii />

        {/* I. FAQs */}
        <ComparisonFAQ
          faqs={comparison.faqs}
          competitorName={comparison.name}
        />

        {/* J. Bottom CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center border-t border-zinc-200/80">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans mb-3">
            Beyond chatbots. Into intelligent support.
          </h2>
          <p className="text-sm sm:text-base text-zinc-500 max-w-xl mx-auto leading-relaxed mb-8">
            Start with flat-rate AI support grounded in your real documentation.
            <br />
            Setup takes less than 5 minutes—no credit card required.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="https://app.yedii.com/signup"
              className="px-6 py-3 bg-[#141C2E] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-all shadow-xs inline-flex items-center gap-2"
            >
              <span>Get Started with Yedii</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features-table"
              className="px-6 py-3 bg-white border border-zinc-200 text-[#141C2E] text-xs sm:text-sm font-semibold hover:bg-zinc-50 transition-colors shadow-2xs"
            >
              Explore Features
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

