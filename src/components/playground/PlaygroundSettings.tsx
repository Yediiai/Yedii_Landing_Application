"use client";

import React, { useState, useRef, useEffect } from "react";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlaygroundSettingsProps {
  temperature?: number;
  onTemperatureChange?: (val: number) => void;
  className?: string;
}

export function PlaygroundSettings({
  temperature,
  onTemperatureChange,
  className,
}: PlaygroundSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Uncontrolled fallback (default 0.2 matches deterministic side in design)
  const [localTemp, setLocalTemp] = useState(0.2);
  const currentTemp = temperature !== undefined ? temperature : localTemp;

  const handleTempChange = (val: number) => {
    if (onTemperatureChange) {
      onTemperatureChange(val);
    } else {
      setLocalTemp(val);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Percentage 0..100 based on min: 0, max: 1
  const percentage = Math.min(Math.max(currentTemp * 100, 0), 100);

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "h-[28px] px-[8px] rounded-[8px] flex items-center justify-between gap-[7px] text-[12.5px] transition-colors cursor-pointer border",
          isOpen
            ? "bg-slate-100 text-[#17181C] border-[#E4E5E8]"
            : "text-[#6B7280] hover:text-[#17181C] hover:bg-slate-50 border-transparent hover:border-[#E4E5E8]"
        )}
        title="Settings"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span className="font-[500] leading-none tracking-[0px]">Settings</span>
      </button>

      {isOpen && (
        <div className="absolute bottom-[calc(100%+8px)] left-0 w-[330px] rounded-[12px] border border-[#E5E7EB] bg-white shadow-[0px_10px_28px_rgba(0,0,0,0.08)] p-4 sm:p-5 z-50 animate-in fade-in zoom-in-95 duration-100 flex flex-col">
          {/* Header */}
          <div className="flex flex-col">
            <h3 className="text-[14.5px] font-semibold text-[#111827] leading-tight tracking-tight">
              Temperature
            </h3>
            <p className="text-[12.5px] text-[#6B7280] leading-[18px] mt-1.5">
              Control the creativity and randomness of the responses generated
              by the LLM.
            </p>
          </div>

          {/* Slider section */}
          <div className="mt-4 flex flex-col">
            <div className="flex justify-between items-center text-[11.5px] text-[#6B7280] font-normal mb-2">
              <span>More deterministic</span>
              <span>More expressive</span>
            </div>

            <div className="relative h-5 flex items-center group">
              {/* Background Track */}
              <div className="absolute left-0 right-0 h-[3px] bg-[#E5E7EB] rounded-full" />

              {/* Filled Track */}
              <div
                className="absolute left-0 h-[3px] bg-[#1F2937] rounded-full pointer-events-none"
                style={{
                  width: `calc(${percentage}% - ${(percentage / 100) * 14}px + 7px)`,
                }}
              />

              {/* Thumb */}
              <div
                className="absolute w-3.5 h-3.5 bg-[#1F2937] rounded-full pointer-events-none z-10 transition-transform duration-75 shadow-sm group-hover:scale-110"
                style={{
                  left: `calc(${percentage}% - ${(percentage / 100) * 14}px)`,
                }}
              />

              {/* Floating Value Tooltip on hover */}
              <div
                className="absolute -top-7 pointer-events-none z-20 flex flex-col items-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                style={{
                  left: `calc(${percentage}% - ${(percentage / 100) * 14}px - 10px)`,
                }}
              >
                <div className="bg-[#1F2937] text-white text-[10.5px] font-medium px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                  {currentTemp.toFixed(2)}
                </div>
              </div>

              {/* Native Range Input */}
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={currentTemp}
                onChange={(e) => handleTempChange(parseFloat(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30 m-0"
                aria-label="Temperature slider"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
