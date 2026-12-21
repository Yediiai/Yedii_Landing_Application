"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BillingCycle, PlanId, PlanItem, YEDII_APPLICATION_PLANS } from "./types";
import { pricingService } from "@/services/pricing.service";
import { PlansHeader } from "./PlansHeader";
import { PlanCardsCarousel, PlanCardsCarouselRef } from "./PlanCardsCarousel";
import { WhichPlanIsRight } from "./WhichPlanIsRight";
import { CompareFeaturesTable } from "./CompareFeaturesTable";
import { AiModelUsageSection } from "./AiModelUsageSection";
import { EnterpriseInquiryDialog } from "./EnterpriseInquiryDialog";

interface PlansViewProps {
  initialCycle?: BillingCycle;
  initialPlanId?: PlanId;
  showCompareTable?: boolean;
}

export function PlansView({
  initialCycle = "monthly",
  initialPlanId = "growth",
  showCompareTable = true,
}: PlansViewProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(initialCycle);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>(initialPlanId);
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
    <div className="w-full flex flex-col gap-6">
      {/* 1. Plans Header */}
      <PlansHeader
        billingCycle={billingCycle}
        onBillingCycleChange={setBillingCycle}
        centered
      />

      {/* 2. Helper Text & Slider Arrows Controls (Matching Yedii_Application CurrentPlanBanner.tsx) */}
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

      {/* 3. Horizontal Carousel Slider with 296px spacious cards */}
      <PlanCardsCarousel
        ref={carouselRef}
        plans={plans}
        billingCycle={billingCycle}
        selectedPlanId={selectedPlanId}
        onSelectPlan={handleSelectPlan}
        onContactSales={() => setIsEnterpriseModalOpen(true)}
      />

      {/* Guide: Which plan is right for you? */}
      <WhichPlanIsRight />

      {/* 4. Compare All Features Table */}
      {showCompareTable && (
        <CompareFeaturesTable
          plans={plans}
          billingCycle={billingCycle}
        />
      )}

      {/* 5. AI Model Usage Section */}
      <AiModelUsageSection />

      {/* 6. Enterprise Inquiry Modal (Matching Yedii_Application) */}
      <EnterpriseInquiryDialog
        open={isEnterpriseModalOpen}
        onOpenChange={setIsEnterpriseModalOpen}
      />
    </div>
  );
}
