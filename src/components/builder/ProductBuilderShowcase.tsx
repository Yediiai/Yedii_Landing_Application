"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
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
    "What is the Nidan AI-Powered Face Scan?",
    "How does Nidan use face scans to revolutionize triage?",
    "Where can I learn more about Nidan?",
  ],
  header: {
    ...DEFAULT_BUILDER_CONFIG.header,
    title: "https://nidan.ai/",
  },
  navbarTitle: "https://nidan.ai/",
};

export function ProductBuilderShowcase() {
  const [config, setConfig] = useState<BuilderConfig>(SHOWCASE_DEFAULT_CONFIG);
  const [savedConfig, setSavedConfig] = useState<BuilderConfig>(SHOWCASE_DEFAULT_CONFIG);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleChange = <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => {
    setHasUnsavedChanges(true);
    setSavedNotice(false);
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
    setHasUnsavedChanges(true);
    setSavedNotice(false);
  };

  const handleDiscard = () => {
    setConfig(savedConfig);
    setHasUnsavedChanges(false);
    setSavedNotice(false);
  };

  const handleSave = () => {
    setSavedConfig(config);
    setHasUnsavedChanges(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="product-showcase-scope w-full rounded-2xl border border-[#EAEAEC] bg-white shadow-sm overflow-hidden text-[#17181C] flex flex-col">
      {/* Top Builder Header Bar */}
      <div className="bg-white border-b border-[#EAEAEC] px-5 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-semibold text-[#17181C]">Builder</span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#F4F5F7] border border-[#E4E5E8] text-[#6B7280]">
            {hasUnsavedChanges ? "Unsaved changes" : savedNotice ? "Saved" : "Live config"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {hasUnsavedChanges && (
            <button
              type="button"
              onClick={handleDiscard}
              className="h-[30px] px-3 rounded-lg border border-[#E4E5E8] bg-white hover:bg-[#F9FAFB] text-xs font-medium text-[#565C66] cursor-pointer"
            >
              Discard
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            className="h-[30px] px-3.5 rounded-lg bg-[#141C2E] hover:bg-black text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{savedNotice ? "Saved" : "Save"}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Real Yedii BuilderPreview + Real BuilderSidebar */}
      <div className="flex flex-col lg:flex-row h-[680px] lg:h-[740px] overflow-hidden bg-[#F9FAFB] relative">
        <BuilderPreview
          config={config}
          agentName="Nidan AI"
        />

        <BuilderSidebar
          config={config}
          onChange={handleChange}
          onReset={handleReset}
          agentName="Nidan AI"
          hasUnsavedChanges={hasUnsavedChanges}
          isSaving={false}
          onSave={handleSave}
          onDiscard={handleDiscard}
        />
      </div>
    </div>
  );
}
