"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SegmentedControlOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

interface SegmentedControlProps<T extends string> {
  value: T;
  options: SegmentedControlOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  size?: "sm" | "md";
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  className,
  size = "sm",
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      className={cn(
        "flex items-center p-0.5 rounded-[8px] bg-[#F3F4F6] border border-[#E5E7EB] w-full overflow-hidden",
        className
      )}
    >
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(opt.value)}
            className={cn(
              "flex-1 min-w-0 flex items-center justify-center gap-1.5 rounded-[6px] font-medium transition-all cursor-pointer select-none",
              size === "sm" ? "py-1 px-1.5 text-[12px]" : "py-1.5 px-3 text-[13px]",
              isSelected
                ? "bg-white text-[#111827] shadow-xs font-semibold"
                : "text-[#6B7280] hover:text-[#111827] hover:bg-white/50"
            )}
          >
            {opt.icon}
            <span className="truncate">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
