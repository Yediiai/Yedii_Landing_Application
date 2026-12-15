"use client";

import React, { useState, useEffect } from "react";
import { AlertTriangle, Check, ChevronDown, Circle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { RunTraceStep } from "./playground-shims";

export interface PlaygroundThinkingStepsProps {
  steps?: RunTraceStep[];
  summary?: string | null;
  isRunDone?: boolean;
  onStop?: () => void;
  isStreaming?: boolean;
  statusText?: string;
  startTime?: number;
  latency?: string;
  sourcesCount?: number;
  defaultExpanded?: boolean;
  className?: string;
  accentColor?: string;
  textColor?: string;
}

export function upsertRunTraceStep(
  existingSteps: RunTraceStep[] = [],
  incoming: RunTraceStep,
): RunTraceStep[] {
  if (!incoming || !incoming.id) return existingSteps;
  const idx = existingSteps.findIndex((s) => s.id === incoming.id);
  if (idx === -1) {
    return [...existingSteps, incoming];
  }
  const next = [...existingSteps];
  next[idx] = { ...next[idx], ...incoming };
  return next;
}

function formatDurationMs(ms: number): string {
  const safeMs = Math.max(0, ms);
  if (safeMs < 1000) {
    return `${Math.round(safeMs)}ms`;
  }
  const seconds = (safeMs / 1000).toFixed(1).replace(/\.0$/, "");
  return `${seconds}s`;
}

export function PlaygroundThinkingSteps({
  steps = [],
  summary,
  isRunDone = false,
  className,
  accentColor,
  textColor,
}: PlaygroundThinkingStepsProps) {
  const visibleSteps = steps.filter(
    (step) => typeof step.label === "string" && step.label.trim().length > 0,
  );

  const hasSummary = typeof summary === "string" && summary.trim().length > 0;
  const canCollapse = Boolean(isRunDone && hasSummary);

  const [isExpanded, setIsExpanded] = useState<boolean>(() => !canCollapse);
  const [now, setNow] = useState<number>(() => Date.now());

  useEffect(() => {
    if (canCollapse) {
      setIsExpanded(false);
    } else if (isRunDone && !hasSummary) {
      setIsExpanded(true);
    }
  }, [canCollapse, isRunDone, hasSummary]);

  const hasRunningWithStart = visibleSteps.some(
    (s) => s.status === "running" && s.started_at != null && s.duration_ms == null,
  );

  useEffect(() => {
    if (!hasRunningWithStart) return;
    setNow(Date.now());
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [hasRunningWithStart]);

  if (visibleSteps.length === 0) {
    return null;
  }

  const renderStatusIcon = (status?: string) => {
    switch (status) {
      case "pending":
        return (
          <Circle
            className="w-3.5 h-3.5 shrink-0 text-zinc-400 dark:text-zinc-500"
            aria-hidden="true"
          />
        );
      case "running":
        return (
          <Loader2
            style={{ color: accentColor || undefined }}
            className="w-3.5 h-3.5 shrink-0 text-zinc-700 dark:text-zinc-200 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        );
      case "done":
        return (
          <span
            style={{ backgroundColor: accentColor || undefined }}
            className="w-4 h-4 rounded-full bg-emerald-500 dark:bg-emerald-500 flex items-center justify-center text-white shrink-0"
            aria-hidden="true"
          >
            <Check className="w-2.5 h-2.5 stroke-[2.75]" />
          </span>
        );
      case "failed":
        return (
          <AlertTriangle
            className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
        );
      default:
        return <span className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className={cn("mb-3", className)}>
      {canCollapse && (
        <div className="flex items-center gap-2 mb-1.5">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100 transition-colors py-0.5 cursor-pointer group"
          >
            <span>{summary}</span>
            <ChevronDown
              className={cn(
                "w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 transition-transform duration-200 motion-reduce:transition-none",
                isExpanded && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
        </div>
      )}

      {(!canCollapse || isExpanded) && (
        <div className="py-0.5">
          {visibleSteps.map((step, index) => {
            const isLast = index === visibleSteps.length - 1;
            const isFailed = step.status === "failed";
            const isRunning = step.status === "running";
            const hasDuration = step.duration_ms != null;
            const hasStartedAt = isRunning && step.started_at != null && !hasDuration;
            const durationText = hasDuration
              ? formatDurationMs(step.duration_ms as number)
              : hasStartedAt
                ? formatDurationMs(now - (step.started_at as number))
                : null;

            const validSources = Array.isArray(step.sources)
              ? step.sources.filter(
                  (src) => src && typeof src.name === "string" && src.name.trim().length > 0,
                )
              : [];

            return (
              <div key={step.id} className="relative flex gap-2.5 pb-2.5 last:pb-0">
                {/* Timeline column */}
                <div className="flex flex-col items-center shrink-0 pt-0.5">
                  {renderStatusIcon(step.status)}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="w-[1px] flex-1 min-h-[14px] bg-zinc-200 dark:bg-zinc-700/80 mt-1"
                    />
                  )}
                </div>

                {/* Step body */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 min-w-0 text-[13px]">
                    <span
                      style={{ color: isFailed ? undefined : textColor || undefined }}
                      className={cn(
                        "font-semibold shrink-0",
                        isFailed
                          ? "text-amber-700 dark:text-amber-400"
                          : "text-zinc-800 dark:text-zinc-100",
                        isRunning && "animate-pulse motion-reduce:animate-none",
                      )}
                    >
                      {step.label}
                    </span>

                    {step.detail ? (
                      <span
                        title={step.detail}
                        className="truncate min-w-0 text-zinc-500 dark:text-zinc-400"
                      >
                        {step.detail}
                      </span>
                    ) : null}

                    {(step.meta || durationText) && (
                      <div className="ml-auto flex items-center gap-2 shrink-0">
                        {step.meta ? (
                          <span
                            title={step.meta}
                            className="truncate max-w-[140px] text-[12px] text-zinc-400 dark:text-zinc-400"
                          >
                            {step.meta}
                          </span>
                        ) : null}
                        {durationText ? (
                          <span className="text-[12px] tabular-nums text-zinc-400 dark:text-zinc-500">
                            {durationText}
                          </span>
                        ) : null}
                      </div>
                    )}
                  </div>

                  {validSources.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {validSources.map((src, idx) => {
                        const initial = src.name.trim().charAt(0).toUpperCase();
                        return (
                          <span
                            key={`${step.id}-src-${idx}`}
                            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[12px] bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800/90 dark:text-zinc-200 dark:border-zinc-700/80"
                          >
                            <span
                              aria-hidden="true"
                              className="w-4 h-4 rounded-[4px] bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-[10px] font-semibold flex items-center justify-center shrink-0"
                            >
                              {initial}
                            </span>
                            <span className="truncate max-w-[320px]" title={src.name}>
                              {src.name}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  {isFailed && step.error ? (
                    <div className="px-2.5 py-1.5 rounded-md text-[12.5px] bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60">
                      {step.error}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
