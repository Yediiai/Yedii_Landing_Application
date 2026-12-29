"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown, Check, Minus, X } from "lucide-react";
import { PlanItem, BillingCycle } from "./types";
import { SupportedAiModelsBadges } from "./SupportedAiModelsBadges";
import type { LlmProviderItem } from "@/services/llm.service";

interface CompareFeaturesTableProps {
  plans?: PlanItem[];
  billingCycle?: BillingCycle;
  providers?: LlmProviderItem[];
  isLoading?: boolean;
}

function extractLevel(features: string[], pattern: RegExp, suffix: string): string {
  const feat = features.find((f) => pattern.test(f));
  if (!feat) return "—";
  const regex = new RegExp(`^([A-Za-z]+)\\s+${suffix}`, "i");
  const match = feat.match(regex);
  if (match) {
    const word = match[1];
    return word.charAt(0).toUpperCase() + word.slice(1);
  }
  return feat;
}

function extractSupport(features: string[]): string {
  const feat = features.find((f) => /support/i.test(f));
  if (!feat) return "—";
  const cleaned = feat.replace(/\s+support$/i, "").trim();
  const words = cleaned.split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  return words.join(" ");
}

function hasFeature(features: string[], pattern: RegExp): boolean {
  return features.some((f) => pattern.test(f));
}

function formatFeatureValue(
  value: string | boolean | undefined,
  fallbackAvailable: boolean,
  fallbackLabel = "Anytime"
): string {
  if (typeof value === "string" && value.trim().length > 0) {
    return value.trim();
  }
  if (typeof value === "boolean") {
    return value ? "Included" : "—";
  }
  return fallbackAvailable ? fallbackLabel : "—";
}

export function CompareFeaturesTable({
  plans = [],
  billingCycle = "yearly",
  providers = [],
  isLoading = false,
}: CompareFeaturesTableProps = {}) {
  const [isExpanded, setIsExpanded] = useState(true);

  if (isLoading) {
    return (
      <div className="w-full rounded-[14px] border border-[#E2E4E9] bg-white p-6 animate-pulse space-y-3">
        <div className="h-5 w-44 rounded bg-[#E5E7EB]" />
        <div className="h-36 w-full rounded bg-[#F3F4F6]" />
      </div>
    );
  }

  const displayPlans = plans;
  if (displayPlans.length === 0) {
    return null;
  }

  const standardFeaturePatterns = [
    /customization/i,
    /analytic/i,
    /support/i,
    /re-?train/i,
    /re-?crawl/i,
    /quick summary|summary/i,
    /remove branding|custom branding|branding/i,
    /no credit card required/i,
  ];

  const extraFeatures = Array.from(
    new Set(
      displayPlans.flatMap((p) => p.features || []).filter(
        (feat) => !standardFeaturePatterns.some((pattern) => pattern.test(feat))
      )
    )
  );

  return (
    <div className="w-full flex flex-col gap-3.5 pt-4">
      {/* SECTION HEADER */}
      <div className="w-full flex items-center justify-between">
        <div>
          <h2 className="text-[17px] font-semibold text-[#141C2E] tracking-[-0.27px]">
            Compare all features
          </h2>
          <p className="text-[14px] font-normal text-[#6B7280] leading-[21.7px]">
            Every limit and feature, side by side.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[#E5E7EB] bg-white hover:bg-slate-50 text-[13px] font-medium text-[#2A2E36] hover:text-[#141C2E] shadow-2xs transition-all cursor-pointer select-none"
        >
          <span>{isExpanded ? "Hide full comparison" : "Show full comparison"}</span>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 stroke-[2]" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 stroke-[2]" />
          )}
        </button>
      </div>

      {/* MATRIX TABLE CARD WITH PREMIUM ROW AND COLUMN BORDERS */}
      {isExpanded && (
        <div className="w-full rounded-[14px] border border-[#E2E4E9] bg-white overflow-hidden shadow-[0_2px_10px_-2px_rgba(16,24,40,0.05),0_1px_3px_rgba(16,24,40,0.03)]">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0 min-w-[760px]">
              {/* TABLE HEADER (COLUMNS) */}
              <thead>
                <tr>
                  <th className="w-[230px] min-w-[210px] p-[16px_18px] text-[13.5px] font-semibold text-[#4B5563] bg-[#F8F9FA] border-b border-r border-[#E2E4E9]">
                    Capability
                  </th>
                  {displayPlans.map((plan) => {
                    const priceLabel =
                      plan.monthlyPrice === null
                        ? "Custom"
                        : plan.isFree || plan.monthlyPrice === 0
                        ? "$0 / forever"
                        : billingCycle === "yearly"
                        ? `$${plan.yearlyPrice} / yr`
                        : `$${plan.monthlyPrice} / mo`;

                    return (
                      <th
                        key={plan.id}
                        className="p-[16px_20px] text-center border-b border-r border-[#E2E4E9] last:border-r-0 bg-[#F8F9FA] transition-colors"
                      >
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                          <span className="text-[14.5px] font-semibold text-[#111827] tracking-[-0.2px]">
                            {plan.name}
                          </span>
                          <span className="text-[13px] font-medium text-[#4B5563]">
                            {priceLabel}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>

              {/* TABLE BODY (ROWS) */}
              <tbody className="text-[13.5px] text-[#22262E]">
                {/* CATEGORY: CAPACITY & LIMITS */}
                <tr>
                  <td
                    colSpan={displayPlans.length + 1}
                    className="px-[18px] py-2.5 text-[11px] font-bold uppercase tracking-[0.85px] text-[#4B5563] bg-[#EDF0F5] border-b border-[#E2E4E9]"
                  >
                    Capacity &amp; Limits
                  </td>
                </tr>

                {/* ROW: AI AGENTS */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    AI agents
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-semibold text-[#111827] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {plan.metrics.aiAgents}
                    </td>
                  ))}
                </tr>

                {/* ROW: AI CREDITS / MONTH */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    AI credits / month
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-semibold text-[#111827] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {plan.metrics.creditsPerMonth}
                    </td>
                  ))}
                </tr>

                {/* ROW: RAG STORAGE */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    RAG storage
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-semibold text-[#111827] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {plan.metrics.ragStorage}
                    </td>
                  ))}
                </tr>

                {/* ROW: WORKSPACE */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Workspace
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-semibold text-[#111827] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {plan.metrics.workspaces ?? 1}
                    </td>
                  ))}
                </tr>

                {/* ROW: CONVERSATION RETENTION */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Conversation retention
                  </td>
                  {displayPlans.map((plan) => {
                    const days = plan.metrics.conversationRetentionDays;
                    const displayValue =
                      typeof days === "number"
                        ? `${days} days`
                        : days
                        ? String(days)
                        : "—";

                    return (
                      <td
                        key={plan.id}
                        className={`p-[13px_20px] text-center font-semibold text-[#111827] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                          plan.isRecommended
                            ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                            : "bg-white group-hover:bg-[#F9FAFB]"
                        }`}
                      >
                        {displayValue}
                      </td>
                    );
                  })}
                </tr>

                {/* CATEGORY: AI & MODELS */}
                <tr>
                  <td
                    colSpan={displayPlans.length + 1}
                    className="px-[18px] py-2.5 text-[11px] font-bold uppercase tracking-[0.85px] text-[#4B5563] bg-[#EDF0F5] border-b border-[#E2E4E9]"
                  >
                    AI &amp; Models
                  </td>
                </tr>

                {/* ROW: SUPPORTED AI MODELS */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    AI Models
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      <SupportedAiModelsBadges providers={providers} compact />
                    </td>
                  ))}
                </tr>

                {/* CATEGORY: FEATURES & CUSTOMIZATION */}
                <tr>
                  <td
                    colSpan={displayPlans.length + 1}
                    className="px-[18px] py-2.5 text-[11px] font-bold uppercase tracking-[0.85px] text-[#4B5563] bg-[#EDF0F5] border-b border-[#E2E4E9]"
                  >
                    Features &amp; Customization
                  </td>
                </tr>

                {/* ROW: CUSTOMIZATIONS */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Customizations
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {extractLevel(plan.features || [], /customization/i, "customizations?")}
                    </td>
                  ))}
                </tr>

                {/* ROW: ANALYTICS */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Analytics
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {extractLevel(plan.features || [], /analytic/i, "analytics?")}
                    </td>
                  ))}
                </tr>

                {/* ROW: SUPPORT */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Support
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {extractSupport(plan.features || [])}
                    </td>
                  ))}
                </tr>

                {/* ROW: RE-TRAINING */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Re-Training
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {formatFeatureValue(
                        plan.featureValues?.retraining,
                        hasFeature(plan.features || [], /re-?train/i)
                      )}
                    </td>
                  ))}
                </tr>

                {/* ROW: RE-CRAWLING */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Re-Crawling
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {formatFeatureValue(
                        plan.featureValues?.recrawling,
                        hasFeature(plan.features || [], /re-?crawl/i)
                      )}
                    </td>
                  ))}
                </tr>

                {/* ROW: QUICK SUMMARY */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Quick Summary
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] text-center font-medium text-[#1F2937] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      {formatFeatureValue(
                        plan.featureValues?.conversationSummary,
                        hasFeature(plan.features || [], /quick summary|summary/i)
                      )}
                    </td>
                  ))}
                </tr>

                {/* ROW: REMOVE BRANDING */}
                <tr className="group">
                  <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                    Remove Branding
                  </td>
                  {displayPlans.map((plan) => (
                    <td
                      key={plan.id}
                      className={`p-[13px_20px] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                        plan.isRecommended
                          ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                      }`}
                    >
                      <div className="flex items-center justify-center w-full">
                        {!plan.isFree &&
                        hasFeature(plan.features || [], /remove branding|custom branding|branding/i) ? (
                          <Check className="w-[18px] h-[18px] text-[#141C2E] stroke-[2.5]" />
                        ) : (
                          <X className="w-[18px] h-[18px] text-[#6B7280] stroke-[2.5]" />
                        )}
                      </div>
                    </td>
                  ))}
                </tr>


                {/* EXTRA DYNAMIC FEATURES */}
                {extraFeatures.map((feat) => (
                  <tr key={feat} className="group">
                    <td className="p-[13px_18px] font-medium text-[#374151] bg-[#FAFAFC] border-b border-r border-[#E5E7EB] group-hover:bg-[#F3F4F7] transition-colors">
                      {feat}
                    </td>
                    {displayPlans.map((plan) => (
                      <td
                        key={plan.id}
                        className={`p-[13px_20px] border-b border-r border-[#E5E7EB] last:border-r-0 transition-colors ${
                          plan.isRecommended
                            ? "bg-[#FAFBFD] group-hover:bg-[#F0F3FA]"
                          : "bg-white group-hover:bg-[#F9FAFB]"
                        }`}
                      >
                        <div className="flex items-center justify-center w-full">
                          {(plan.features || []).includes(feat) ? (
                            <Check className="w-[18px] h-[18px] text-[#141C2E] stroke-[2.5]" />
                          ) : (
                            <Minus className="w-4 h-4 text-[#9AA0A8] stroke-[2]" />
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
