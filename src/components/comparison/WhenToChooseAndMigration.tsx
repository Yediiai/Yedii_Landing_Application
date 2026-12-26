import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CompetitorComparison } from "@/data/comparisons/types";

export function WhenToChooseAndMigration({
  comparison,
}: {
  comparison: CompetitorComparison;
}) {
  const chooseYedii =
    comparison.whenToChoose?.chooseYedii ??
    comparison.prosAndConsiderations.yediiPros;
  const chooseCompetitor =
    comparison.whenToChoose?.chooseCompetitor ??
    comparison.prosAndConsiderations.competitorPros;

  const migrationSteps = comparison.migrationSteps ?? [
    {
      step: "01",
      title: `Connect ${comparison.name} Knowledge`,
      desc: "Import your help center URLs, sitemaps, or exported PDFs and docs directly into a dedicated Yedii knowledge base.",
    },
    {
      step: "02",
      title: "Configure Agent & Guardrails",
      desc: "Set your brand tone, system instructions, escalation triggers, and preferred LLM provider in minutes.",
    },
    {
      step: "03",
      title: "Test in AI Playground",
      desc: "Benchmark real customer questions side by side and verify source citations before touching production.",
    },
    {
      step: "04",
      title: "Swap Embed & Go Live",
      desc: "Replace your existing chat snippet with Yedii's lightweight widget script or connect your support channels.",
    },
  ];

  return (
    <>
      {/* When to Choose Yedii vs Competitor */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-zinc-200/80">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
            Decision Guide
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-zinc-950 mt-1">
            When to Choose Yedii vs {comparison.name}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2">
            Pick the platform that aligns with your support workflow, team size, and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border-2 border-[#141C2E] rounded-2xl p-6 shadow-xs">
            <h3 className="font-bold text-base text-[#141C2E] mb-4">
              Choose Yedii when...
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-zinc-700">
              {chooseYedii.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#141C2E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-2xs">
            <h3 className="font-bold text-base text-zinc-900 mb-4">
              Choose {comparison.name} when...
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-zinc-700">
              {chooseCompetitor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Migration Steps */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-zinc-200/80">
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
            Zero-Downtime Switch
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-sans text-zinc-950 mt-1">
            How to Migrate from {comparison.name} to Yedii
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 mt-2">
            Move your knowledge base and launch an AI support agent in under 15 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {migrationSteps.map((st) => (
            <div
              key={st.step}
              className="bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-mono text-xs font-bold text-[#141C2E] bg-zinc-100 px-2.5 py-0.5 rounded mb-3">
                  {st.step}
                </span>
                <h3 className="text-sm font-bold text-zinc-950 mb-1.5">{st.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function ComparisonSignupCta({
  competitorName,
}: {
  competitorName: string;
}) {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-[#141C2E] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Ready to try Yedii alongside or instead of {competitorName}?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Connect your docs, test your agent in the AI Playground, and deploy in minutes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
          <Link
            href="https://app.yedii.com/signup"
            className="px-5 py-3 rounded-xl bg-white text-[#141C2E] text-xs sm:text-sm font-semibold hover:bg-zinc-100 transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/pricing"
            className="px-5 py-3 rounded-xl border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
          >
            View Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
