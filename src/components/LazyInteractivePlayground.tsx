"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function ShowcaseSkeleton() {
  return (
    <div
      className="relative w-full h-[620px] sm:h-[650px] lg:h-[670px] rounded-2xl border border-zinc-200/80 bg-white/80 shadow-xs overflow-hidden flex flex-col"
      aria-busy="true"
      aria-label="Loading interactive playground"
    >
      <div className="h-12 border-b border-zinc-200/70 px-4 flex items-center justify-between bg-zinc-50/70">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-200" />
        </div>
        <div className="h-4 w-40 bg-zinc-200/80 animate-pulse" />
        <div className="h-6 w-20 bg-zinc-200/70 animate-pulse" />
      </div>
      <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-3">
          <div className="h-5 w-32 bg-zinc-200/80 animate-pulse" />
          <div className="h-24 w-full bg-zinc-100 animate-pulse" />
          <div className="h-24 w-full bg-zinc-100 animate-pulse" />
        </div>
        <div className="md:col-span-8 flex flex-col justify-between bg-zinc-50/60 border border-zinc-200/60 p-5">
          <div className="space-y-3">
            <div className="h-8 w-2/3 bg-zinc-200/70 animate-pulse" />
            <div className="h-16 w-4/5 bg-zinc-100 animate-pulse ml-auto" />
            <div className="h-20 w-3/4 bg-zinc-200/60 animate-pulse" />
          </div>
          <div className="h-11 w-full bg-zinc-200/70 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

const DynamicInteractivePlayground = dynamic(
  () =>
    import("./InteractivePlayground").then((m) => m.InteractivePlayground),
  {
    ssr: false,
    loading: () => <ShowcaseSkeleton />,
  }
);

export function LazyInteractivePlayground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="playground" className="py-8 md:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white border border-zinc-200 text-zinc-800 text-xs font-semibold mb-2 shadow-2xs">
            Live Platform Showcase
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950">
            Experience Yedii in action
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600">
            Watch the real Yedii Agent Playground and live real-time Analytics cycle dynamically.
          </p>
        </div>

        <div ref={containerRef}>
          {shouldLoad ? (
            <DynamicInteractivePlayground embedded />
          ) : (
            <ShowcaseSkeleton />
          )}
        </div>
      </div>
    </section>
  );
}
