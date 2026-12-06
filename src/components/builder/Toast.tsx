"use client";

import React, { useEffect } from "react";
import { Undo2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  onUndo?: () => void;
  onClose: () => void;
  duration?: number;
}

export function Toast({
  message,
  onUndo,
  onClose,
  duration = 5000,
}: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#111827] text-white px-4 py-2.5 rounded-xl shadow-2xl border border-white/10 animate-in fade-in slide-in-from-top-3 duration-200"
    >
      <span className="text-xs font-medium">{message}</span>

      {onUndo && (
        <button
          type="button"
          onClick={() => {
            onUndo();
            onClose();
          }}
          className="flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 ml-2 py-0.5 px-2 rounded-md bg-white/10 hover:bg-white/15 transition-colors cursor-pointer"
        >
          <Undo2 className="h-3.5 w-3.5" />
          Undo
        </button>
      )}

      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer ml-1"
        aria-label="Dismiss toast"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
