"use client";

import Link from "next/link";
import {
  Bot,
  Database,
  Terminal,
  SlidersHorizontal,
  Inbox,
  BarChart3,
} from "lucide-react";

interface ProductMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const BUILD_TRAIN_ITEMS = [
  {
    href: "/ai-agents",
    title: "AI Agents",
    desc: "Build intelligent AI agents for customer support",
    icon: Bot,
  },
  {
    href: "/knowledge-base",
    title: "Agent Memory",
    desc: "Train AI using websites, PDFs, text & RAG",
    icon: Database,
  },
  {
    href: "/ai-playground",
    title: "AI Playground",
    desc: "Test prompts, models & preview conversations",
    icon: Terminal,
  },
];

const DEPLOY_OPTIMIZE_ITEMS = [
  {
    href: "/builder",
    title: "Builder",
    desc: "Create, customize, and deploy AI agents",
    icon: SlidersHorizontal,
  },
  {
    href: "/inbox",
    title: "Inbox",
    desc: "Shared team inbox for live and escalated chats",
    icon: Inbox,
  },
  {
    href: "/agent-analytics",
    title: "Agent Analytics",
    desc: "Monitor resolution rates, sentiment & CSAT",
    icon: BarChart3,
  },
];

export function ProductMegaMenu({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: ProductMegaMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute top-full left-0 pt-2.5 w-[660px] z-50 animate-in fade-in slide-in-from-top-1 duration-150"
      role="menu"
      aria-label="Product Mega Menu"
    >
      <div className="rounded-none p-6 bg-white border border-[#E5E7EB] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.04)] grid grid-cols-2 gap-7">
        {/* ======================================================== */}
        {/* LEFT COLUMN: BUILD & TRAIN                               */}
        {/* ======================================================== */}
        <div className="flex flex-col">
          <div className="text-[12px] font-medium text-[#9CA3AF] mb-3 select-none">
            Build &amp; Train
          </div>

          <div className="space-y-3">
            {BUILD_TRAIN_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-start gap-3 p-2 -mx-2 hover:bg-[#F9FAFB] transition-colors"
                >
                  <div className="w-8 h-8 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 group-hover:border-[#141C2E] transition-colors">
                    <Icon className="w-4 h-4" />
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

        {/* ======================================================== */}
        {/* RIGHT COLUMN: DEPLOY & OPTIMIZE                          */}
        {/* ======================================================== */}
        <div className="flex flex-col">
          <div className="text-[12px] font-medium text-[#9CA3AF] mb-3 select-none">
            Deploy &amp; Optimize
          </div>

          <div className="space-y-3">
            {DEPLOY_OPTIMIZE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-start gap-3 p-2 -mx-2 hover:bg-[#F9FAFB] transition-colors"
                >
                  <div className="w-8 h-8 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 group-hover:border-[#141C2E] transition-colors">
                    <Icon className="w-4 h-4" />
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
    </div>
  );
}
