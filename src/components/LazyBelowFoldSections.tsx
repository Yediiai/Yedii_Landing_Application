"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

function SectionPlaceholder({
  minHeightClass,
  id,
}: {
  minHeightClass: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`w-full ${minHeightClass}`}
      aria-hidden="true"
    />
  );
}

function LazyViewportMount({
  id,
  minHeightClass,
  children,
}: {
  id?: string;
  minHeightClass: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={visible ? undefined : minHeightClass}>
      {visible ? children : <SectionPlaceholder id={id} minHeightClass={minHeightClass} />}
    </div>
  );
}

const DynamicEmbeddingModels = dynamic(
  () => import("./EmbeddingModels").then((m) => m.EmbeddingModels),
  {
    ssr: false,
    loading: () => (
      <SectionPlaceholder id="embeddings" minHeightClass="min-h-[680px]" />
    ),
  }
);

const DynamicEmbeddingInfrastructure = dynamic(
  () =>
    import("./embeddings/EmbeddingInfrastructureSection").then(
      (m) => m.EmbeddingInfrastructureSection
    ),
  {
    ssr: false,
    loading: () => (
      <SectionPlaceholder id="embeddings" minHeightClass="min-h-[880px]" />
    ),
  }
);

const DynamicPricingSection = dynamic(
  () => import("./PricingSection").then((m) => m.PricingSection),
  {
    ssr: false,
    loading: () => (
      <SectionPlaceholder id="pricing" minHeightClass="min-h-[640px]" />
    ),
  }
);

const DynamicFaqSection = dynamic(
  () => import("./FaqSection").then((m) => m.FaqSection),
  {
    ssr: false,
    loading: () => (
      <SectionPlaceholder id="faq" minHeightClass="min-h-[720px]" />
    ),
  }
);

export function LazyEmbeddingModels() {
  return (
    <LazyViewportMount id="embeddings" minHeightClass="min-h-[680px]">
      <DynamicEmbeddingModels />
    </LazyViewportMount>
  );
}

export function LazyEmbeddingInfrastructure() {
  return (
    <LazyViewportMount id="embeddings" minHeightClass="min-h-[880px]">
      <DynamicEmbeddingInfrastructure />
    </LazyViewportMount>
  );
}

export function LazyPricingSection() {
  return (
    <LazyViewportMount id="pricing" minHeightClass="min-h-[640px]">
      <DynamicPricingSection />
    </LazyViewportMount>
  );
}

export function LazyFaqSection() {
  return (
    <LazyViewportMount id="faq" minHeightClass="min-h-[720px]">
      <DynamicFaqSection />
    </LazyViewportMount>
  );
}
