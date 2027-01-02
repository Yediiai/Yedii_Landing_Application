"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CompetitorComparison } from "@/data/comparisons/types";
import { pricingService } from "@/services/pricing.service";
import { CompetitorLogo, YediiLogo } from "./CompetitorLogos";

export function ComparisonHero({ comparison }: { comparison: CompetitorComparison }) {
  const fallbackPriceLabel = comparison.pricing.yedii.startingPrice.includes("/")
    ? comparison.pricing.yedii.startingPrice
    : `${comparison.pricing.yedii.startingPrice}/mo flat`;

  const [yediiPriceLabel, setYediiPriceLabel] = useState<string>(fallbackPriceLabel);

  useEffect(() => {
    let cancelled = false;

    pricingService
      .getPlans()
      .then((plans) => {
        if (cancelled) return;
        const starterPlan =
          plans.find(
            (p) =>
              p.id === "starter" ||
              p.name.trim().toLowerCase() === "starter"
          ) ?? plans.find((p) => !p.isFree && p.monthlyPrice !== null);

        if (starterPlan?.monthlyPrice !== null && starterPlan?.monthlyPrice !== undefined) {
          setYediiPriceLabel(`$${starterPlan.monthlyPrice}/mo flat`);
        }
      })
      .catch(() => {
        // Keep fallback price label if plans endpoint is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="pt-28 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-b border-zinc-200/80 text-center">
      {/* Eyebrow Badge */}
      <div className="inline-flex items-center px-3 py-1 bg-[#F4F5F7] border border-zinc-200/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-600 mb-5">
        Platform Comparison
      </div>

      {/* Main H1 Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-[52px] font-bold tracking-tight text-[#141C2E] font-sans leading-tight mb-3">
        Yedii vs {comparison.name}
      </h1>

      {/* Subheadline */}
      <p className="text-base sm:text-lg font-bold text-[#141C2E] mb-3 max-w-3xl mx-auto">
        {comparison.hero.title}
      </p>

      {/* Description */}
      <p className="text-sm sm:text-base text-zinc-500 max-w-2xl mx-auto leading-relaxed mb-8">
        {comparison.hero.subtitle}
      </p>

      {/* Hero CTA buttons */}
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

      {/* 3-Cell Comparison Summary Bar */}
      <div className="max-w-2xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 border border-zinc-200 bg-white divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 text-left">
        <div className="px-5 py-4 flex items-center gap-3">
          <YediiLogo className="w-6 h-6" />
          <div>
            <div className="text-xs font-bold text-[#141C2E]">Yedii</div>
            <div className="text-xs text-zinc-500">{yediiPriceLabel}</div>
          </div>
        </div>

        <div className="px-5 py-4 flex items-center justify-center text-xs font-semibold uppercase tracking-wider text-zinc-400">
          VS
        </div>

        <div className="px-5 py-4 flex items-center gap-3">
          <CompetitorLogo id={comparison.id} className="w-6 h-6" />
          <div>
            <div className="text-xs font-bold text-[#141C2E]">{comparison.name}</div>
            <div className="text-xs text-zinc-500">
              {comparison.pricing.competitor.startingPrice}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
