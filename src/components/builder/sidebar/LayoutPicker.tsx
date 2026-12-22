"use client";

import React, { useId, useState } from "react";
import { ChevronDown, ChevronUp, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WidgetLayoutMode } from "../types";

export interface LayoutPickerProps {
  value: WidgetLayoutMode;
  onChange: (layout: WidgetLayoutMode) => void;
  isOpen?: boolean;
  onToggle?: () => void;
}

interface LayoutOption {
  id: WidgetLayoutMode;
  title: string;
  description: string;
  lozenge?: string;
}

const LAYOUT_OPTIONS: LayoutOption[] = [
  {
    id: "classic",
    title: "Classic chat",
    description: "Direct conversation. Opens straight into chat.",
    lozenge: "Default",
  },
  {
    id: "messenger",
    title: "Messenger home",
    description: "Branded home with tabs, news and help links.",
  },
];

function ClassicThumbnail() {
  return (
    <div
      aria-hidden="true"
      className="w-[84px] h-[64px] shrink-0 rounded-[6px] border border-border bg-muted/40 p-1.5 flex flex-col justify-between overflow-hidden"
    >
      <div className="space-y-1">
        <div className="h-1.5 w-9 rounded-full bg-muted-foreground/30" />
        <div className="h-1.5 w-11 rounded-full bg-muted-foreground/25" />
        <div className="h-1.5 w-8 rounded-full bg-muted-foreground/60 ml-auto mt-1.5" />
      </div>
      <div className="h-2.5 w-full rounded-[3px] border border-border bg-background/90" />
    </div>
  );
}

function MessengerThumbnail() {
  return (
    <div
      aria-hidden="true"
      className="w-[84px] h-[64px] shrink-0 rounded-[6px] border border-border bg-muted/40 overflow-hidden flex flex-col justify-between"
    >
      <div
        style={{ backgroundImage: "linear-gradient(135deg, #111827, #374151)" }}
        className="h-[38%] w-full shrink-0"
      />
      <div className="px-1.5 -mt-1.5 space-y-1 flex-1">
        <div className="h-3 w-full rounded-[3px] bg-white border border-black/5 shadow-2xs" />
        <div className="h-3 w-full rounded-[3px] bg-white border border-black/5 shadow-2xs" />
      </div>
      <div className="h-2.5 px-2 flex items-center justify-around border-t border-border/60 bg-background/80">
        <span className="w-2.5 h-1 rounded-full bg-foreground/75" />
        <span className="w-2.5 h-1 rounded-full bg-muted-foreground/30" />
        <span className="w-2.5 h-1 rounded-full bg-muted-foreground/30" />
      </div>
    </div>
  );
}

export function LayoutPicker({ value, onChange, isOpen, onToggle }: LayoutPickerProps) {
  const groupName = useId();
  const [internalOpen, setInternalOpen] = useState(false);
  const expanded = isOpen ?? internalOpen;
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };
  const activeValue: WidgetLayoutMode = value === "messenger" ? "messenger" : "classic";

  return (
    <div className="px-4 py-3.5">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={handleToggle}
        className="w-full flex items-center justify-between gap-2 cursor-pointer text-left group focus:outline-none"
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <LayoutGrid className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          <span className="font-semibold text-foreground text-[13.5px]">Layout</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] text-muted-foreground">Widget mode</span>
          {expanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
          )}
        </div>
      </button>

      {expanded && (
        <div
          role="radiogroup"
          aria-label="Widget layout"
          className="flex flex-col gap-2 mt-2.5 animate-in fade-in-0 duration-150"
        >
        {LAYOUT_OPTIONS.map((option) => {
          const isSelected = activeValue === option.id;

          return (
            <label
              key={option.id}
              data-layout-option={option.id}
              data-selected={isSelected ? "true" : "false"}
              className={cn(
                "relative flex items-center gap-3 p-[10px] rounded-[8px] border transition-colors cursor-pointer select-none",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#111827] dark:has-[:focus-visible]:outline-white has-[:focus-visible]:outline-offset-2",
                isSelected
                  ? "bg-[#F9FAFB] dark:bg-white/5 border-[#111827] dark:border-white ring-1 ring-inset ring-[#111827] dark:ring-white"
                  : "border-border bg-card hover:bg-accent/50"
              )}
            >
              <input
                type="radio"
                name={groupName}
                value={option.id}
                checked={isSelected}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />

              {option.id === "classic" ? (
                <ClassicThumbnail />
              ) : (
                <MessengerThumbnail />
              )}

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[13px] font-semibold text-foreground leading-tight">
                    {option.title}
                  </span>
                  {option.lozenge && (
                    <span className="text-[10px] font-bold uppercase tracking-wide rounded-[3px] px-1.5 py-0.5 leading-none bg-muted text-muted-foreground">
                      {option.lozenge}
                    </span>
                  )}
                </div>
                <p className="text-[12px] text-muted-foreground leading-snug line-clamp-2">
                  {option.description}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={cn(
                  "w-[18px] h-[18px] rounded-full border-2 shrink-0 flex items-center justify-center transition-colors",
                  isSelected
                    ? "border-[#111827] bg-[#111827] dark:border-white dark:bg-white"
                    : "border-muted-foreground/40 bg-transparent"
                )}
              >
                {isSelected && (
                  <span className="w-[6px] h-[6px] rounded-full bg-white dark:bg-[#111827]" />
                )}
              </span>
            </label>
          );
        })}
        </div>
      )}
    </div>
  );
}

