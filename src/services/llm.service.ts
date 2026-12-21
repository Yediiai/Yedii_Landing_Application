export type LlmProviderType = "CHAT" | "EMBEDDING" | "RERANKING";

export interface LlmProviderItem {
  id: string;
  name: string;
  logoUrl?: string | null;
  modelCount?: number;
}

export interface LlmCatalogItem {
  id: string;
  name: string;
  provider: string;
  logoUrl?: string | null;
  credit: number;
  description?: string | null;
  minPlan?: string | null;
}

export const llmService = {
  /**
   * Fetches LLM providers from GET /api/v3/llm-providers.
   */
  async getProviders(type?: LlmProviderType): Promise<LlmProviderItem[]> {
    const qs = type ? `?type=${encodeURIComponent(type)}` : "";
    const response = await fetch(`/api/v3/llm-providers${qs}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const json = (await response.json().catch(() => ({}))) as {
      data?: LlmProviderItem[];
      error?: string;
    };

    if (!response.ok || !Array.isArray(json.data)) {
      throw new Error(json.error || "Failed to fetch LLM providers.");
    }

    return json.data;
  },

  /**
   * Fetches LLM catalog models from GET /api/v3/llm/catalog.
   */
  async getCatalog(params?: {
    type?: LlmProviderType;
    providerId?: string;
    provider?: string;
  }): Promise<LlmCatalogItem[]> {
    const query = new URLSearchParams();
    if (params?.type) query.set("type", params.type);
    if (params?.providerId) query.set("providerId", params.providerId);
    if (params?.provider) query.set("provider", params.provider);

    const qs = query.toString() ? `?${query.toString()}` : "";
    const response = await fetch(`/api/v3/llm/catalog${qs}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const json = (await response.json().catch(() => ({}))) as {
      data?: LlmCatalogItem[];
      error?: string;
    };

    if (!response.ok || !Array.isArray(json.data)) {
      throw new Error(json.error || "Failed to fetch LLM catalog.");
    }

    return json.data;
  },
};
