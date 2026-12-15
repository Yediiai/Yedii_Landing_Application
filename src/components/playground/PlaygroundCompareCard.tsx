"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChatLLMModels } from "./playground-shims";
import {
  PlaygroundModelDropdown,
  renderModelLogo,
  renderModelLogoBadge,
  ModelOption,
} from "./PlaygroundModelDropdown";

export type { ModelOption };



interface PlaygroundCompareCardProps {
  model1: string;
  model2: string;
  onModel1Change: (model: string) => void;
  onModel2Change: (model: string) => void;
  onBackToSingle: () => void;
  models?: ModelOption[];
}

export function PlaygroundCompareCard({
  model1,
  model2,
  onModel1Change,
  onModel2Change,
  onBackToSingle,
  models: externalModels,
}: PlaygroundCompareCardProps) {
  const { data: apiModels = [], isLoading: isLoadingModels } = useChatLLMModels();
  const [openDropdown, setOpenDropdown] = useState<1 | 2 | null>(null);

  const dropdown1Ref = useRef<HTMLDivElement>(null);
  const dropdown2Ref = useRef<HTMLDivElement>(null);

  const availableModels: ModelOption[] = useMemo(() => {
    if (externalModels && externalModels.length > 0) {
      return externalModels;
    }
    if (apiModels && apiModels.length > 0) {
      return apiModels.map((m) => {
        let prov = "OpenAI";
        if (typeof m.provider === "object" && m.provider && (m.provider as any).name) {
          prov = (m.provider as any).name;
        } else if (typeof m.provider === "string" && m.provider) {
          prov = m.provider;
        }
        return {
          id: m.id || (m as any)._id || m.name,
          name: m.name,
          displayName: m.name,
          provider: prov,
          logoUrl: m.logoUrl || (m as any).providerLogoUrl || (m as any).logo_url,
          description: m.description,
          isRecommended: Boolean(m.recommended),
          isAvailable: m.isAvailable,
          requiresUpgrade: m.requiresUpgrade,
        };
      });
    }
    return [];
  }, [externalModels, apiModels]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        openDropdown === 1 &&
        dropdown1Ref.current &&
        !dropdown1Ref.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
      if (
        openDropdown === 2 &&
        dropdown2Ref.current &&
        !dropdown2Ref.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  const model1Obj = useMemo(() => {
    return (
      availableModels.find(
        (m) =>
          m.displayName.toLowerCase() === model1.toLowerCase() ||
          m.name.toLowerCase() === model1.toLowerCase() ||
          m.id === model1
      ) ||
      availableModels[0] || {
        id: "m1",
        name: model1,
        displayName: model1,
        provider: "OpenAI",
      }
    );
  }, [availableModels, model1]);

  const model2Obj = useMemo(() => {
    return (
      availableModels.find(
        (m) =>
          m.displayName.toLowerCase() === model2.toLowerCase() ||
          m.name.toLowerCase() === model2.toLowerCase() ||
          m.id === model2
      ) ||
      availableModels.find((m) => m.provider !== model1Obj.provider) ||
      availableModels[1] || {
        id: "m2",
        name: model2,
        displayName: model2,
        provider: "Anthropic",
      }
    );
  }, [availableModels, model2, model1Obj.provider]);

  return (
    <div className="w-full max-w-[1010.4px] min-h-[129.2px] h-[129.2px] rounded-[11px] border-[0.8px] border-[#EAEBEE] bg-[#FAFAFB] p-[13px] flex flex-col justify-between select-none mx-auto shrink-0">
      {/* Top Header Row */}
      <div className="flex items-center justify-between">
        <h3 className="w-[130px] h-[16px] text-[13.5px] font-semibold text-[#17181C] tracking-[-0.11px] leading-none flex items-center">
          Compare responses
        </h3>
        <button
          type="button"
          onClick={onBackToSingle}
          className="w-[176.6px] h-[30px] rounded-[8px] border-[0.8px] border-[#E4E5E8] bg-white px-[10px] flex items-center justify-center gap-[7px] hover:bg-slate-50 transition-colors cursor-pointer shrink-0 shadow-none"
        >
          <ArrowLeft className="h-[14px] w-[14px] stroke-[1.5] text-[#6B7280] shrink-0" />
          <span className="w-[134px] h-[16px] text-[13.5px] font-medium text-[#6B7280] leading-none tracking-[0px] text-center flex items-center justify-center">
            Back to single model
          </span>
        </button>
      </div>

      {/* Model Selection Row (margin width: 982.8px, height: 71.6px, pt: 11px) */}
      <div className="w-full max-w-[982.8px] h-[71.6px] pt-[11px] grid grid-cols-2 gap-[12px] mx-auto">
        {/* Model 1 Column */}
        <div className="flex flex-col gap-1.5 relative min-w-0" ref={dropdown1Ref}>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.69px] text-[#9AA0A8] leading-none whitespace-nowrap">
            MODEL 1
          </span>
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(openDropdown === 1 ? null : 1);
              }}
              className="w-full h-[42px] rounded-[10px] border-[0.8px] border-[#E0E2E6] bg-white px-[12px] gap-[9px] flex items-center justify-between hover:border-[#D1D5DB] transition-colors cursor-pointer shadow-none"
            >
              {/* Left: Provider Icon & Model Name */}
              <div className="flex items-center gap-[9px] min-w-0">
                {renderModelLogo(model1Obj.logoUrl, model1Obj.displayName || model1Obj.name)}
                <span className="text-[14px] font-medium text-[#17181C] tracking-[0px] leading-none truncate whitespace-nowrap">
                  {model1Obj.displayName || model1Obj.name}
                </span>
                {model1Obj.isRecommended && (
                  <span className="bg-[#141C2E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] shrink-0 leading-none whitespace-nowrap">
                    Rec
                  </span>
                )}
              </div>

              {/* Right: Provider & Chevron */}
              <div className="flex items-center gap-1.5 shrink-0 text-[#8A9099]">
                <span className="text-[12.5px] font-normal text-[#8A9099] leading-none tracking-[0px] whitespace-nowrap">
                  {model1Obj.provider}
                </span>
                <ChevronDown
                  className={cn(
                    "h-[12px] w-[12px] text-[#8A9099] stroke-[1.8] shrink-0 transition-transform",
                    openDropdown === 1 && "rotate-180"
                  )}
                />
              </div>
            </button>

            {/* Dropdown Menu Model 1 (Matching the exact single model popup) */}
            {openDropdown === 1 && (
              <PlaygroundModelDropdown
                models={availableModels}
                selectedModel={model1}
                isLoading={isLoadingModels}
                onSelectModel={(m) => {
                  onModel1Change(m.id || m.displayName || m.name);
                  setOpenDropdown(null);
                }}
                onClose={() => setOpenDropdown(null)}
                className="absolute bottom-[calc(100%+8px)] left-0"
                direction="up"
              />
            )}
          </div>
        </div>

        {/* Model 2 Column */}
        <div className="flex flex-col gap-1.5 relative min-w-0" ref={dropdown2Ref}>
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.69px] text-[#9AA0A8] leading-none whitespace-nowrap">
            MODEL 2
          </span>
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(openDropdown === 2 ? null : 2);
              }}
              className="w-full h-[42px] rounded-[10px] border-[0.8px] border-[#E0E2E6] bg-white px-[12px] gap-[9px] flex items-center justify-between hover:border-[#D1D5DB] transition-colors cursor-pointer shadow-none"
            >
              {/* Left: Provider Icon & Model Name */}
              <div className="flex items-center gap-[9px] min-w-0">
                {renderModelLogo(model2Obj.logoUrl, model2Obj.displayName || model2Obj.name)}
                <span className="text-[14px] font-medium text-[#17181C] tracking-[0px] leading-none truncate whitespace-nowrap">
                  {model2Obj.displayName || model2Obj.name}
                </span>
                {model2Obj.isRecommended && (
                  <span className="bg-[#141C2E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] shrink-0 leading-none whitespace-nowrap">
                    Rec
                  </span>
                )}
              </div>

              {/* Right: Provider & Chevron */}
              <div className="flex items-center gap-1.5 shrink-0 text-[#8A9099]">
                <span className="text-[12.5px] font-normal text-[#8A9099] leading-none tracking-[0px] whitespace-nowrap">
                  {model2Obj.provider}
                </span>
                <ChevronDown
                  className={cn(
                    "h-[12px] w-[12px] text-[#8A9099] stroke-[1.8] shrink-0 transition-transform",
                    openDropdown === 2 && "rotate-180"
                  )}
                />
              </div>
            </button>

            {/* Dropdown Menu Model 2 (Matching the exact single model popup) */}
            {openDropdown === 2 && (
              <PlaygroundModelDropdown
                models={availableModels}
                selectedModel={model2}
                isLoading={isLoadingModels}
                onSelectModel={(m) => {
                  onModel2Change(m.id || m.displayName || m.name);
                  setOpenDropdown(null);
                }}
                onClose={() => setOpenDropdown(null)}
                className="absolute bottom-[calc(100%+8px)] left-0"
                direction="up"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
