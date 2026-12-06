"use client";

import React, { useState } from "react";
import { MoreHorizontal, Sparkles, ChevronsUpDown, Check } from "lucide-react";
import { BuilderConfig } from "../types";
import { cn } from "@/lib/utils";
import { SegmentedControl } from "../SegmentedControl";
import {
  AccordionSection,
  BuilderSwitch,
  ColorRow,
  InfoTip,
} from "./SidebarComponents";

interface SidebarMessageActionsSectionProps {
  config: BuilderConfig;
  onChange: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function SidebarMessageActionsSection({
  config,
  onChange,
  isOpen,
  onToggle,
}: SidebarMessageActionsSectionProps) {
  const [isAccentMenuOpen, setIsAccentMenuOpen] = useState(false);
  return (
    <AccordionSection
      title="Message actions"
      isOpen={isOpen}
      onToggle={onToggle}
      infoTip="Response loading animation, delay, and actions under bot replies."
    >
      {/* Accent Color Section */}
      <div className="space-y-2 pb-2 border-b border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <div
            onClick={() => onChange("accentEnabled", !config.accentEnabled)}
            className="flex items-center cursor-pointer hover:text-[#1F1F1F] transition-colors"
          >
            <span className="text-[#374151] text-[13px] font-medium">Accent</span>
            <InfoTip text="Configure the primary brand highlight color for buttons and accents." />
          </div>
          <BuilderSwitch
            checked={config.accentEnabled}
            onCheckedChange={(val) => onChange("accentEnabled", val)}
          />
        </div>

        {config.accentEnabled && (
          <div className="space-y-2.5 pt-1">
            {/* Custom Color Input Row */}
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[#565C66] text-[13px]">Color</span>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="color"
                    value={config.accentColor || "#181818"}
                    onChange={(e) => onChange("accentColor", e.target.value)}
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                    title="Pick custom accent color"
                  />
                  <div
                    style={{ backgroundColor: config.accentColor || "#181818" }}
                    className="w-[26px] h-[26px] rounded-[5px] border border-black/15 shadow-2xs cursor-pointer"
                  />
                </div>

                <input
                  type="text"
                  value={config.accentColor}
                  onChange={(e) => onChange("accentColor", e.target.value)}
                  placeholder="#181818"
                  className="w-[120px] h-[30px] bg-white border border-[#E5E7EB] rounded-[6px] px-2.5 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                />

                {/* Dropdown level trigger button & popover */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsAccentMenuOpen((prev) => !prev)}
                    className="h-[30px] px-2.5 bg-[#F3F4F6] hover:bg-[#E5E7EB] active:bg-[#DDE0E5] rounded-[6px] flex items-center gap-1.5 cursor-pointer text-xs font-mono text-[#374151] font-medium transition-colors select-none"
                    title="Select accent level"
                  >
                    <span>{config.accentLevel ?? 1}</span>
                    <ChevronsUpDown className="h-3 w-3 text-[#6B7280] stroke-[2]" />
                  </button>

                  {isAccentMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsAccentMenuOpen(false)}
                      />
                      <div className="absolute top-full right-0 mt-1.5 w-[88px] bg-white rounded-[14px] border border-[#E5E7EB] shadow-xl p-1.5 space-y-0.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                        {[0, 1, 2, 3, 4].map((lvl) => {
                          const isSelected = (config.accentLevel ?? 1) === lvl;
                          return (
                            <button
                              key={lvl}
                              type="button"
                              onClick={() => {
                                onChange("accentLevel", lvl);
                                setIsAccentMenuOpen(false);
                              }}
                              className={cn(
                                "w-full h-8 px-2.5 rounded-[8px] flex items-center justify-center relative text-xs font-mono font-medium transition-colors cursor-pointer",
                                isSelected
                                  ? "bg-[#E5E7EB]/75 text-[#1F1F1F]"
                                  : "text-[#374151] hover:bg-[#F3F4F6]"
                              )}
                            >
                              {isSelected && (
                                <Check className="h-3 w-3 text-[#1F1F1F] absolute left-2.5 stroke-[2.5]" />
                              )}
                              <span>{lvl}</span>
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Response Indicator Style */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[#374151] text-[13px] font-medium">Response indicator</span>
          <span className="text-[11px] text-[#9CA3AF]">While bot is replying</span>
        </div>
        <SegmentedControl
          value={config.responseIndicator || "dots"}
          options={[
            {
              value: "dots",
              label: "Three dots",
              icon: <MoreHorizontal className="h-3.5 w-3.5" />,
            },
            {
              value: "thinking",
              label: "Thinking (AI)",
              icon: <Sparkles className="h-3.5 w-3.5" />,
            },
          ]}
          onChange={(val) => onChange("responseIndicator", val as "dots" | "thinking")}
        />
      </div>

      {/* Response Indicator Colors */}
      {config.responseIndicator !== "thinking" ? (
        <div className="pt-2 border-t border-[#F0F1F3] space-y-2">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider block">
            Three dots styling
          </span>
          <ColorRow
            label="Dots color"
            enabled={Boolean(config.responseDotsColorEnabled)}
            onToggle={(val) => onChange("responseDotsColorEnabled", val)}
            color={config.responseDotsColor || "#6B7280"}
            onColorChange={(val) => onChange("responseDotsColor", val)}
            defaultColor="#6B7280"
          />
          <ColorRow
            label="Bubble background"
            enabled={Boolean(config.responseBubbleColorEnabled)}
            onToggle={(val) => onChange("responseBubbleColorEnabled", val)}
            color={config.responseBubbleColor || "#F3F4F6"}
            onColorChange={(val) => onChange("responseBubbleColor", val)}
            defaultColor="#F3F4F6"
          />
        </div>
      ) : (
        <div className="pt-2 border-t border-[#F0F1F3] space-y-2">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider block">
            Thinking indicator styling
          </span>
          <ColorRow
            label="Thinking accent"
            enabled={Boolean(config.responseThinkingColorEnabled)}
            onToggle={(val) => onChange("responseThinkingColorEnabled", val)}
            color={config.responseThinkingColor || "#673DE6"}
            onColorChange={(val) => onChange("responseThinkingColor", val)}
            defaultColor="#673DE6"
          />
          <ColorRow
            label="Step text color"
            enabled={Boolean(config.responseThinkingTextColorEnabled)}
            onToggle={(val) => onChange("responseThinkingTextColorEnabled", val)}
            color={config.responseThinkingTextColor || "#3F3F46"}
            onColorChange={(val) => onChange("responseThinkingTextColor", val)}
            defaultColor="#3F3F46"
          />
        </div>
      )}

      <div className="pt-2 border-t border-[#F0F1F3] space-y-2">
        <div className="flex items-center justify-between">
          <span
            onClick={() => onChange("feedbackEnabled", !config.feedbackEnabled)}
            className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none"
          >
            Feedback
          </span>
          <BuilderSwitch
            checked={config.feedbackEnabled}
            onCheckedChange={(val) => onChange("feedbackEnabled", val)}
          />
        </div>

        <div className="flex items-center justify-between">
          <span
            onClick={() => onChange("retryEnabled", !config.retryEnabled)}
            className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none"
          >
            Retry
          </span>
          <BuilderSwitch
            checked={config.retryEnabled}
            onCheckedChange={(val) => onChange("retryEnabled", val)}
          />
        </div>
      </div>
    </AccordionSection>
  );
}
