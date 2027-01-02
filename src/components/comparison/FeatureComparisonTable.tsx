import React from "react";
import { CheckCircle2 } from "lucide-react";
import { CompetitorComparison } from "@/data/comparisons/types";

export function FeatureComparisonTable({ comparison }: { comparison: CompetitorComparison }) {
  return (
    <section id="features-table" className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto scroll-mt-20">
      <div className="mb-8 max-w-2xl">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
          Side-By-Side Capabilities
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#141C2E] mt-1">
          Detailed Feature Comparison
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
          Comprehensive feature availability verified against official {comparison.name} documentation as of 2026.
        </p>
      </div>

      {/* Mobile Stacked View */}
      <div className="md:hidden space-y-4">
        {comparison.featureTable.map((row, idx) => (
          <div
            key={idx}
            className="bg-white border border-zinc-200 divide-y divide-zinc-200"
          >
            <div className="px-4 py-3 bg-zinc-50/70 font-semibold text-[#141C2E] text-[13px]">
              {row.name}
            </div>

            <div className="px-4 py-3.5 space-y-1">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                Yedii Platform
              </div>
              <div className="flex items-start gap-2">
                {row.yedii.supported && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-[13px] font-semibold text-[#141C2E]">{row.yedii.label}</div>
                  {row.yedii.detail && (
                    <div className="text-xs text-zinc-500 mt-1 leading-relaxed">
                      {row.yedii.detail}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="px-4 py-3.5 space-y-1">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-zinc-500">
                {comparison.name}
              </div>
              <div className="flex items-start gap-2">
                {row.competitor.supported === true && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div
                    className={`text-[13px] font-semibold ${
                      row.competitor.supported === false ? "text-zinc-500" : "text-[#141C2E]"
                    }`}
                  >
                    {row.competitor.label}
                  </div>
                  {row.competitor.detail && (
                    <div className="text-xs text-zinc-500 mt-1 leading-relaxed">
                      {row.competitor.detail}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop 3-Column Bordered Table */}
      <div className="hidden md:block bg-white border border-zinc-200 overflow-hidden">
        <table className="w-full text-left border-collapse table-fixed">
          <thead>
            <tr className="border-b border-zinc-200 bg-zinc-50/70 text-[11px] text-zinc-500 uppercase tracking-wider divide-x divide-zinc-200">
              <th className="py-3.5 px-5 font-semibold w-1/3">Capability</th>
              <th className="py-3.5 px-5 font-semibold text-[#141C2E] w-1/3">Yedii Platform</th>
              <th className="py-3.5 px-5 font-semibold text-zinc-700 w-1/3">{comparison.name}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 text-xs">
            {comparison.featureTable.map((row, idx) => (
              <tr key={idx} className="divide-x divide-zinc-200 hover:bg-zinc-50/40 transition-colors">
                {/* Feature Name */}
                <td className="py-5 px-5 align-top">
                  <div className="font-semibold text-[#141C2E] text-[13px]">{row.name}</div>
                </td>

                {/* Yedii Column */}
                <td className="py-5 px-5 align-top">
                  <div className="flex items-start gap-2">
                    {row.yedii.supported && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-semibold text-[#141C2E] text-[13px]">{row.yedii.label}</div>
                      {row.yedii.detail && (
                        <div className="text-xs text-zinc-500 mt-1 leading-relaxed">
                          {row.yedii.detail}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* Competitor Column */}
                <td className="py-5 px-5 align-top">
                  <div className="flex items-start gap-2">
                    {row.competitor.supported === true && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div
                        className={`font-semibold text-[13px] ${
                          row.competitor.supported === false ? "text-zinc-500" : "text-[#141C2E]"
                        }`}
                      >
                        {row.competitor.label}
                      </div>
                      {row.competitor.detail && (
                        <div className="text-xs text-zinc-500 mt-1 leading-relaxed">
                          {row.competitor.detail}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
