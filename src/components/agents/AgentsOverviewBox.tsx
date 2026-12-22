"use client";

import React from "react";
import { Plus } from "lucide-react";

export function AgentsOverviewBox() {
  return (
    <div className="bg-[#F9FAFB] rounded-2xl border border-[#E8E9EC] p-6 sm:p-8 shadow-xs">
      <div className="text-left">
        <h2 className="text-xl sm:text-[22px] font-bold tracking-tight text-[#141C2E]">
          Agents
        </h2>
        <p className="text-xs sm:text-[13.5px] text-[#6B7280] mt-1">
          Get an overview of your AI support agents and manage your setup.
        </p>
      </div>

      <div className="py-10 sm:py-14 flex flex-col items-center text-center">
        {/* Illustration */}
        <div className="relative flex flex-col items-center">
          <div className="relative flex items-center justify-center gap-3">
            {/* Dashed connector line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-1/2 -translate-y-1/2 border-t border-dashed border-[#D0D5DD]"
            />

            {/* Left document card */}
            <div className="relative z-10 w-12 h-14 rounded-xl bg-white border border-[#E8E9EC] shadow-2xs p-2.5 flex flex-col justify-center gap-1.5">
              <span className="block h-1 w-5 rounded-full bg-[#D0D5DD]" />
              <span className="block h-1 w-7 rounded-full bg-[#E5E7EB]" />
              <span className="block h-1 w-4 rounded-full bg-[#E5E7EB]" />
            </div>

            {/* Center AI sparkle badge */}
            <div className="relative z-10 w-12 h-12 rounded-xl bg-[#141C2E] shadow-md flex items-center justify-center text-white">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
              </svg>
            </div>

            {/* Right chat bubbles */}
            <div className="relative z-10 flex flex-col items-start gap-1.5">
              <div className="w-12 h-9 rounded-xl bg-white border border-[#E8E9EC] shadow-2xs p-2 flex flex-col justify-center gap-1.5">
                <span className="block h-1 w-6 rounded-full bg-[#D0D5DD]" />
                <span className="block h-1 w-4 rounded-full bg-[#E5E7EB]" />
              </div>
              <div className="px-2 py-1 rounded-full bg-[#E5E7EB] flex items-center gap-0.5">
                <span className="w-1 h-1 rounded-full bg-[#9AA0A8]" />
                <span className="w-1 h-1 rounded-full bg-[#9AA0A8]" />
                <span className="w-1 h-1 rounded-full bg-[#9AA0A8]" />
              </div>
            </div>
          </div>

          {/* Subtle ground shadow */}
          <div
            aria-hidden="true"
            className="mt-3 w-28 h-2.5 rounded-full bg-[#EAECEF] blur-[2px]"
          />
        </div>

        <h3 className="mt-5 text-[17px] sm:text-[18px] font-bold text-[#141C2E] tracking-tight">
          Create your first AI agent
        </h3>
        <p className="mt-1.5 text-xs sm:text-[13.5px] text-[#6B7280] max-w-md leading-relaxed">
          Build an AI support agent that can answer customer questions using your business knowledge.
        </p>

        <a
          href="https://app.yedii.com/signup"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#141C2E] text-white text-xs sm:text-[13.5px] font-semibold hover:bg-black transition-colors shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Create AI agent</span>
        </a>
      </div>
    </div>
  );
}
