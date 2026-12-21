"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import {
  BillingCycle,
  PlanId,
  PlanItem,
  YEDII_APPLICATION_PLANS,
  PlansHeader,
  PlanCardsCarousel,
  PlanCardsCarouselRef,
  EnterpriseInquiryDialog,
} from "@/components/plans";
import { pricingService } from "@/services/pricing.service";

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>("growth");
  const [plans, setPlans] = useState<PlanItem[]>(YEDII_APPLICATION_PLANS);
  const [isEnterpriseModalOpen, setIsEnterpriseModalOpen] = useState(false);

  const carouselRef = useRef<PlanCardsCarouselRef>(null);

  useEffect(() => {
    let cancelled = false;
    pricingService
      .getPlans()
      .then((fetched) => {
        if (!cancelled && fetched.length > 0) {
          setPlans(fetched);
        }
      })
      .catch(() => {
        // Keep fallback YEDII_APPLICATION_PLANS on network/config error
      });
    return () => {
      cancelled = true;
    };
  }, []);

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
          title="Plans & pricing"
          subtitle="Explore available plans to unlock additional features and expand your AI capabilities."
        />

        {/* Helper Text & Arrows Slider Controls */}
        <div className="w-full flex items-center justify-between px-1">
          <span className="text-[13.5px] font-normal text-[#6B7280]">
            {plans.length} plans · use the arrows or scroll sideways to see them all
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

        {/* Plan Cards Horizontal Slider Carousel */}
        <PlanCardsCarousel
          ref={carouselRef}
          plans={plans}
          billingCycle={billingCycle}
          selectedPlanId={selectedPlanId}
          onSelectPlan={handleSelectPlan}
          onContactSales={() => setIsEnterpriseModalOpen(true)}
        />

        {/* View Detailed Comparison Link */}
        <div className="pt-2 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141C2E] hover:underline"
          >
            <span>View full comparison table &amp; AI model credit costs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Enterprise Inquiry Modal */}
        <EnterpriseInquiryDialog
          open={isEnterpriseModalOpen}
          onOpenChange={setIsEnterpriseModalOpen}
        />
      </div>
    </section>
  );
}
