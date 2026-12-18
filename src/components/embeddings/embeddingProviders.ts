/**
 * Embedding providers & illustrative dimension presets for the
 * "Flexible AI Infrastructure" landing section.
 *
 * NOTE: Dimension presets are illustrative configurations. Actual supported
 * dimensions depend on the specific provider and model selected in Yedii.
 */

export interface EmbeddingProvider {
  id: string;
  name: string;
  /** Path to a logo in /public, or null to render a monogram. */
  logo: string | null;
  monogram?: string;
  /** Accent used for this provider's connection in the 3D scene. */
  accent: string;
}

export const EMBEDDING_PROVIDERS: EmbeddingProvider[] = [
  { id: "openai", name: "OpenAI", logo: "/images/providers/openai.svg", accent: "#141C2E" },
  { id: "gemini", name: "Google Gemini", logo: "/images/providers/gemini.svg", accent: "#4C8DF6" },
  { id: "cohere", name: "Cohere", logo: "/images/providers/cohere.svg", accent: "#39594D" },
  { id: "jina", name: "Jina AI", logo: null, monogram: "J", accent: "#E4572E" },
];

/** Total provider slots rendered (extra slots appear as "coming soon"). */
export const PROVIDER_SLOTS = 5;

export const DIMENSION_PRESETS = [768, 1024, 1536, 2048, 3072] as const;
export type DimensionPreset = (typeof DIMENSION_PRESETS)[number];
export const DEFAULT_DIMENSION: DimensionPreset = 1536;

/** float32 storage for 1M vectors at the given dimensionality. */
export function storagePerMillion(dim: number): string {
  const bytes = dim * 4 * 1_000_000;
  return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
}
