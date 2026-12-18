"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { PlaygroundPreview } from "./PlaygroundPreview";

const AnalyticsDashboardPreview = dynamic(
  () =>
    import("./AnalyticsDashboardPreview").then(
      (m) => m.AnalyticsDashboardPreview
    ),
  { ssr: false }
);

export function InteractivePlayground({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const [activeView, setActiveView] = useState<"playground" | "analytics">("playground");
  const [hasLoadedAnalytics, setHasLoadedAnalytics] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHovered || !isInView || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setActiveView((prev) => {
        const next = prev === "playground" ? "analytics" : "playground";
        if (next === "analytics") setHasLoadedAnalytics(true);
        return next;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, isInView, prefersReducedMotion]);

  const showcaseBox = (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[620px] sm:h-[650px] lg:h-[670px] rounded-2xl"
    >
      {/* 1. Playground View Layer */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
          activeView === "playground"
            ? "opacity-100 scale-100 pointer-events-auto z-10"
            : "opacity-0 scale-[0.98] pointer-events-none z-0"
        }`}
      >
        <PlaygroundPreview />
      </div>

      {/* 2. Analytics View Layer (mounted lazily when first activated) */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${
          activeView === "analytics"
            ? "opacity-100 scale-100 pointer-events-auto z-10"
            : "opacity-0 scale-[0.98] pointer-events-none z-0"
        }`}
      >
        {hasLoadedAnalytics && <AnalyticsDashboardPreview />}
      </div>
    </div>
  );

  if (embedded) {
    return showcaseBox;
  }

  return (
    <section id="playground" className="py-8 md:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-zinc-200 text-zinc-800 text-xs font-semibold mb-2 shadow-2xs">
            Live Platform Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans leading-[1.15]">
            Experience Yedii in action
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600">
            Watch the real Yedii Agent Playground and live real-time Analytics cycle dynamically.
          </p>
        </div>

        {showcaseBox}
      </div>
    </section>
  );
}
