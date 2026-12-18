"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Layers, SlidersHorizontal, Database, Plus } from "lucide-react";
import {
  EMBEDDING_PROVIDERS,
  PROVIDER_SLOTS,
  DIMENSION_PRESETS,
  DEFAULT_DIMENSION,
  storagePerMillion,
  type DimensionPreset,
  type EmbeddingProvider,
} from "./embeddingProviders";
import type { ProjectedAnchor } from "./VectorSpaceScene";

const VectorSpaceScene = dynamic(() => import("./VectorSpaceScene"), {
  ssr: false,
  loading: () => null,
});

const FEATURES = [
  {
    icon: Layers,
    title: "Multi-Provider Embeddings",
    desc: "Choose from leading embedding providers, including OpenAI, Gemini, Cohere, and Jina AI.",
  },
  {
    icon: SlidersHorizontal,
    title: "Custom Vector Dimensions",
    desc: "Configure supported embedding dimensions to balance retrieval quality, storage requirements, and performance.",
  },
  {
    icon: Database,
    title: "Unified Knowledge Infrastructure",
    desc: "Transform business documents and data into searchable vector representations for intelligent AI agent responses.",
  },
];

/* ---------------- Hooks ---------------- */

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

/** Mounts once the element nears the viewport, checking WebGL support at that moment. */
function useVisualizationGate<T extends Element>(rootMargin = "300px 0px") {
  const ref = useRef<T>(null);
  const [state, setState] = useState<{ inView: boolean; webgl: boolean | null }>({
    inView: false,
    webgl: null,
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState({ inView: true, webgl: supportsWebGL() });
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, state] as const;
}

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/* ---------------- Small pieces ---------------- */

function ProviderMark({ provider, size = 18 }: { provider: EmbeddingProvider; size?: number }) {
  if (provider.logo) {
    return (
      <Image
        src={provider.logo}
        alt=""
        width={size}
        height={size}
        className="shrink-0 object-contain"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className="shrink-0 inline-flex items-center justify-center rounded-[5px] text-white font-bold"
      style={{ width: size, height: size, fontSize: size * 0.58, background: provider.accent }}
    >
      {provider.monogram}
    </span>
  );
}

function StaticVectorFallback() {
  // Lightweight SVG stand-in (also used when WebGL is unavailable).
  const rings = [70, 110, 150];
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
      {rings.map((r) => (
        <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#141C2E" strokeOpacity="0.08" />
      ))}
      {Array.from({ length: 90 }).map((_, i) => {
        const ring = rings[i % rings.length];
        const a = i * 2.39996;
        return (
          <circle
            key={i}
            cx={200 + Math.cos(a) * ring}
            cy={200 + Math.sin(a) * ring * 0.92}
            r={1.6}
            fill="#141C2E"
            fillOpacity={0.35 + (ring / 150) * 0.45}
          />
        );
      })}
      <circle cx="200" cy="200" r="12" fill="#141C2E" />
    </svg>
  );
}

/* ---------------- Section ---------------- */

export function EmbeddingInfrastructureSection() {
  const [dimension, setDimension] = useState<DimensionPreset>(DEFAULT_DIMENSION);
  const [anchors, setAnchors] = useState<ProjectedAnchor[]>([]);
  const reducedMotion = usePrefersReducedMotion();
  const [vizRef, { inView: vizInView, webgl }] = useVisualizationGate<HTMLDivElement>();

  const handleAnchors = useCallback((a: ProjectedAnchor[]) => setAnchors(a), []);
  const showScene = vizInView && webgl === true;
  const accents = EMBEDDING_PROVIDERS.map((p) => p.accent);
  const emptySlots = Math.max(0, PROVIDER_SLOTS - EMBEDDING_PROVIDERS.length);

  return (
    <section
      id="embeddings"
      aria-labelledby="embedding-infra-heading"
      className="py-12 md:py-16 bg-transparent border-t border-zinc-200/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* ---------------- Left: copy ---------------- */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-zinc-200 text-zinc-700 text-[11px] font-semibold tracking-[0.08em] uppercase shadow-2xs">
                Flexible AI Infrastructure
              </div>
              <h2
                id="embedding-infra-heading"
                className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#141C2E] font-sans leading-[1.1]"
              >
                Your Knowledge.
                <br />
                Your Models.
                <br />
                <span className="text-zinc-400">Your Dimensions.</span>
              </h2>
              <p className="text-base sm:text-[17px] text-zinc-600 leading-relaxed max-w-lg">
                Train your AI agents on your own business data with the embedding provider and vector
                dimensionality that fit your needs. Yedii turns documents into precise vector
                representations for fast, accurate semantic retrieval.
              </p>
            </div>

            {/* Providers */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8A9099] mb-2.5">
                Supported embedding providers
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2">
                {EMBEDDING_PROVIDERS.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center gap-2.5 h-11 px-3 rounded-[10px] border border-[#E4E5E8] bg-white shadow-2xs"
                  >
                    <ProviderMark provider={p} />
                    <span className="text-[13px] font-semibold text-[#141C2E] truncate">{p.name}</span>
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: p.accent }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
                {Array.from({ length: emptySlots }).map((_, i) => (
                  <li
                    key={`slot-${i}`}
                    className="flex items-center gap-2.5 h-11 px-3 rounded-[10px] border border-dashed border-[#D5D8DE] bg-white/40 text-zinc-400"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span className="text-[13px] font-medium">More coming soon</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <ul className="space-y-4 pt-1">
              {FEATURES.map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="flex gap-3.5">
                    <div className="w-9 h-9 shrink-0 rounded-[10px] bg-[#141C2E] flex items-center justify-center shadow-xs">
                      <Icon className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#141C2E] tracking-tight">{f.title}</h3>
                      <p className="mt-0.5 text-sm text-zinc-600 leading-relaxed">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ---------------- Right: visualization ---------------- */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[20px] border border-[#E4E5E8] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_12px_40px_-12px_rgba(16,24,40,0.12)] overflow-hidden">
              {/* Header bar */}
              <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#EEEFF1]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141C2E]">
                  <span className="relative flex w-2 h-2">
                    {!reducedMotion && (
                      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                    )}
                    <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                  </span>
                  Vector space
                </div>
                <div className="text-[11px] font-mono text-zinc-500">
                  float32 · {storagePerMillion(dimension)} / 1M vectors
                </div>
              </div>

              {/* Canvas area — fixed aspect ratio prevents layout shift */}
              <div
                ref={vizRef}
                className="relative w-full aspect-square sm:aspect-[5/4] bg-[radial-gradient(ellipse_at_center,#FAFAFB_0%,#FFFFFF_70%)]"
              >
                {/* Fine grid backdrop */}
                <div
                  className="absolute inset-0 opacity-[0.5] pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(#F1F2F4 1px, transparent 1px), linear-gradient(90deg, #F1F2F4 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                    maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
                    WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
                  }}
                  aria-hidden="true"
                />

                {showScene ? (
                  <VectorSpaceScene
                    dimension={dimension}
                    providerAccents={accents}
                    slots={PROVIDER_SLOTS}
                    reducedMotion={reducedMotion}
                    onAnchorsProjected={handleAnchors}
                  />
                ) : (
                  <StaticVectorFallback />
                )}

                {/* Provider labels anchored to projected 3D nodes */}
                {showScene &&
                  anchors.map((a, i) => {
                    const p = EMBEDDING_PROVIDERS[i];
                    const left = a.x < 0.5;
                    return (
                      <div
                        key={i}
                        className="absolute pointer-events-none transition-opacity duration-500"
                        style={{
                          left: `${a.x * 100}%`,
                          top: `${a.y * 100}%`,
                          transform: `translate(${left ? "calc(-100% - 14px)" : "14px"}, -50%)`,
                        }}
                      >
                        {p ? (
                          <span className="inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full bg-white/95 border border-[#E4E5E8] shadow-2xs text-[11px] font-semibold text-[#141C2E] whitespace-nowrap">
                            <ProviderMark provider={p} size={14} />
                            {p.name}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-dashed border-[#D5D8DE] bg-white/70 text-[11px] font-medium text-zinc-400 whitespace-nowrap">
                            Available slot
                          </span>
                        )}
                      </div>
                    );
                  })}

                {/* Selected dimension readout */}
                <div className="absolute left-5 bottom-5 pointer-events-none">
                  <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#8A9099]">
                    Selected configuration
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1.5" aria-live="polite">
                    <span
                      key={dimension}
                      className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-[#141C2E] tabular-nums motion-safe:animate-[fadeUp_400ms_ease-out]"
                    >
                      {dimension.toLocaleString()}
                    </span>
                    <span className="text-sm font-medium text-zinc-500">dimensions</span>
                  </div>
                </div>
              </div>

              {/* Dimension selector */}
              <div className="px-5 py-4 border-t border-[#EEEFF1] bg-[#FCFCFD]">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                  <span id="dim-label" className="text-[11px] font-semibold uppercase tracking-wider text-[#8A9099]">
                    Output dimensions
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="dim-label"
                    className="grid grid-cols-5 gap-1 p-1 rounded-[10px] border border-[#E4E5E8] bg-white shadow-2xs"
                  >
                    {DIMENSION_PRESETS.map((d) => {
                      const active = d === dimension;
                      return (
                        <button
                          key={d}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setDimension(d)}
                          className={`px-2.5 sm:px-3.5 py-1.5 rounded-[7px] text-xs sm:text-[13px] font-semibold font-mono tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141C2E] ${
                            active
                              ? "bg-[#141C2E] text-white shadow-xs"
                              : "text-zinc-500 hover:text-[#141C2E] hover:bg-zinc-50"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-2.5 text-[11.5px] text-zinc-500 leading-snug">
                  Illustrative configurations. Available dimensions depend on the selected provider and model.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
