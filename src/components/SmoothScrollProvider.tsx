"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let lenisInstance: Lenis | null = null;

    const initLenis = async () => {
      const { default: LenisCtor } = await import("lenis");
      if (cancelled) return;

      const lenis = new LenisCtor({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.6,
        autoRaf: true,
        anchors: true,
        prevent: (node) => {
          return (
            node.id === "yedii-chat-widget" ||
            Boolean(node.closest?.("#yedii-chat-widget")) ||
            node.hasAttribute("data-lenis-prevent") ||
            Boolean(node.closest?.("[data-lenis-prevent]")) ||
            node.tagName === "TEXTAREA" ||
            node.tagName === "SELECT" ||
            Boolean(node.closest?.('[role="dialog"], dialog, pre, .overflow-y-auto, .overflow-x-auto'))
          );
        },
      });

      lenisInstance = lenis;
      lenisRef.current = lenis;
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      resizeObserver = new ResizeObserver(() => {
        lenis.resize();
      });
      resizeObserver.observe(document.body);
    };

    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(() => {
        void initLenis();
      }, { timeout: 1200 });
    } else {
      timerId = setTimeout(() => {
        void initLenis();
      }, 600);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) {
        clearTimeout(timerId);
      }
      resizeObserver?.disconnect();
      lenisInstance?.destroy();
      lenisRef.current = null;
      if (typeof window !== "undefined") {
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      }
    };
  }, []);

  // On route change, smoothly reset scroll to top (unless there's an anchor hash) and recalculate height
  useEffect(() => {
    if (!lenisRef.current) return;

    if (typeof window !== "undefined" && !window.location.hash) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }

    const timer = setTimeout(() => {
      lenisRef.current?.resize();
    }, 80);

    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
