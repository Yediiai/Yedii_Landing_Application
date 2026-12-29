"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import {
  BillingCycle,
  PlanId,
  PlanItem,
  PlansHeader,
  PlanCardsCarousel,
  PlanCardsCarouselRef,
  EnterpriseInquiryDialog,
} from "@/components/plans";
import { pricingService } from "@/services/pricing.service";
import { llmService, type LlmProviderItem } from "@/services/llm.service";

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>("growth");
  const [plans, setPlans] = useState<PlanItem[]>([]);
  const [providers, setProviders] = useState<LlmProviderItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEnterpriseModalOpen, setIsEnterpriseModalOpen] = useState(false);

  const carouselRef = useRef<PlanCardsCarouselRef>(null);

  const loadPricing = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const [plansRes, providersRes] = await Promise.allSettled([
      pricingService.getPlans(),
      llmService.getProviders("CHAT"),
    ]);

    if (plansRes.status === "fulfilled") {
      setPlans(plansRes.value);
      if (
        plansRes.value.length > 0 &&
        !plansRes.value.some((p) => p.id === selectedPlanId)
      ) {
        const recommended = plansRes.value.find((p) => p.isRecommended);
        setSelectedPlanId(recommended?.id || plansRes.value[0].id);
      }
    } else {
      setPlans([]);
      setError(
        plansRes.reason instanceof Error
          ? plansRes.reason.message
          : "Unable to load pricing plans.",
      );
    }

    if (providersRes.status === "fulfilled") {
      setProviders(providersRes.value);
    }

    setIsLoading(false);
  }, [selectedPlanId]);

  useEffect(() => {
    loadPricing();
  }, [loadPricing]);

  const handleSelectPlan = (planId: PlanId) => {
    if (planId === "enterprise") {
      setIsEnterpriseModalOpen(true);
      return;
    }
    setSelectedPlanId(planId);
  };

  const handleScrollLeft = () => {
    carouselRef.current?.scrollLeft();
  };

  const handleScrollRight = () => {
    carouselRef.current?.scrollRight();
  };

  return (
    <section id="pricing" className="py-8 md:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {/* Header & Toggle */}
        <PlansHeader
          centered
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
        />

        {/* Controls Bar */}
        <div className="w-full flex items-center justify-between px-1">
          <span className="text-[13.5px] font-normal text-[#6B7280]">
            {isLoading
              ? "Loading plans..."
              : `${plans.length} plans · use the arrows or scroll sideways to see them all`}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="w-7 h-7 rounded-[7px] border border-[#E0E2E6] bg-white hover:bg-slate-50 text-[#565C66] hover:text-[#17181C] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="w-7 h-7 rounded-[7px] border border-[#E0E2E6] bg-white hover:bg-slate-50 text-[#565C66] hover:text-[#17181C] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Plans Carousel */}
        {isLoading ? (
          <div className="w-full flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto py-2">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="w-full sm:w-[296px] min-w-[285px] sm:min-w-[296px] min-h-[500px] rounded-[12px] p-5 bg-white border border-[#E8E9EC] animate-pulse space-y-4 shrink-0"
              >
                <div className="h-5 w-24 rounded bg-[#E5E7EB]" />
                <div className="h-8 w-28 rounded bg-[#E5E7EB]" />
                <div className="h-4 w-40 rounded bg-[#F3F4F6]" />
                <div className="h-28 w-full rounded bg-[#F3F4F6]" />
                <div className="h-32 w-full rounded bg-[#F3F4F6]" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="w-full rounded-[12px] border border-[#E8E9EC] bg-white p-8 text-center space-y-3">
            <p className="text-[14px] text-[#4A5058]">{error}</p>
            <button
              type="button"
              onClick={loadPricing}
              className="h-[36px] px-4 rounded-[8px] bg-[#141C2E] text-white text-[13px] font-medium hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : (
          <PlanCardsCarousel
            ref={carouselRef}
            plans={plans}
            billingCycle={billingCycle}
            selectedPlanId={selectedPlanId}
            onSelectPlan={handleSelectPlan}
            onContactSales={() => setIsEnterpriseModalOpen(true)}
            providers={providers}
          />
        )}

        {/* Compare All Features CTA */}
        <div className="flex justify-center pt-2">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#141C2E] hover:text-slate-700 transition-colors group"
          >
            <span>Compare all features &amp; AI models</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* Enterprise Inquiry Modal */}
      <EnterpriseInquiryDialog
        open={isEnterpriseModalOpen}
        onOpenChange={setIsEnterpriseModalOpen}
      />
    </section>
  );
}
