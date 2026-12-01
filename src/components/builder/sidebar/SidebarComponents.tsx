"use client";

import React, { useState } from "react";
import { Info, Check, ChevronsUpDown, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CHATKIT_TOKENS } from "../theme";

export const PRESET_FONTS = ["Inter", "OpenAI Sans", "Geist Sans", "Roboto", "System"];

export function BuilderSwitch({
  checked,
  onCheckedChange,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      style={{
        backgroundColor: checked
          ? CHATKIT_TOKENS.colors.neutral950
          : CHATKIT_TOKENS.colors.neutral200,
      }}
      className="relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none"
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
          checked ? "translate-x-[18px]" : "translate-x-[2px]"
        )}
      />
    </button>
  );
}

export function InfoTip({ text }: { text: string }) {
  return (
    <span
      className="inline-flex items-center text-[#8C919D] hover:text-[#565C66] cursor-pointer transition-colors ml-1"
      title={text}
    >
      <Info className="h-3.5 w-3.5 stroke-[1.8]" />
    </span>
  );
}

export function ColorRow({
  label,
  enabled,
  onToggle,
  color,
  onColorChange,
  defaultColor = "#FFFFFF",
}: {
  label: string;
  enabled: boolean;
  onToggle: (enabled: boolean) => void;
  color: string;
  onColorChange: (color: string) => void;
  defaultColor?: string;
}) {
  return (
    <div className="space-y-1.5 pt-0.5">
      <div className="flex items-center justify-between">
        <span
          onClick={() => onToggle(!enabled)}
          className="text-[#565C66] text-[13px] cursor-pointer hover:text-[#1F1F1F] transition-colors select-none"
        >
          {label}
        </span>
        <BuilderSwitch checked={enabled} onCheckedChange={onToggle} />
      </div>

      {enabled && (
        <div className="flex items-center justify-end gap-2 pt-0.5">
          <div className="relative">
            <input
              type="color"
              value={color || defaultColor}
              onChange={(e) => onColorChange(e.target.value)}
              className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
              title={`Pick ${label}`}
            />
            <div
              style={{ backgroundColor: color || defaultColor }}
              className="w-[24px] h-[24px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
            />
          </div>

          <input
            type="text"
            value={color}
            onChange={(e) => onColorChange(e.target.value)}
            placeholder={defaultColor}
            className="w-[100px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
          />
        </div>
      )}
    </div>
  );
}

export interface BuilderDropdownProps<T extends string> {
  value: T;
  options: readonly T[] | T[];
  onChange: (value: T) => void;
  minWidth?: string;
}

export function BuilderDropdown<T extends string>({
  value,
  options,
  onChange,
  minWidth = "150px",
}: BuilderDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{ boxShadow: CHATKIT_TOKENS.shadows.xs }}
        className="h-[30px] px-2.5 bg-white rounded-[8px] flex items-center justify-between gap-2 cursor-pointer text-xs font-medium text-[#1F1F1F] hover:bg-[#F9FAFB] active:bg-[#F3F4F6] transition-colors select-none"
      >
        <span className="truncate">{value}</span>
        <ChevronsUpDown className="h-3 w-3 text-[#8C919D] stroke-[2] shrink-0" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            style={{ minWidth }}
            className="absolute top-full right-0 mt-1.5 bg-white rounded-[14px] border border-[#E5E7EB] shadow-xl p-1.5 space-y-0.5 z-50 animate-in fade-in zoom-in-95 duration-100"
          >
            {options.map((opt) => {
              const isSelected = opt === value;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full h-8 px-2.5 rounded-[8px] flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer text-left select-none",
                    isSelected
                      ? "bg-[#F3F4F6] text-[#1F1F1F]"
                      : "text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#1F1F1F]"
                  )}
                >
                  <div className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[#1F1F1F] stroke-[2.5]" />
                    )}
                  </div>
                  <span className="truncate">{opt}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export interface AccordionSectionProps {
  id?: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  infoTip?: string;
  badge?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function AccordionSection({
  title,
  isOpen,
  onToggle,
  infoTip,
  badge,
  action,
  children,
}: AccordionSectionProps) {
  return (
    <div className="border-b border-[#F0F1F3] last:border-b-0">
      <div
        onClick={onToggle}
        className="w-full py-3.5 px-4 flex items-center justify-between text-left hover:bg-[#F9FAFB] transition-colors cursor-pointer select-none group"
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="font-semibold text-[#1F1F1F] text-[13.5px] truncate">
            {title}
          </span>
          {badge && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#673DE6]/10 text-[#673DE6]">
              {badge}
            </span>
          )}
          {infoTip && <InfoTip text={infoTip} />}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {action && (
            <div onClick={(e) => e.stopPropagation()}>
              {action}
            </div>
          )}
          <div className="p-1 rounded-md text-[#8C919D] group-hover:text-[#1F1F1F] transition-colors">
            <ChevronDown
              className={cn(
                "h-4 w-4 stroke-[2] transition-transform duration-200",
                isOpen ? "rotate-180" : "rotate-0"
              )}
            />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "transition-all duration-200 ease-in-out",
          isOpen ? "block px-4 pb-4 pt-1 space-y-3.5" : "hidden"
        )}
      >
        {children}
      </div>
    </div>
  );
}
