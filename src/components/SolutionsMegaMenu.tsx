"use client";

import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  Code2,
  TrendingUp,
  HeartHandshake,
  ShoppingBag,
  Cpu,
  Landmark,
  Plane,
  GraduationCap,
  Users,
  LifeBuoy,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

interface SolutionsMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const USE_CASE_ITEMS = [
  {
    href: "/solutions/use-cases/customer-support",
    title: "Customer Support",
    desc: "Automate tier-1 tickets and everyday inquiries 24/7",
    icon: Headphones,
  },
  {
    href: "/solutions/use-cases/technical-support",
    title: "Technical Support",
    desc: "Code-aware troubleshooting and developer API docs",
    icon: Code2,
  },
  {
    href: "/solutions/use-cases/sales-assistance",
    title: "Sales Assistance",
    desc: "Qualify inbound leads and answer purchasing questions",
    icon: TrendingUp,
  },
  {
    href: "/solutions/use-cases/customer-success",
    title: "Customer Success",
    desc: "Guided onboarding, milestone setup, and feature discovery",
    icon: HeartHandshake,
  },
];

const INDUSTRY_ITEMS = [
  {
    href: "/solutions/industries/retail-ecommerce",
    title: "Retail & E-commerce",
    desc: "Order status, returns, and digital storefront concierge",
    icon: ShoppingBag,
  },
  {
    href: "/solutions/industries/saas-technology",
    title: "SaaS & Technology",
    desc: "Software feature walkthroughs, RBAC, and developer APIs",
    icon: Cpu,
  },
  {
    href: "/solutions/industries/financial-services",
    title: "Financial Services",
    desc: "Compliant inquiries with PII masking & Zero Data Retention",
    icon: Landmark,
  },
  {
    href: "/solutions/industries/travel-hospitality",
    title: "Travel & Hospitality",
    desc: "Multilingual booking, check-in rules, and guest care",
    icon: Plane,
  },
  {
    href: "/solutions/industries/education",
    title: "Education",
    desc: "Admissions triage, enrollment schedules, and student FAQs",
    icon: GraduationCap,
  },
];

const TEAM_ITEMS = [
  {
    href: "/solutions/use-cases#by-team",
    title: "Customer Experience",
    desc: "Elevate CSAT with instant, empathetic resolution",
    icon: Users,
  },
  {
    href: "/solutions/use-cases#by-team",
    title: "Support Operations",
    desc: "Eliminate repetitive queues and scale without adding headcount",
    icon: LifeBuoy,
  },
  {
    href: "/solutions/use-cases#by-team",
    title: "Sales Teams",
    desc: "Capture inbound enterprise pipeline 24/7 on high-intent pages",
    icon: Briefcase,
  },
  {
    href: "/solutions/use-cases#by-team",
    title: "Customer Success Teams",
    desc: "Automate onboarding checklists and accelerate time-to-value",
    icon: CheckCircle2,
  },
];

export function SolutionsMegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: SolutionsMegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[920px] z-50 animate-in fade-in slide-in-from-top-1 duration-150"
      role="menu"
      aria-label="Solutions Mega Menu"
    >
      <div className="rounded-none bg-white border border-[#E5E7EB] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-6 grid grid-cols-3 gap-6">
          {/* 1. BY USE CASE */}
          <div className="flex flex-col">
            <div className="text-[11.5px] font-semibold text-[#8A9099] uppercase tracking-wider mb-3 select-none">
              By Use Case
            </div>
            <div className="space-y-2.5">
              {USE_CASE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-start gap-2.5 p-1.5 -mx-1.5 hover:bg-[#F9FAFB] transition-colors"
                  >
                    <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#111827] group-hover:text-black transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-[#6B7280] font-normal leading-snug mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 2. BY INDUSTRY */}
          <div className="flex flex-col">
            <div className="text-[11.5px] font-semibold text-[#8A9099] uppercase tracking-wider mb-3 select-none">
              By Industry
            </div>
            <div className="space-y-2.5">
              {INDUSTRY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-start gap-2.5 p-1.5 -mx-1.5 hover:bg-[#F9FAFB] transition-colors"
                  >
                    <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#111827] group-hover:text-black transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-[#6B7280] font-normal leading-snug mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 3. BY TEAM */}
          <div className="flex flex-col">
            <div className="text-[11.5px] font-semibold text-[#8A9099] uppercase tracking-wider mb-3 select-none">
              By Team
            </div>
            <div className="space-y-2.5">
              {TEAM_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-start gap-2.5 p-1.5 -mx-1.5 hover:bg-[#F9FAFB] transition-colors"
                  >
                    <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[#111827] group-hover:text-black transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[12px] text-[#6B7280] font-normal leading-snug mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="px-6 py-3.5 bg-[#F9FAFB] border-t border-[#EAEAEC] flex items-center justify-between">
          <div className="text-[12.5px] text-[#4B5563]">
            Explore how enterprise organizations use Yedii to automate support.
          </div>
          <Link
            href="/solutions/use-cases"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#141C2E] hover:text-black transition-colors group"
          >
            <span>View All Use Cases &amp; Solutions</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
