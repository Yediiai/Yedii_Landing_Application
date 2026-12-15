"use client";

import { getCdnUrl, useLLMProviders } from "./playground-shims";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Check, Loader2, ListFilter, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModelOption {
  id: string;
  name: string;
  displayName: string;
  provider: string;
  logoUrl?: string;
  description?: string;
  isRecommended?: boolean;
  tag?: string;
  isAvailable?: boolean;
  requiresUpgrade?: boolean;
}

export function resolveLogoUrl(url?: string | null): string | null {
  return getCdnUrl(url) || null;
}

export function renderModelLogo(
  logoUrl?: string | null,
  alt?: string,
  className = "w-[20px] h-[20px]"
) {
  const resolvedUrl = resolveLogoUrl(logoUrl);
  if (!resolvedUrl) return null;

  return (
    <div
      className={cn(
        "rounded-[6px] shrink-0 overflow-hidden flex items-center justify-center bg-transparent",
        className
      )}
    >
      <img
        src={resolvedUrl}
        alt={alt || "Model logo"}
        className="w-full h-full object-contain"
        onError={(e) => {
          (e.currentTarget.parentElement as HTMLElement | null)?.style.setProperty(
            "display",
            "none"
          );
        }}
      />
    </div>
  );
}

// Backward-compatible alias for any callers
export function renderModelLogoBadge(
  logoUrlOrProvider?: string | null,
  alt?: string,
  className?: string
) {
  return renderModelLogo(logoUrlOrProvider, alt, className);
}

export interface UpgradeHoverAnchor {
  top: number;
  left: number;
  right: number;
  bottom: number;
}

export function UpgradeModelHoverCard({
  anchor,
  onMouseEnter,
  onMouseLeave,
  onUpgradeClick,
  placement = "auto",
}: {
  anchor: UpgradeHoverAnchor;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onUpgradeClick: () => void;
  placement?: "auto" | "left";
}) {
  const cardWidth = 264;
  const cardHeight = 148;
  const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;

  const fitsRight = placement !== "left" && anchor.right + 8 + cardWidth <= vw - 12;
  const left = fitsRight
    ? anchor.right + 8
    : Math.max(12, anchor.left - cardWidth - 8);
  const top = Math.max(12, Math.min(anchor.top - 8, vh - cardHeight - 12));

  return (
    <div
      style={{ top, left }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed z-[100] w-[264px] rounded-[12px] bg-white border border-[#E4E5E8] p-3.5 shadow-[0px_12px_32px_rgba(16,24,40,0.12)] text-left animate-in fade-in zoom-in-95 duration-100"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-[#17181C] leading-tight">
          Access the top AI models
        </span>
      </div>

      <p className="mt-1.5 text-[12px] leading-[17px] text-[#4A5058]">
        Upgrade to access the latest AI models from OpenAI, Anthropic (Claude) and more
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onUpgradeClick();
        }}
        className="mt-3 w-full h-[34px] px-3 rounded-[8px] bg-[#101828] hover:bg-[#1D2939] text-white text-[13px] font-medium text-center transition-colors cursor-pointer"
      >
        Upgrade plan
      </button>
    </div>
  );
}

interface PlaygroundModelDropdownProps {
  models: ModelOption[];
  selectedModel: string;
  onSelectModel: (model: ModelOption) => void;
  onClose: () => void;
  className?: string;
  direction?: "up" | "down";
  isLoading?: boolean;
}

export function PlaygroundModelDropdown({
  models,
  selectedModel,
  onSelectModel,
  onClose,
  className,
  direction = "up",
  isLoading = false,
}: PlaygroundModelDropdownProps) {
  const router = useRouter();
  const { data: apiProviders = [] } = useLLMProviders();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProviderFilter, setSelectedProviderFilter] = useState<string>("all");
  const [isProviderFilterOpen, setIsProviderFilterOpen] = useState(false);
  const [hoveredModel, setHoveredModel] = useState<ModelOption | null>(null);
  const [upgradeAnchor, setUpgradeAnchor] = useState<UpgradeHoverAnchor | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const filterPopoverRef = useRef<HTMLDivElement>(null);
  const filterButtonRef = useRef<HTMLButtonElement>(null);
  const closeUpgradeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleCloseUpgrade = () => {
    if (closeUpgradeTimerRef.current) clearTimeout(closeUpgradeTimerRef.current);
    closeUpgradeTimerRef.current = setTimeout(() => {
      setUpgradeAnchor(null);
    }, 120);
  };

  const cancelCloseUpgrade = () => {
    if (closeUpgradeTimerRef.current) {
      clearTimeout(closeUpgradeTimerRef.current);
      closeUpgradeTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (closeUpgradeTimerRef.current) clearTimeout(closeUpgradeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        isProviderFilterOpen &&
        filterPopoverRef.current &&
        !filterPopoverRef.current.contains(target) &&
        filterButtonRef.current &&
        !filterButtonRef.current.contains(target)
      ) {
        setIsProviderFilterOpen(false);
        return;
      }

      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        onClose();
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (isProviderFilterOpen) {
          setIsProviderFilterOpen(false);
        } else {
          onClose();
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, isProviderFilterOpen]);

  const groupedModels = useMemo(() => {
    const isModelLocked = (m: ModelOption) =>
      Boolean(m.requiresUpgrade || m.isAvailable === false);

    const map = new Map<string, ModelOption[]>();
    models.forEach((m) => {
      const prov = m.provider || "Other";
      if (!map.has(prov)) map.set(prov, []);
      map.get(prov)!.push(m);
    });

    const PROVIDER_ORDER = ["google", "gemini", "openai", "anthropic", "deepseek"];
    return Array.from(map.entries())
      .map(([provider, modelList]) => {
        const sortedModels = [...modelList].sort((a, b) => {
          const lockA = isModelLocked(a) ? 1 : 0;
          const lockB = isModelLocked(b) ? 1 : 0;
          return lockA - lockB;
        });
        const hasAvailable = sortedModels.some((m) => !isModelLocked(m));
        return {
          group: provider.toUpperCase(),
          provider,
          models: sortedModels,
          hasAvailable,
          logoUrl: sortedModels.find((m) => m.logoUrl)?.logoUrl,
        };
      })
      .sort((a, b) => {
        if (a.hasAvailable !== b.hasAvailable) {
          return a.hasAvailable ? -1 : 1;
        }
        const iA = PROVIDER_ORDER.indexOf(a.provider.toLowerCase());
        const iB = PROVIDER_ORDER.indexOf(b.provider.toLowerCase());
        if (iA !== -1 && iB !== -1) return iA - iB;
        if (iA !== -1) return -1;
        if (iB !== -1) return 1;
        return a.provider.localeCompare(b.provider);
      });
  }, [models]);

  const matchesProviderFilter = (providerName: string, filter: string) => {
    if (filter === "all") return true;
    const p = providerName.toLowerCase();
    const f = filter.toLowerCase();
    if (p === f) return true;
    if ((p === "google" && f === "gemini") || (p === "gemini" && f === "google")) {
      return true;
    }
    return false;
  };

  const providerFilterOptions = useMemo(() => {
    if (apiProviders.length > 0) {
      return apiProviders.map((p) => {
        const matchedGroup = groupedModels.find((grp) =>
          matchesProviderFilter(grp.provider, p.name)
        );
        return {
          id: p.id,
          name: p.name,
          count: p.modelCount ?? matchedGroup?.models.length ?? 0,
          logoUrl: matchedGroup?.logoUrl || p.logoUrl,
        };
      });
    }
    return groupedModels.map((grp) => ({
      id: grp.provider,
      name: grp.provider,
      count: grp.models.length,
      logoUrl: grp.logoUrl,
    }));
  }, [apiProviders, groupedModels]);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return groupedModels
      .filter((grp) => matchesProviderFilter(grp.provider, selectedProviderFilter))
      .map((grp) => ({
        ...grp,
        models: grp.models.filter(
          (m) =>
            !q ||
            m.name.toLowerCase().includes(q) ||
            m.displayName.toLowerCase().includes(q) ||
            m.provider.toLowerCase().includes(q) ||
            (m.description || "").toLowerCase().includes(q)
        ),
      }))
      .filter((grp) => grp.models.length > 0);
  }, [groupedModels, searchQuery, selectedProviderFilter]);

  const activeModelOption = useMemo(() => {
    const target = selectedModel.trim().toLowerCase();
    return (
      models.find(
        (m) =>
          m.id.toLowerCase() === target ||
          m.name.toLowerCase() === target ||
          m.displayName.toLowerCase() === target
      ) ||
      models[0] ||
      null
    );
  }, [models, selectedModel]);

  const previewModel = hoveredModel || activeModelOption;
  const filteredModelsCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.models.length, 0),
    [filteredGroups]
  );

  return (
    <div
      ref={dropdownRef}
      style={{
        boxShadow:
          direction === "down"
            ? "0px 16px 34px 0px rgba(16, 24, 40, 0.16)"
            : "0px -16px 34px 0px rgba(16, 24, 40, 0.16)",
      }}
      className={cn(
        "w-[min(399px,calc(100vw-32px))] h-[454px] max-h-[75vh] rounded-[11px] border border-[#E4E5E8] bg-white flex flex-col overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-100",
        className
      )}
    >
      {/* Search & Filter Header */}
      <div className="p-2.5 flex items-center gap-2 border-b border-[#EFEFF1] shrink-0 bg-white relative">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#8A9099] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search models or providers..."
            className="w-full h-[36px] pl-9 pr-3 rounded-[9px] border border-[#E0E2E6] text-[13.5px] text-[#141C2E] placeholder:text-[#757575] focus:outline-none focus:border-[#141C2E]"
            autoFocus
          />
        </div>

        <button
          ref={filterButtonRef}
          type="button"
          onClick={() => setIsProviderFilterOpen((prev) => !prev)}
          className={cn(
            "h-[36px] px-3 rounded-[9px] border flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer shrink-0 select-none",
            selectedProviderFilter !== "all"
              ? "bg-[#141C2E] border-[#141C2E] text-white"
              : "border-[#E0E2E6] bg-white text-[#4A5058] hover:bg-[#F9FAFB]"
          )}
        >
          <ListFilter className="h-3.5 w-3.5 shrink-0" />
          <span>{selectedProviderFilter !== "all" ? selectedProviderFilter : "Filter"}</span>
          {selectedProviderFilter !== "all" && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProviderFilter("all");
              }}
              className="ml-0.5 hover:text-slate-300 p-0.5 cursor-pointer"
            >
              <X className="h-3 w-3" />
            </span>
          )}
        </button>

        {/* Providers Filter Popover */}
        {isProviderFilterOpen && (
          <div
            ref={filterPopoverRef}
            style={{
              boxShadow: "0px 14px 30px 0px rgba(16, 24, 40, 0.18)",
            }}
            className="absolute top-[52px] right-2.5 w-[240px] bg-white rounded-[10px] border border-[#E4E5E8] p-[6px] z-50 animate-in fade-in-0 zoom-in-95 duration-150"
          >
            <div className="text-[11px] font-bold text-[#9AA0A8] uppercase tracking-[0.92px] px-2.5 pt-2 pb-1.5">
              PROVIDERS
            </div>

            <div className="space-y-0.5 max-h-[240px] overflow-y-auto custom-slim-scrollbar">
              {providerFilterOptions.map((p) => {
                const isChecked =
                  selectedProviderFilter !== "all" &&
                  matchesProviderFilter(p.name, selectedProviderFilter);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedProviderFilter(isChecked ? "all" : p.name);
                      setIsProviderFilterOpen(false);
                    }}
                    className={cn(
                      "w-full h-[34px] px-2.5 rounded-[8px] flex items-center justify-between cursor-pointer transition-colors text-left",
                      isChecked ? "bg-[#F5F6F8]" : "hover:bg-[#F5F6F8]"
                    )}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {p.logoUrl ? renderModelLogo(p.logoUrl, p.name, "w-4 h-4") : null}
                      <span className="text-[13.5px] font-medium text-[#22262E] truncate">
                        {p.name}
                      </span>
                    </div>
                    <span className="text-[12px] text-[#9AA0A8] shrink-0 ml-1">
                      {p.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 mt-1 border-t border-[#F1F2F4]">
              <button
                type="button"
                onClick={() => {
                  setSelectedProviderFilter("all");
                  setIsProviderFilterOpen(false);
                }}
                className="w-full h-[34px] px-2.5 flex items-center text-[13.5px] font-semibold text-[#141C2E] hover:bg-[#F5F6F8] rounded-[6px] transition-colors cursor-pointer"
              >
                Clear filter
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Models List by Provider */}
      <div className="flex-1 overflow-y-auto custom-slim-scrollbar p-2 space-y-3">
        {filteredGroups.map((grp) => (
          <div key={grp.group} className="space-y-1">
            <div className="flex items-center justify-between px-2 pt-1 pb-0.5">
              <span className="text-[11px] font-bold text-[#9AA0A8] uppercase tracking-[0.92px]">
                {grp.group}
              </span>
            </div>

            {grp.models.map((m) => {
              const needsUpgrade = Boolean(m.requiresUpgrade || m.isAvailable === false);
              const isCurrent =
                !needsUpgrade &&
                (m.name.toLowerCase() === selectedModel.toLowerCase() ||
                  m.displayName.toLowerCase() === selectedModel.toLowerCase() ||
                  m.id.toLowerCase() === selectedModel.toLowerCase());

              return (
                <button
                  key={m.id || m.name}
                  type="button"
                  onMouseEnter={(e) => {
                    setHoveredModel(m);
                    if (needsUpgrade) {
                      cancelCloseUpgrade();
                      const r = e.currentTarget.getBoundingClientRect();
                      setUpgradeAnchor({
                        top: r.top,
                        left: r.left,
                        right: r.right,
                        bottom: r.bottom,
                      });
                    } else {
                      setUpgradeAnchor(null);
                    }
                  }}
                  onMouseLeave={() => {
                    if (needsUpgrade) {
                      scheduleCloseUpgrade();
                    }
                  }}
                  onClick={(e) => {
                    if (needsUpgrade) {
                      cancelCloseUpgrade();
                      const r = e.currentTarget.getBoundingClientRect();
                      setUpgradeAnchor({
                        top: r.top,
                        left: r.left,
                        right: r.right,
                        bottom: r.bottom,
                      });
                      return;
                    }
                    onSelectModel(m);
                    onClose();
                  }}
                  aria-disabled={needsUpgrade}
                  className={cn(
                    "w-full h-[36px] px-2 rounded-[6px] flex items-center justify-between text-left transition-colors select-none",
                    needsUpgrade ? "cursor-not-allowed" : "cursor-pointer",
                    isCurrent ? "bg-[#F2F4F8]" : !needsUpgrade && "hover:bg-[#F9FAFB]"
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-[22px] h-[22px] rounded-[6px] flex items-center justify-center shrink-0">
                      {renderModelLogo(m.logoUrl, m.displayName || m.name, "w-[20px] h-[20px]")}
                    </div>
                    <span className="text-[14px] font-medium text-[#17181C] truncate">
                      {m.displayName || m.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {m.isRecommended && (
                      <span className="h-[19px] px-1.5 rounded-[5px] bg-[#EEF0F5] text-[#141C2E] text-[11px] font-semibold flex items-center">
                        Recommended
                      </span>
                    )}
                    <span className="w-[18px] h-[18px] flex items-center justify-center shrink-0">
                      {needsUpgrade ? (
                        <img
                          src="/images/upgrade.svg?v=3"
                          alt="Upgrade required"
                          title="Upgrade plan to unlock this model"
                          className="w-[15px] h-[15px] object-contain"
                        />
                      ) : (
                        <Info className="w-[15px] h-[15px] text-[#9AA0A8]" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ))}

        {isLoading && models.length === 0 ? (
          <div className="space-y-3 p-1 animate-pulse">
            <div className="px-2 pt-1">
              <div className="h-3 w-16 rounded bg-[#E5E7EB]" />
            </div>
            {Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="h-[36px] px-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-1">
                  <div className="w-[20px] h-[20px] rounded-[6px] bg-[#E5E7EB] shrink-0" />
                  <div className="h-3.5 w-32 rounded bg-[#E5E7EB]" />
                </div>
                <div className="w-3.5 h-3.5 rounded-full bg-[#F2F3F6] shrink-0" />
              </div>
            ))}
          </div>
        ) : filteredGroups.length === 0 ? (
          <div className="py-12 px-4 text-center text-[13px] text-[#8A9099]">
            No models found matching your search or filter.
          </div>
        ) : null}
      </div>

      {/* Bottom Model Preview & Count Footer */}
      <div className="p-3 px-3.5 bg-[#FAFAFB] border-t border-[#F1F2F4] shrink-0 flex flex-col justify-between">
        {previewModel ? (
          <div className="space-y-0.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold text-[#141C2E]">
                {previewModel.displayName || previewModel.name}
              </span>
            </div>
            <p className="text-[12px] leading-[17px] text-[#4A5058] line-clamp-2">
              {previewModel.description ||
                `${previewModel.displayName || previewModel.name} conversational AI model.`}
            </p>
            <span className="text-[11.5px] text-[#8A9099] block pt-0.5">
              {previewModel.tag ||
                (previewModel.isRecommended
                  ? "Recommended · Multimodal"
                  : "High Performance")}
            </span>
          </div>
        ) : null}
        <div
          className={cn(
            "flex items-center justify-between text-[11.5px] text-[#9AA0A8]",
            previewModel && "pt-2 border-t border-[#EDEDF0] mt-2"
          )}
        >
          <span>
            {selectedProviderFilter !== "all"
              ? `${filteredModelsCount} models · Filtered by ${selectedProviderFilter}`
              : `${models.length} models · ${groupedModels.length} providers`}
          </span>
        </div>
      </div>

      {upgradeAnchor && (
        <UpgradeModelHoverCard
          anchor={upgradeAnchor}
          onMouseEnter={cancelCloseUpgrade}
          onMouseLeave={scheduleCloseUpgrade}
          onUpgradeClick={() => {
            setUpgradeAnchor(null);
            onClose();
            router.push("/plans");
          }}
        />
      )}
    </div>
  );
}
