"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { preprocessMarkdown } from "./playground-shims";

interface PlaygroundStreamingMarkdownProps {
  content: string;
  isStreaming?: boolean;
  className?: string;
  textSize?: "small" | "base";
}

export function PlaygroundStreamingMarkdown({
  content,
  isStreaming,
  className,
  textSize = "base",
}: PlaygroundStreamingMarkdownProps) {
  const cleaned = preprocessMarkdown(content);

  return (
    <div
      className={cn(
        "whitespace-pre-wrap leading-relaxed break-words",
        textSize === "small" ? "text-[13px]" : "text-[14px]",
        className
      )}
    >
      {cleaned}
      {isStreaming && (
        <span className="inline-block w-1.5 h-3.5 bg-current ml-1 animate-pulse align-middle" />
      )}
    </div>
  );
}
