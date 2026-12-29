"use client";

import React, { useEffect, useState } from "react";
import {
  LlmCatalogItem,
  LlmProviderItem,
  LlmProviderType,
  llmService,
} from "@/services/llm.service";
import { ModelCategory } from "./modelCatalog";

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

function ModelRowSkeleton() {
  return (
    <div className="px-4 sm:px-5 py-3.5 border-t border-[#F1F2F4] min-h-[68px] flex flex-col min-[720px]:grid min-[720px]:grid-cols-[minmax(200px,1.25fr)_minmax(220px,1.5fr)_minmax(110px,0.75fr)_minmax(120px,0.8fr)] min-[720px]:items-center gap-3 min-[720px]:gap-4 animate-pulse">
      <div className="flex items-center gap-3">
        <div className="h-6 w-6 rounded-full bg-[#E5E7EB] shrink-0" />
        <div className="space-y-1.5">
          <div className="h-4 w-32 rounded bg-[#E5E7EB]" />
          <div className="h-3 w-24 rounded bg-[#F3F4F6]" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3.5 w-48 rounded bg-[#E5E7EB]" />
      </div>
      <div className="space-y-1.5">
        <div className="h-4 w-16 rounded bg-[#E5E7EB]" />
      </div>
      <div className="min-[720px]:flex min-[720px]:justify-end">
        <div className="h-6 w-20 rounded-full bg-[#F3F4F6]" />
      </div>
    </div>
  );
}

export function AiModelUsageSection() {
  const [modelCategory, setModelCategory] = useState<ModelCategory>("chat");
  const providerType: LlmProviderType =
    modelCategory === "chat"
      ? "CHAT"
      : modelCategory === "embedding"
        ? "EMBEDDING"
        : "RERANKING";

  const [providers, setProviders] = useState<LlmProviderItem[]>([]);
  const [isProvidersLoading, setIsProvidersLoading] = useState(true);
  const [selectedProviderId, setSelectedProviderId] = useState<string>("");

  const [catalogModels, setCatalogModels] = useState<LlmCatalogItem[]>([]);
  const [isCatalogLoading, setIsCatalogLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsProvidersLoading(true);

    llmService
      .getProviders(providerType)
      .then((list) => {
        if (cancelled) return;
        setProviders(list);
        if (list.length > 0) {
          setSelectedProviderId((prev) =>
            list.some((p) => p.id === prev) ? prev : list[0].id,
          );
        } else {
          setSelectedProviderId("");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProviders([]);
          setSelectedProviderId("");
        }
      })
      .finally(() => {
        if (!cancelled) setIsProvidersLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [providerType]);

  const activeProvider =
    providers.find((p) => p.id === selectedProviderId) ?? providers[0] ?? null;
  const activeProviderId = activeProvider?.id || selectedProviderId;

  useEffect(() => {
    if (isProvidersLoading) return;
    let cancelled = false;
    setIsCatalogLoading(true);

    llmService
      .getCatalog({
        type: providerType,
        ...(activeProviderId ? { providerId: activeProviderId } : {}),
      })
      .then((models) => {
        if (!cancelled) setCatalogModels(models);
      })
      .catch(() => {
        if (!cancelled) setCatalogModels([]);
      })
      .finally(() => {
        if (!cancelled) setIsCatalogLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [providerType, activeProviderId, isProvidersLoading]);

  const isLoading = isProvidersLoading || isCatalogLoading;

  return (
    <section
      aria-labelledby="ai-models-heading"
      className="w-full flex flex-col gap-5 pt-6 border-t border-[#E5E7EB] overflow-x-hidden"
    >
      {/* SECTION HEADER */}
      <div className="space-y-1 min-w-0 text-center">
        <h2
          id="ai-models-heading"
          className="text-[20px] sm:text-[22px] font-semibold text-[#111827] tracking-[-0.01em] leading-tight"
        >
          Choose the right model for every reply
        </h2>
        <p className="text-[14px] font-normal text-[#6B7280] leading-[21.7px]">
          Each reply uses credits based on the model that writes it.
        </p>
      </div>

      {/* PROVIDER TABS (FROM GET /api/v3/llm-providers?type=CHAT|EMBEDDING|RERANKING) */}
      <div className="w-full overflow-x-auto pb-1 flex justify-start min-[720px]:justify-center">
        {isProvidersLoading ? (
          <div className="inline-flex h-auto p-1 rounded-[12px] bg-[#F3F4F6] border border-[#E5E7EB] gap-1.5 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-[30px] w-24 rounded-[8px] bg-[#E5E7EB]" />
            ))}
          </div>
        ) : (
          <div
            role="tablist"
            aria-label="Filter by AI provider"
            className="inline-flex h-auto p-1 rounded-[12px] bg-[#F3F4F6] border border-[#E5E7EB] min-w-max gap-1"
          >
            {providers.map((provider) => {
              const logoSrc = resolveCdnLogoUrl(provider.logoUrl);
              const isActive = (activeProvider?.id ?? selectedProviderId) === provider.id;

              return (
                <button
                  key={provider.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedProviderId(provider.id)}
                  className={`inline-flex items-center rounded-[8px] px-3 py-1.5 text-[13px] font-medium gap-2 transition-all cursor-pointer select-none whitespace-nowrap ${
                    isActive
                      ? "bg-white text-[#111827] shadow-xs font-semibold"
                      : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  {logoSrc && (
                    <img
                      src={logoSrc}
                      alt={provider.name}
                      className="w-4 h-4 object-contain rounded-[3px] shrink-0"
                    />
                  )}
                  <span>{provider.name}</span>
                  <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                    {provider.modelCount ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* FILTER ROW: CHAT MODEL / AI TRAINING / RERANKING (RIGHT) */}
      <div className="w-full flex flex-col min-[720px]:grid min-[720px]:grid-cols-[1fr_auto_1fr] items-center gap-3">
        <div className="hidden min-[720px]:block" aria-hidden="true" />
        <div className="hidden min-[720px]:block" aria-hidden="true" />

        <div className="flex justify-center min-[720px]:justify-end w-full min-[720px]:w-auto">
          <div
            role="group"
            aria-label="Filter by model type"
            className="inline-flex items-center p-1 rounded-[10px] bg-[#F3F4F6] border border-[#E5E7EB] gap-1"
          >
            <button
              type="button"
              aria-pressed={modelCategory === "chat"}
              onClick={() => setModelCategory("chat")}
              className={`px-3 py-1.5 rounded-[7px] text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap ${
                modelCategory === "chat"
                  ? "bg-white text-[#111827] shadow-xs font-semibold"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Chat Model
            </button>
            <button
              type="button"
              aria-pressed={modelCategory === "embedding"}
              onClick={() => setModelCategory("embedding")}
              className={`px-3 py-1.5 rounded-[7px] text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap ${
                modelCategory === "embedding"
                  ? "bg-white text-[#111827] shadow-xs font-semibold"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              AI Training
            </button>
            <button
              type="button"
              aria-pressed={modelCategory === "reranking"}
              onClick={() => setModelCategory("reranking")}
              className={`px-3 py-1.5 rounded-[7px] text-xs font-medium transition-all cursor-pointer select-none whitespace-nowrap ${
                modelCategory === "reranking"
                  ? "bg-white text-[#111827] shadow-xs font-semibold"
                  : "text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              Reranking
            </button>
          </div>
        </div>
      </div>

      {/* MODEL ROWS / LOADING / EMPTY STATE */}
      {isLoading ? (
        <div className="p-0 overflow-hidden rounded-[12px] bg-white border-[0.8px] border-[#E8E9EC] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="px-4 sm:px-5 py-3.5 bg-white">
            <div className="h-4 w-28 rounded bg-[#E5E7EB] animate-pulse" />
          </div>
          <ModelRowSkeleton />
          <ModelRowSkeleton />
          <ModelRowSkeleton />
        </div>
      ) : catalogModels.length === 0 ? (
        <div className="p-8 sm:p-10 rounded-[12px] bg-white border-[0.8px] border-[#E8E9EC] shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center text-center gap-3">
          <p className="text-sm font-medium text-[#111827]">
            No models found for this filter.
          </p>
        </div>
      ) : (
        <div className="p-0 overflow-hidden rounded-[12px] bg-white border-[0.8px] border-[#E8E9EC] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {/* DESKTOP TABLE COLUMN HEADERS */}
          <div className="hidden min-[720px]:grid grid-cols-[minmax(200px,1.25fr)_minmax(220px,1.5fr)_minmax(110px,0.75fr)_minmax(120px,0.8fr)] gap-4 px-5 py-2.5 bg-[#F8F9FA]/60 text-[11.5px] font-semibold uppercase tracking-[0.81px] text-[#9CA3AF]">
            <div>Model</div>
            <div>Use case</div>
            <div>Credits</div>
            <div className="text-right">Availability</div>
          </div>

          {/* LIVE MODEL ROWS FROM GET /api/v3/llm/catalog */}
          <div>
            {catalogModels.map((model) => {
              const logoSrc = resolveCdnLogoUrl(model.logoUrl);
              const displayMinPlan = model.minPlan || "All plans";
              const isEnterprise = model.minPlan?.trim().toLowerCase() === "enterprise";

              return (
                <div
                  key={model.id}
                  className="px-4 sm:px-5 py-3.5 border-t border-[#F1F2F4] hover:bg-slate-50/50 transition-colors"
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] min-[720px]:grid-cols-[minmax(200px,1.25fr)_minmax(220px,1.5fr)_minmax(110px,0.75fr)_minmax(120px,0.8fr)] items-start min-[720px]:items-center gap-x-3 gap-y-2.5 min-[720px]:gap-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {logoSrc && (
                        <img
                          src={logoSrc}
                          alt={model.provider}
                          className="w-5 h-5 object-contain rounded-[4px] shrink-0"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="text-[14px] font-semibold text-[#111827] leading-snug truncate block">
                          {model.name}
                        </span>
                        <p className="text-[12px] text-[#6B7280] font-medium mt-0.5">
                          {model.minPlan
                            ? isEnterprise
                              ? model.minPlan
                              : `${model.minPlan} and above`
                            : model.provider}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end min-[720px]:items-start min-[720px]:order-3 shrink-0">
                      <span className="text-[13.5px] font-medium text-[#111827] tabular-nums leading-snug">
                        {model.credit === 0
                          ? "Free"
                          : `${model.credit} ${model.credit === 1 ? "credit" : "credits"}`}
                      </span>
                    </div>

                    <div className="col-span-2 min-[720px]:col-span-1 min-[720px]:order-2 text-[13px] text-[#6B7280] leading-relaxed">
                      {model.description || "—"}
                    </div>

                    <div className="hidden min-[720px]:flex min-[720px]:order-4 justify-end">
                      <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-0.5 text-[11px] font-medium text-[#111827]">
                        {model.minPlan
                          ? isEnterprise
                            ? displayMinPlan
                            : `${displayMinPlan} +`
                          : "Available"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
