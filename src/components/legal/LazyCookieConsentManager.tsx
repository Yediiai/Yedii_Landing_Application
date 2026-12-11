"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const DynamicCookieConsentManager = dynamic(
  () =>
    import("./CookieConsentManager").then((m) => m.CookieConsentManager),
  { ssr: false }
);

export function LazyCookieConsentManager() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 1500,
      });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(() => setReady(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!ready) return null;
  return <DynamicCookieConsentManager />;
}
