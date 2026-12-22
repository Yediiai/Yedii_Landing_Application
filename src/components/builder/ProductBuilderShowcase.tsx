"use client";

import React, { useState } from "react";
import { BuilderPreview } from "./BuilderPreview";
import { BuilderSidebar } from "./BuilderSidebar";
import { BuilderConfig, DEFAULT_BUILDER_CONFIG, HeaderConfig } from "./types";

const SHOWCASE_DEFAULT_CONFIG: BuilderConfig = {
  ...DEFAULT_BUILDER_CONFIG,
  fontFamily: "Inter",
  fontSize: "15px",
  greeting:
    "Hi there! 👋\nI'm here to help you with any questions or issues. Whether you need assistance, have a question about a product, or just want to learn more, I'm happy to help.",
  quickQuestions: [
    "How do I train a Yedii AI agent on my docs?",
    "Which AI models does Yedii support?",
    "How does Yedii handle human escalation?",
  ],
  header: {
    ...DEFAULT_BUILDER_CONFIG.header,
    title: "https://yedii.com/",
  },
  navbarTitle: "https://yedii.com/",
};

export function ProductBuilderShowcase() {
  const [config, setConfig] = useState<BuilderConfig>(SHOWCASE_DEFAULT_CONFIG);

  const handleChange = <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => {
    setConfig((prev) => {
      let updated = { ...prev, [key]: value };

      if (key === "header") {
        const h = value as HeaderConfig;
        updated = {
          ...updated,
          navbarTitle: h.title,
          navbarLogo: h.logo.url || "",
          navbarBgColor: h.background.color,
          navbarBgColorEnabled: h.background.type === "solid",
          navbarTextColor: h.textColor,
          navbarTextColorEnabled: true,
          navbarEditChatEnabled: h.buttons.find((b) => b.id === "newChat")?.enabled ?? true,
          navbarHistoryEnabled: h.buttons.find((b) => b.id === "history")?.enabled ?? true,
        };
      }

      return updated;
    });
  };

  const handleReset = () => {
    setConfig(SHOWCASE_DEFAULT_CONFIG);
  };

  return (
    <div className="w-full rounded-2xl border border-[#ECEEF2] bg-white shadow-[0_2px_12px_rgba(16,24,40,0.04)] overflow-hidden text-[#17181C] flex flex-col">
      {/* Top Builder Header Bar */}
      <div className="bg-white border-b border-[#EAEAEC] px-5 py-3 flex items-center justify-between gap-3 shrink-0">
        <span className="text-sm font-semibold text-[#17181C]">Builder</span>
      </div>

      {/* Main Split: Real Yedii BuilderPreview + Real BuilderSidebar */}
      <div className="builder-preview-scope flex flex-col lg:flex-row h-[600px] lg:h-[630px] overflow-hidden bg-[#F9FAFB] relative">
        <BuilderPreview
          config={config}
          agentName="Yedii AI"
        />

        <BuilderSidebar
          config={config}
          onChange={handleChange}
          onReset={handleReset}
          agentName="Yedii AI"
        />
      </div>
    </div>
  );
}
