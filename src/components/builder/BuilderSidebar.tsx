"use client";

import React, { useState } from "react";
import {
  Check,
  Copy,
  Loader2,
} from "lucide-react";
import {
  BuilderConfig,
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_OPTIONS,
  RADIUS_OPTIONS,
  DENSITY_OPTIONS,
  DEFAULT_HEADER_CONFIG,
  DEFAULT_LAUNCHER_CONFIG,
  DEFAULT_MESSENGER_CONFIG,
} from "./types";
import { CHATKIT_TOKENS } from "./theme";
import "./builder-scrollbar.css";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { HeaderSettingsPanel } from "./HeaderSettingsPanel";
import { LauncherSettingsPanel } from "./LauncherSettingsPanel";
import { Toast } from "./Toast";
import {
  AccordionSection,
  BuilderDropdown,
  PRESET_FONTS,
} from "./sidebar/SidebarComponents";
import { SidebarColorSection } from "./sidebar/SidebarColorSection";
import { SidebarStartScreenSection } from "./sidebar/SidebarStartScreenSection";
import { SidebarComposerSection } from "./sidebar/SidebarComposerSection";
import { SidebarMessageActionsSection } from "./sidebar/SidebarMessageActionsSection";
import { LayoutPicker } from "./sidebar/LayoutPicker";
import { MessengerSettingsPanel } from "./MessengerSettingsPanel";

interface BuilderSidebarProps {
  config: BuilderConfig;
  onChange: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
  onReset: () => void;
  agentId?: string;
  agentName?: string;
  hasUnsavedChanges?: boolean;
  isSaving?: boolean;
  onSave?: () => void;
  onDiscard?: () => void;
}

export function BuilderSidebar({
  config,
  onChange,
  onReset,
  agentId = "default-agent",
  agentName = "Exploring ChatKit Basics",
  hasUnsavedChanges = false,
  isSaving = false,
  onSave,
  onDiscard,
}: BuilderSidebarProps) {
  const [openSections, setOpenSections] = useState({
    layout: true,
    header: false,
    launcher: false,
    typography: false,
    style: false,
    startScreen: false,
    composer: false,
    footer: false,
    messageActions: false,
    reset: false,
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [undoCallback, setUndoCallback] = useState<(() => void) | null>(null);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const shadowXs = { boxShadow: CHATKIT_TOKENS.shadows.xs };
  const isCustomFont = !PRESET_FONTS.includes(config.fontFamily);
  const isMessengerLayout = config.layout === "messenger";

  const handleResetHeader = () => {
    const prevHeader = { ...config.header };
    onChange("header", { ...DEFAULT_HEADER_CONFIG });
    setToastMessage("Header settings restored to default.");
    setUndoCallback(() => () => {
      onChange("header", prevHeader);
      setToastMessage(null);
    });
  };

  const handleResetLauncher = () => {
    const prevLauncher = { ...config.launcher };
    onChange("launcher", { ...DEFAULT_LAUNCHER_CONFIG });
    setToastMessage("Launcher settings restored to default.");
    setUndoCallback(() => () => {
      onChange("launcher", prevLauncher);
      setToastMessage(null);
    });
  };

  const embedCode = `<script src="https://cdn.yedii.ai/chatkit.js" async></script>
<chat-bot 
  agent-id="${agentId}"
  theme="${config.colorScheme}"
  accent="${config.accentColor}"
></chat-bot>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(embedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <aside className="w-full lg:w-[360px] h-[280px] lg:h-full min-h-0 bg-white border-t lg:border-t-0 lg:border-l border-[#EAEAEC] flex flex-col shrink-0 select-none z-10">
      {/* Scrollable Settings Panel */}
      <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-[#F0F1F3] text-[13.5px] builder-scrollbar">
        {/* 0. Layout Picker */}
        <LayoutPicker
          value={config.layout || "classic"}
          isOpen={openSections.layout}
          onToggle={() => toggleSection("layout")}
          onChange={(nextLayout) => {
            onChange("layout", nextLayout);
            if (nextLayout === "messenger" && !config.messenger) {
              onChange("messenger", DEFAULT_MESSENGER_CONFIG);
            }
          }}
        />

        {/* Messenger-specific sections */}
        {isMessengerLayout && (
          <MessengerSettingsPanel
            messenger={config.messenger || DEFAULT_MESSENGER_CONFIG}
            onChange={(next) => onChange("messenger", next)}
            onResetMessenger={() => {
              const prev = config.messenger || DEFAULT_MESSENGER_CONFIG;
              onChange("messenger", DEFAULT_MESSENGER_CONFIG);
              setToastMessage("Messenger settings restored to default.");
              setUndoCallback(() => () => {
                onChange("messenger", prev);
                setToastMessage(null);
              });
            }}
          />
        )}

        {/* 1. Color Scheme & Colors */}
        {!isMessengerLayout && (
          <SidebarColorSection config={config} onChange={onChange} />
        )}

        {/* 2. Header Customization Group */}
        {!isMessengerLayout && (
          <AccordionSection
            title="Header"
            isOpen={openSections.header}
            onToggle={() => toggleSection("header")}
            infoTip="Configure header branding, title, logo, colors, height, layout, and action buttons."
          >
            <HeaderSettingsPanel
              header={config.header}
              onChange={(h) => onChange("header", h)}
              onReset={handleResetHeader}
              hideTitle={true}
              agentId={agentId}
            />
          </AccordionSection>
        )}

        {/* 3. Launcher Customization Group */}
        <AccordionSection
          title="Launcher"
          isOpen={openSections.launcher}
          onToggle={() => toggleSection("launcher")}
          infoTip="Configure floating launcher button icon, shape, size, colors, position, and proactive greeting label."
        >
          <LauncherSettingsPanel
            launcher={config.launcher}
            onChange={(l) => onChange("launcher", l)}
            onReset={handleResetLauncher}
            hideTitle={true}
            agentId={agentId}
          />
        </AccordionSection>

        {/* 4. Typography */}
        <AccordionSection
          title="Typography"
          isOpen={openSections.typography}
          onToggle={() => toggleSection("typography")}
          infoTip="Customize font family and font sizing."
        >
          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[13px]">Font family</span>
            <BuilderDropdown
              value={isCustomFont ? "Custom" : config.fontFamily}
              options={FONT_FAMILY_OPTIONS}
              onChange={(val) => {
                if (val === "Custom") {
                  onChange("fontFamily", "Custom");
                } else {
                  onChange("fontFamily", val);
                }
              }}
              minWidth="160px"
            />
          </div>

          {isCustomFont && (
            <div className="flex items-center justify-between gap-3 pt-0.5 animate-in fade-in duration-150">
              <span className="text-[#565C66] text-[13px] shrink-0">Custom font</span>
              <input
                type="text"
                value={config.fontFamily === "Custom" ? "" : config.fontFamily}
                onChange={(e) => onChange("fontFamily", e.target.value.trim() ? e.target.value : "Custom")}
                style={shadowXs}
                className="w-[180px] bg-white rounded-[6px] px-2.5 py-1 text-xs text-[#1F1F1F] focus:outline-none placeholder:text-[#9CA3AF] border border-[#E5E7EB]"
                placeholder="e.g. Poppins, Montserrat"
                autoFocus
              />
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[13px]">Font size</span>
            <BuilderDropdown
              value={config.fontSize}
              options={FONT_SIZE_OPTIONS}
              onChange={(val) => onChange("fontSize", val)}
              minWidth="105px"
            />
          </div>
        </AccordionSection>

        {/* 5. Style */}
        <AccordionSection
          title="Style"
          isOpen={openSections.style}
          onToggle={() => toggleSection("style")}
          infoTip="Choose corner roundness and spacing density."
        >
          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[13px]">Radius</span>
            <BuilderDropdown
              value={config.radius}
              options={RADIUS_OPTIONS}
              onChange={(val) => onChange("radius", val)}
              minWidth="130px"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[13px]">Density</span>
            <BuilderDropdown
              value={config.density}
              options={DENSITY_OPTIONS}
              onChange={(val) => onChange("density", val)}
              minWidth="130px"
            />
          </div>
        </AccordionSection>

        {/* 6. Start screen */}
        <SidebarStartScreenSection
          config={config}
          onChange={onChange}
          isOpen={openSections.startScreen}
          onToggle={() => toggleSection("startScreen")}
        />

        {/* 7. Composer */}
        <SidebarComposerSection
          config={config}
          onChange={onChange}
          isOpen={openSections.composer}
          onToggle={() => toggleSection("composer")}
        />

        {/* 8. Footer */}
        <AccordionSection
          title="Footer"
          isOpen={openSections.footer}
          onToggle={() => toggleSection("footer")}
          infoTip="Configure bottom disclaimer and branding text."
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#565C66] text-[13px] shrink-0">Disclaimer</span>
            <input
              type="text"
              value={config.composerDisclaimer}
              onChange={(e) => onChange("composerDisclaimer", e.target.value)}
              style={shadowXs}
              className="w-[180px] bg-white rounded-[6px] px-2.5 py-1 text-xs text-[#1F1F1F] focus:outline-none placeholder:text-[#9CA3AF] border border-[#E5E7EB]"
              placeholder="Powered by Yedii"
            />
          </div>
        </AccordionSection>

        {/* 9. Message actions */}
        <SidebarMessageActionsSection
          config={config}
          onChange={onChange}
          isOpen={openSections.messageActions}
          onToggle={() => toggleSection("messageActions")}
        />

        {/* 10. Reset */}
        <AccordionSection
          title="Reset"
          isOpen={openSections.reset}
          onToggle={() => toggleSection("reset")}
          infoTip="Reset all settings to default."
        >
          <p className="text-[13px] text-[#565C66]">Reset all settings to default</p>
          <button
            type="button"
            onClick={onReset}
            style={shadowXs}
            className="w-full h-[34px] rounded-[8px] bg-white text-xs font-medium text-[#1F1F1F] hover:bg-[#F7F7F8] active:bg-[#ECECEC] transition-colors cursor-pointer"
          >
            Reset
          </button>
        </AccordionSection>
      </div>

      {/* Embed Code Dialog */}
      <Dialog open={isCodeModalOpen} onOpenChange={setIsCodeModalOpen}>
        <DialogContent className="max-w-lg bg-white rounded-2xl p-6">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#1F1F1F]">
              Embed Chatbot Code
            </DialogTitle>
          </DialogHeader>
          <p className="text-xs text-[#565C66]">
            Copy and paste this snippet right before the closing &lt;/body&gt; tag of your website.
          </p>
          <div className="relative mt-3">
            <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
              {embedCode}
            </pre>
            <button
              type="button"
              onClick={handleCopyCode}
              className="absolute top-2 right-2 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Undo Toast for Reset Actions */}
      {toastMessage && (
        <Toast
          message={toastMessage}
          onUndo={undoCallback || undefined}
          onClose={() => {
            setToastMessage(null);
            setUndoCallback(null);
          }}
        />
      )}

      {/* 4. Docked Bottom Action Bar for Unsaved Changes (Discard & Save changes) */}
      {hasUnsavedChanges && (
        <div className="shrink-0 bg-white/95 backdrop-blur-xs border-t border-[#EAEAEC] p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] flex items-center justify-between gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center gap-1.5 text-[12px] font-medium text-[#B45309] truncate">
            <span className="w-2 h-2 rounded-full bg-[#D97706] shrink-0 animate-pulse" />
            <span className="truncate">Unsaved changes</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onDiscard}
              disabled={isSaving}
              className="h-[32px] px-3 rounded-lg border border-[#E0E2E6] bg-white text-[12.5px] font-medium text-[#4A5058] hover:bg-[#F9FAFB] hover:text-[#17181C] transition-colors cursor-pointer disabled:opacity-50 select-none"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={onSave}
              disabled={isSaving}
              className="h-[32px] px-3.5 rounded-lg bg-[#141C2E] border border-[#141C2E] text-white text-[12.5px] font-medium hover:bg-[#1E293B] transition-colors cursor-pointer disabled:opacity-60 flex items-center gap-1.5 shadow-2xs select-none"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save changes</span>
              )}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
