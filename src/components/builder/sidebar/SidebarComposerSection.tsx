"use client";

import React from "react";
import { Paperclip, Mic } from "lucide-react";
import { BuilderConfig } from "../types";
import { CHATKIT_TOKENS } from "../theme";
import {
  AccordionSection,
  BuilderSwitch,
  ColorRow,
} from "./SidebarComponents";

interface SidebarComposerSectionProps {
  config: BuilderConfig;
  onChange: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function SidebarComposerSection({
  config,
  onChange,
  isOpen,
  onToggle,
}: SidebarComposerSectionProps) {
  const shadowXs = { boxShadow: CHATKIT_TOKENS.shadows.xs };

  return (
    <AccordionSection
      title="Composer"
      isOpen={isOpen}
      onToggle={onToggle}
      infoTip="Message composer placeholder, input colors, pin attachment and mic controls."
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-[#565C66] text-[13px] shrink-0">Placeholder</span>
        <input
          type="text"
          value={config.composerPlaceholder}
          onChange={(e) => onChange("composerPlaceholder", e.target.value)}
          style={shadowXs}
          className="w-[180px] bg-white rounded-[6px] px-2.5 py-1 text-xs text-[#1F1F1F] focus:outline-none placeholder:text-[#9CA3AF] border border-[#E5E7EB]"
          placeholder="Ask a question..."
        />
      </div>

      {/* Composer Background Color */}
      <ColorRow
        label="Background color"
        enabled={config.composerBgColorEnabled}
        onToggle={(val) => onChange("composerBgColorEnabled", val)}
        color={config.composerBgColor || "#FFFFFF"}
        onColorChange={(val) => onChange("composerBgColor", val)}
        defaultColor="#FFFFFF"
      />

      {/* Composer Input Text Color */}
      <ColorRow
        label="Input text color"
        enabled={config.composerTextColorEnabled}
        onToggle={(val) => onChange("composerTextColorEnabled", val)}
        color={config.composerTextColor || "#1F1F1F"}
        onColorChange={(val) => onChange("composerTextColor", val)}
        defaultColor="#1F1F1F"
      />

      {/* Composer Placeholder Color */}
      <ColorRow
        label="Placeholder color"
        enabled={config.composerPlaceholderColorEnabled}
        onToggle={(val) => onChange("composerPlaceholderColorEnabled", val)}
        color={config.composerPlaceholderColor || "#8C919D"}
        onColorChange={(val) => onChange("composerPlaceholderColor", val)}
        defaultColor="#8C919D"
      />

      <div className="flex items-center justify-between pt-1 border-t border-[#F1F3F5]">
        <span
          onClick={() => onChange("attachmentsPinEnabled", !config.attachmentsPinEnabled)}
          className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none flex items-center gap-1.5"
        >
          <Paperclip className="h-3.5 w-3.5 text-[#8C919D]" />
          Attachment (Pin)
        </span>
        <BuilderSwitch
          checked={config.attachmentsPinEnabled}
          onCheckedChange={(val) => onChange("attachmentsPinEnabled", val)}
        />
      </div>

      <div className="flex items-center justify-between">
        <span
          onClick={() => onChange("voiceMicEnabled", !config.voiceMicEnabled)}
          className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none flex items-center gap-1.5"
        >
          <Mic className="h-3.5 w-3.5 text-[#8C919D]" />
          Voice Input (Mic)
        </span>
        <BuilderSwitch
          checked={config.voiceMicEnabled}
          onCheckedChange={(val) => onChange("voiceMicEnabled", val)}
        />
      </div>
    </AccordionSection>
  );
}
