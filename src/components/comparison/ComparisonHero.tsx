import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompetitorComparison } from "@/data/comparisons/types";

export function ComparisonHero({ comparison }: { comparison: CompetitorComparison }) {
  return (
    <section className="pt-24 pb-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-b border-zinc-200/80 text-center">
      {/* Main H1 Heading */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-950 font-sans leading-tight mb-5 max-w-4xl mx-auto">
        {comparison.hero.title}
      </h1>

      <p className="text-base sm:text-lg text-zinc-600 max-w-3xl mx-auto leading-relaxed mb-8">
        {comparison.hero.subtitle}
      </p>

      {/* Hero CTA buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="https://app.yedii.com/signup"
          className="px-6 py-3 rounded-xl bg-[#141C2E] text-white text-xs sm:text-sm font-semibold hover:bg-black transition-all shadow-xs inline-flex items-center gap-2"
        >
          <span>Get Started with Yedii</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <a
          href="#features-table"
          className="px-6 py-3 rounded-xl bg-white border border-zinc-200 text-zinc-800 text-xs sm:text-sm font-semibold hover:bg-zinc-50 transition-colors shadow-2xs"
        >
          Explore Features
        </a>
      </div>
    </section>
  );
}
