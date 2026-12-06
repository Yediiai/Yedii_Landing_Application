import Link from "next/link";
import { ArrowRight, Cpu, Layers, ShieldCheck } from "lucide-react";
import { ENGINEERING_PILLARS } from "@/data/team";

const PILLAR_ICON = {
  cpu: Cpu,
  layers: Layers,
  shield: ShieldCheck,
} as const;

export function TeamCultureSection() {
  return (
    <section className="pb-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">
      {/* Engineering Pillars */}
      <div className="border-t border-[#E8E9EC] pt-16">
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6B7280] mb-2">
            How We Ship
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141C2E]">
            Built across backend intelligence, frontend craft, and resilient infrastructure.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGINEERING_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICON[pillar.iconName];
            return (
              <div
                key={pillar.number}
                className="bg-white border border-[#E8E9EC] p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 bg-[#F4F5F7] border border-[#E8E9EC] flex items-center justify-center text-[#141C2E]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#8A9099]">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#141C2E]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#565C66] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="bg-[#141C2E] text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            See what our team is building.
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Try the live AI Playground, customize your own support widget in the Builder, or launch
            your first autonomous agent in minutes.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
          <Link
            href="/ai-playground"
            className="px-5 py-3 bg-white text-[#141C2E] text-sm font-semibold hover:bg-zinc-100 transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Try AI Playground</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="https://app.yedii.com/signup"
            className="px-5 py-3 border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
