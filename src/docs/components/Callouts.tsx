import React from "react";
import { Info, AlertTriangle, AlertOctagon, CheckCircle2 } from "lucide-react";

interface CalloutProps {
  title?: string;
  children: React.ReactNode;
}

export function InfoCallout({ title = "Note", children }: CalloutProps) {
  return (
    <div className="my-5 p-4 bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-700">
      <div className="flex items-center gap-2 font-semibold text-zinc-950 mb-1">
        <Info className="w-4 h-4 text-zinc-900 shrink-0" />
        <span>{title}</span>
      </div>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}

export function WarningCallout({ title = "Warning", children }: CalloutProps) {
  return (
    <div className="my-5 p-4 bg-zinc-50 border border-zinc-300 text-xs sm:text-sm text-zinc-800">
      <div className="flex items-center gap-2 font-semibold text-zinc-950 mb-1">
        <AlertTriangle className="w-4 h-4 text-zinc-900 shrink-0" />
        <span>{title}</span>
      </div>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}

export function DangerCallout({ title = "Caution", children }: CalloutProps) {
  return (
    <div className="my-5 p-4 bg-white border border-zinc-900 text-xs sm:text-sm text-zinc-800">
      <div className="flex items-center gap-2 font-semibold text-zinc-950 mb-1">
        <AlertOctagon className="w-4 h-4 text-zinc-950 shrink-0" />
        <span>{title}</span>
      </div>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}

export function SuccessCallout({ title = "Best Practice", children }: CalloutProps) {
  return (
    <div className="my-5 p-4 bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-700">
      <div className="flex items-center gap-2 font-semibold text-zinc-950 mb-1">
        <CheckCircle2 className="w-4 h-4 text-zinc-900 shrink-0" />
        <span>{title}</span>
      </div>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}
