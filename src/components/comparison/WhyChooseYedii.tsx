import React from "react";
import {
  Bot,
  Database,
  Sliders,
  PlaySquare,
  Cpu,
  Code2,
} from "lucide-react";

const pillars = [
  {
    icon: Bot,
    title: "AI-First Agent Creation",
    desc: "Build autonomous support agents in under 5 minutes without navigating complex human ticketing trees or phone routing menus.",
  },
  {
    icon: Database,
    title: "Flexible Knowledge Management",
    desc: "Sync web domains, sitemaps, PDFs, and documentation directly. Automated daily/weekly crawling keeps citations perpetually fresh.",
  },
  {
    icon: Sliders,
    title: "Customizable Agent Personas",
    desc: "Calibrate system tone, domain expertise, greeting triggers, and negative constraints to embody your exact brand voice.",
  },
  {
    icon: PlaySquare,
    title: "AI Playground for Testing",
    desc: "Simulate complex conversations, inspect retrieved source chunks, and test system instructions before pushing live to visitors.",
  },
  {
    icon: Cpu,
    title: "Multiple AI Model Support",
    desc: "Avoid single-provider lock-in. Freely switch between Claude 3.5 Sonnet, GPT-4o, Gemini, and high-throughput open-weight models.",
  },
  {
    icon: Code2,
    title: "Simplified Website Deployment",
    desc: "Embed a featherweight (<38KB) widget with a single script tag or React SDK. Includes full CSS variables and custom triggers.",
  },
];

export function WhyChooseYedii() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-zinc-200/80">
      <div className="mb-10 max-w-2xl">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500">
          The Yedii Advantage
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-sans text-[#141C2E] mt-1">
          Why Choose Yedii?
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 mt-2">
          Engineered from first principles for autonomous customer support in the modern LLM era.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200">
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <div key={idx} className="bg-white p-7">
              <div className="text-[#141C2E] mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[15px] text-[#141C2E] mb-2">{p.title}</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">{p.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
