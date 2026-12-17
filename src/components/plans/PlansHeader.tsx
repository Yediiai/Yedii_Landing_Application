"use client";

import React from "react";
import { BillingCycle } from "./types";

interface PlansHeaderProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  title?: string;
  subtitle?: string;
  badge?: string;
  centered?: boolean;
}

export function PlansHeader({
  billingCycle,
  onBillingCycleChange,
  title = "Plans & pricing",
  subtitle = "Explore available plans to unlock additional features and expand your AI support capabilities.",
  badge,
  centered = false,
}: PlansHeaderProps) {
  const toggle = (
    <div
      className={`w-auto h-[38px] rounded-[10px] border-[0.8px] border-[#E4E5E8] bg-white p-[3px] flex items-center gap-[2px] shrink-0 shadow-2xs ${
        centered ? "mx-auto mt-3" : "self-start sm:self-auto"
      }`}
    >
      <button
        type="button"
        onClick={() => onBillingCycleChange("monthly")}
        className={`px-4 sm:px-5 h-[32px] rounded-[8px] text-[13px] sm:text-[14px] font-semibold flex items-center justify-center transition-colors cursor-pointer select-none leading-none ${
          billingCycle === "monthly"
            ? "bg-[#141C2E] text-white shadow-xs"
            : "bg-transparent text-[#5A6070] hover:text-[#17181C]"
        }`}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => onBillingCycleChange("yearly")}
        className={`px-4 sm:px-5 h-[32px] rounded-[8px] text-[13px] sm:text-[14px] font-semibold flex items-center justify-center transition-colors cursor-pointer select-none leading-none ${
          billingCycle === "yearly"
            ? "bg-[#141C2E] text-white shadow-xs"
            : "bg-transparent text-[#5A6070] hover:text-[#17181C]"
        }`}
      >
        Yearly
      </button>
    </div>
  );

  if (centered) {
    return (
      <div className="w-full text-center max-w-3xl mx-auto flex flex-col items-center gap-2 pt-2">
        {badge && (
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-zinc-200 text-zinc-700 text-xs font-semibold mb-1.5 shadow-2xs">
            {badge}
          </div>
        )}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans leading-[1.15]">
          {title}
        </h2>
        <p className="mt-1 text-sm sm:text-base text-[#6B7280] leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
        {toggle}
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
      {/* Title & Subtitle */}
      <div className="max-w-[560px] flex flex-col gap-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#141C2E] tracking-tight font-sans leading-tight">
          {title}
        </h1>
        <p className="text-[13.5px] sm:text-[14.5px] font-normal text-[#6B7280] leading-[20px] sm:leading-[22.48px]">
          {subtitle}
        </p>
      </div>

      {/* Monthly / Yearly Toggle Container */}
      {toggle}
    </div>
  );
}
