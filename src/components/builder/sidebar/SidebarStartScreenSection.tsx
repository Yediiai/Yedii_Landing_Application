"use client";

import React from "react";
import { AlignLeft, AlignCenter, AlignRight, Plus, Trash2 } from "lucide-react";
import { BuilderConfig } from "../types";
import { SegmentedControl } from "../SegmentedControl";
import { CHATKIT_TOKENS } from "../theme";
import {
  AccordionSection,
  BuilderSwitch,
  ColorRow,
  InfoTip,
} from "./SidebarComponents";

interface SidebarStartScreenSectionProps {
  config: BuilderConfig;
  onChange: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function SidebarStartScreenSection({
  config,
  onChange,
  isOpen,
  onToggle,
}: SidebarStartScreenSectionProps) {
  const shadowXs = { boxShadow: CHATKIT_TOKENS.shadows.xs };

  return (
    <AccordionSection
      title="Start screen"
      isOpen={isOpen}
      onToggle={onToggle}
      infoTip="Initial welcome message, text alignment, font weight, and suggested starter prompts."
    >
      {/* Greeting message text */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[#374151] text-[13px] font-medium">Greeting message</span>
          <span className="text-[11px] text-[#9CA3AF]">Welcome banner</span>
        </div>
        <textarea
          rows={3}
          value={config.greeting}
          onChange={(e) => onChange("greeting", e.target.value)}
          style={shadowXs}
          className="w-full bg-white rounded-[6px] px-2.5 py-1.5 text-xs text-[#1F1F1F] border border-[#E5E7EB] focus:outline-none focus:border-slate-400 placeholder:text-[#9CA3AF] resize-none"
          placeholder="Ask me anything based on the knowledge you've added..."
        />
      </div>

      {/* Text Alignment */}
      <div className="space-y-1.5 pt-1">
        <span className="text-[#565C66] text-[13px]">Text alignment</span>
        <SegmentedControl
          value={config.greetingAlign || "left"}
          options={[
            { value: "left", label: "Left", icon: <AlignLeft className="h-3.5 w-3.5" /> },
            { value: "center", label: "Center", icon: <AlignCenter className="h-3.5 w-3.5" /> },
            { value: "right", label: "Right", icon: <AlignRight className="h-3.5 w-3.5" /> },
          ]}
          onChange={(val) => onChange("greetingAlign", val as "left" | "center" | "right")}
        />
      </div>

      {/* Font Weight */}
      <div className="space-y-1.5 pt-1">
        <span className="text-[#565C66] text-[13px]">Font weight</span>
        <SegmentedControl
          value={config.greetingFontWeight || "normal"}
          options={[
            { value: "normal", label: "Regular" },
            { value: "medium", label: "Medium" },
            { value: "bold", label: "Bold" },
          ]}
          onChange={(val) => onChange("greetingFontWeight", val as "normal" | "medium" | "bold")}
        />
      </div>

      {/* Greeting Text Color */}
      <ColorRow
        label="Text color"
        enabled={config.greetingTextColorEnabled ?? false}
        onToggle={(val) => onChange("greetingTextColorEnabled", val)}
        color={config.greetingTextColor || "#4B5563"}
        onColorChange={(val) => onChange("greetingTextColor", val)}
        defaultColor="#4B5563"
      />

      {/* Layout & Order */}
      <div className="space-y-1.5 pt-1 border-t border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <span className="text-[#565C66] text-[13px]">Display order</span>
          <InfoTip text="Choose whether greeting message or quick questions show first." />
        </div>
        <SegmentedControl
          value={config.startScreenOrder || "greeting-first"}
          options={[
            { value: "greeting-first", label: "Greeting first" },
            { value: "questions-first", label: "Questions first" },
          ]}
          onChange={(val) => onChange("startScreenOrder", val as "greeting-first" | "questions-first")}
        />
      </div>

      {/* Position */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <span className="text-[#565C66] text-[13px]">Position</span>
          <InfoTip text="Position of the start screen content inside the chat area (Top, Centered, or Above composer input)." />
        </div>
        <SegmentedControl
          value={config.startScreenPlacement || "top"}
          options={[
            { value: "top", label: "Top" },
            { value: "center", label: "Center" },
            { value: "bottom", label: "Above input" },
          ]}
          onChange={(val) => onChange("startScreenPlacement", val as "top" | "center" | "bottom")}
        />
      </div>

      {/* Quick Ask */}
      <div className="space-y-2.5 pt-1 border-t border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <div
            onClick={() => onChange("quickAskEnabled", !config.quickAskEnabled)}
            className="flex items-center cursor-pointer hover:text-[#1F1F1F] transition-colors"
          >
            <span className="text-[#374151] text-[13px]">Quick Ask</span>
            <InfoTip text="Display up to 3 clickable quick starter questions for users." />
          </div>
          <BuilderSwitch
            checked={config.quickAskEnabled}
            onCheckedChange={(val) => onChange("quickAskEnabled", val)}
          />
        </div>

        {config.quickAskEnabled && (
          <div className="space-y-3 pt-0.5">
            {/* Questions header with + Add question button */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-[#64748B]">
                  Questions ({config.quickQuestions?.length || 0}/3)
                </span>

                {(config.quickQuestions?.length || 0) < 3 && (
                  <button
                    type="button"
                    onClick={() => {
                      const current = config.quickQuestions || [];
                      if (current.length < 3) {
                        onChange("quickQuestions", [...current, ""]);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#673DE6]/10 hover:bg-[#673DE6]/20 text-[#673DE6] text-[11px] font-medium cursor-pointer transition-colors"
                  >
                    <Plus className="h-3 w-3 stroke-[2.5]" />
                    <span>Add question</span>
                  </button>
                )}
              </div>

              {/* List of Questions with Delete */}
              <div className="space-y-1.5">
                {(config.quickQuestions || []).map((q, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono text-[#8C919D] w-3 shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={q}
                      onChange={(e) => {
                        const updated = [...(config.quickQuestions || [])];
                        updated[idx] = e.target.value;
                        onChange("quickQuestions", updated);
                      }}
                      placeholder={`Question ${idx + 1}...`}
                      className="flex-1 bg-white border border-[#E5E7EB] rounded-[6px] px-2.5 py-1 text-xs text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = (config.quickQuestions || []).filter((_, i) => i !== idx);
                        onChange("quickQuestions", updated);
                      }}
                      className="p-1 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                      title="Delete question"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}

                {(config.quickQuestions?.length || 0) === 0 && (
                  <p className="text-xs text-slate-400 italic py-1">
                    No questions added. Click &quot;Add question&quot; to create one.
                  </p>
                )}
              </div>
            </div>

            {/* Button Card Style (Frame/Padding/Radius) */}
            <div className="space-y-2 pt-1 border-t border-[#F0F1F3]">
              <div className="flex items-center justify-between">
                <div>
                  <span
                    onClick={() =>
                      onChange(
                        "quickAskCardStyle",
                        config.quickAskCardStyle === false ? true : false
                      )
                    }
                    className="text-[#374151] text-[13px] font-medium block cursor-pointer hover:text-[#1F1F1F] transition-colors select-none"
                  >
                    Button card style
                  </span>
                  <span className="text-[11px] text-[#9CA3AF]">
                    White rounded card with border & padding
                  </span>
                </div>
                <BuilderSwitch
                  checked={config.quickAskCardStyle !== false}
                  onCheckedChange={(val) => onChange("quickAskCardStyle", val)}
                />
              </div>

              {config.quickAskCardStyle !== false && (
                <div className="space-y-1.5 pt-0.5">
                  <span className="text-[#565C66] text-[13px]">Corner radius</span>
                  <SegmentedControl
                    value={config.quickAskRadius || "pill"}
                    options={[
                      { value: "pill", label: "Pill" },
                      { value: "rounded", label: "Rounded" },
                      { value: "soft", label: "Soft" },
                      { value: "square", label: "Square" },
                    ]}
                    onChange={(val) =>
                      onChange(
                        "quickAskRadius",
                        val as "pill" | "rounded" | "soft" | "square"
                      )
                    }
                  />
                </div>
              )}
            </div>

            {/* Button Background Color */}
            {config.quickAskCardStyle !== false && (
              <ColorRow
                label="Button background"
                enabled={config.quickAskBgColorEnabled ?? false}
                onToggle={(val) => onChange("quickAskBgColorEnabled", val)}
                color={config.quickAskBgColor || "#FFFFFF"}
                onColorChange={(val) => onChange("quickAskBgColor", val)}
                defaultColor="#FFFFFF"
              />
            )}

            {/* Button Text Color */}
            <ColorRow
              label="Button text color"
              enabled={config.quickAskTextColorEnabled ?? false}
              onToggle={(val) => onChange("quickAskTextColorEnabled", val)}
              color={config.quickAskTextColor || "#1F1F1F"}
              onColorChange={(val) => onChange("quickAskTextColor", val)}
              defaultColor="#1F1F1F"
            />

            {/* Border Toggle & Color */}
            {config.quickAskCardStyle !== false && (
              <div className="space-y-2 pt-1 border-t border-[#F0F1F3]">
                <div className="flex items-center justify-between">
                  <span
                    onClick={() =>
                      onChange(
                        "quickAskBorderEnabled",
                        !config.quickAskBorderEnabled
                      )
                    }
                    className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none"
                  >
                    Border
                  </span>
                  <BuilderSwitch
                    checked={config.quickAskBorderEnabled}
                    onCheckedChange={(val) =>
                      onChange("quickAskBorderEnabled", val)
                    }
                  />
                </div>

                {config.quickAskBorderEnabled && (
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-[#565C66] text-[13px]">
                      Hover border color
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <input
                          type="color"
                          value={config.quickAskBorderColor || "#673DE6"}
                          onChange={(e) =>
                            onChange("quickAskBorderColor", e.target.value)
                          }
                          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                          title="Pick hover border color"
                        />
                        <div
                          style={{
                            backgroundColor:
                              config.quickAskBorderColor || "#673DE6",
                          }}
                          className="w-[26px] h-[26px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
                        />
                      </div>

                      <input
                        type="text"
                        value={config.quickAskBorderColor || "#673DE6"}
                        onChange={(e) =>
                          onChange("quickAskBorderColor", e.target.value)
                        }
                        placeholder="#673DE6"
                        className="w-[110px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </AccordionSection>
  );
}
