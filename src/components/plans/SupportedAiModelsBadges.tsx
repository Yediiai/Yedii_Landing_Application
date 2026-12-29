"use client";

import React from "react";
import { Check } from "lucide-react";
import type { LlmProviderItem } from "@/services/llm.service";

function resolveCdnLogoUrl(logoUrl?: string | null): string | null {
  if (!logoUrl) return null;
  if (/^https?:\/\//i.test(logoUrl)) return logoUrl;
  const base = (
    process.env.NEXT_PUBLIC_CLOUDFLARE_R2_PUBLIC_URL ||
    process.env.NEXT_PUBLIC_CDN_URL ||
    "https://cdn.yedii.com"
  ).replace(/\/$/, "");
  const cleanPath = logoUrl.replace(/^\/+/, "");
  return `${base}/${cleanPath}`;
}

interface SupportedAiModelsBadgesProps {
  providers?: LlmProviderItem[];
  compact?: boolean;
}

export function SupportedAiModelsBadges({
  providers = [],
  compact = false,
}: SupportedAiModelsBadgesProps) {
  const providerNames = providers.map((p) => p.name).filter(Boolean).join(", ");
  const titleText = providerNames
    ? `Supported AI Models: ${providerNames}`
    : "Supported AI Models";

  const badges = (
    <div
      className={`flex items-center -space-x-1.5 shrink-0 ${compact ? "justify-center" : "pl-1"}`}
      title={titleText}
    >
      {providers.map((provider) => {
        const logoSrc = resolveCdnLogoUrl(provider.logoUrl);
        return (
          <div
            key={provider.id}
            title={provider.name}
            className="w-[20px] h-[20px] rounded-full bg-white border-[1.5px] border-white shadow-xs overflow-hidden flex items-center justify-center hover:scale-125 hover:z-10 transition-transform cursor-pointer shrink-0"
          >
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={provider.name}
                className="w-full h-full object-contain rounded-full"
              />
            ) : (
              <span className="text-[9px] font-semibold text-[#141C2E] bg-[#F3F4F6] w-full h-full flex items-center justify-center">
                {provider.name.slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );

  if (compact) {
    return providers.length > 0 ? badges : <span className="text-[#8A9099]">—</span>;
  }

  return (
    <div className="flex items-center justify-between gap-1.5 py-0.5 border-b border-[#F1F2F4] pb-2.5 mb-2.5">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-[14px] h-[14px] flex items-center justify-center shrink-0">
          <Check className="w-[12px] h-[12px] stroke-[2.5] text-[#141C2E]" />
        </div>
        <span className="text-[13.5px] font-normal text-[#3A4049] leading-[19.6px] whitespace-nowrap">
          AI Models
        </span>
      </div>
      {badges}
    </div>
  );
}
