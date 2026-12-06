"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { isValidHex } from "./schema";

interface ColorSwatchInputProps {
  label: string;
  color: string;
  defaultColor: string;
  onChange: (color: string) => void;
  presets?: string[];
  disabled?: boolean;
}

export function ColorSwatchInput({
  label,
  color,
  defaultColor,
  onChange,
  disabled = false,
}: ColorSwatchInputProps) {
  const isDefault =
    !color || color.toLowerCase().trim() === defaultColor.toLowerCase().trim();

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(defaultColor);
  };

  return (
    <div className={cn("space-y-1.5", disabled && "opacity-50 pointer-events-none")}>
      <div className="flex items-center justify-between">
        <span className="text-[#374151] text-[13px] font-medium">{label}</span>

        <div className="flex items-center gap-1.5">
          {!isDefault && (
            <button
              type="button"
              onClick={handleReset}
              className="p-1 rounded text-[#9CA3AF] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              title={`Reset ${label} to default (${defaultColor})`}
              aria-label={`Reset ${label}`}
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}

          {/* Color Preview & Native Picker */}
          <div className="relative flex items-center gap-1.5">
            <div className="relative">
              <input
                type="color"
                value={isValidHex(color) ? color : defaultColor}
                onChange={(e) => onChange(e.target.value)}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                title={`Pick ${label}`}
                aria-label={label}
              />
              <div
                style={{ backgroundColor: color || defaultColor }}
                className="w-[24px] h-[24px] rounded-[6px] border border-[#CBD5E1] shadow-2xs cursor-pointer hover:ring-2 hover:ring-slate-300 transition-all"
              />
            </div>

            <input
              type="text"
              value={color}
              onChange={(e) => onChange(e.target.value)}
              placeholder={defaultColor}
              maxLength={7}
              className="w-[78px] h-[26px] bg-white border border-[#E5E7EB] rounded-[5px] px-2 text-[11px] font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
