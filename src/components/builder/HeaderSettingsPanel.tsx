"use client";

import React, { useState } from "react";
import {
  Upload,
  Trash2,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  Link as LinkIcon,
  ChevronUp,
  ChevronDown,
  Info,
  Check,
  RotateCcw,
  Sliders,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  HeaderConfig,
  HeaderLogoDisplay,
  HeaderLayout,
  HeaderHeight,
  HeaderBackgroundType,
  HeaderButtonConfig,
  HeaderButtonId,
} from "./types";
import {
  DEFAULT_HEADER_CONFIG,
  checkHeaderContrast,
  getAutoFixTextColor,
  validateImageFile,
  isValidHttpsUrl,
} from "./schema";
import { ColorSwatchInput } from "./ColorSwatchInput";
import { SegmentedControl } from "./SegmentedControl";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface HeaderSettingsPanelProps {
  header: HeaderConfig;
  onChange: (header: HeaderConfig) => void;
  onReset: () => void;
  hideTitle?: boolean;
  agentId?: string;
}

const BUTTON_LABELS: Record<HeaderButtonId, string> = {
  newChat: "New chat",
  history: "Chat history",
  expand: "Expand / Fullscreen",
  close: "Close button",
};

export function HeaderSettingsPanel({
  header,
  onChange,
  onReset,
  hideTitle = false,
  agentId,
}: HeaderSettingsPanelProps) {
  const [logoError, setLogoError] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const updateHeader = <K extends keyof HeaderConfig>(
    key: K,
    val: HeaderConfig[K]
  ) => {
    onChange({
      ...header,
      [key]: val,
    });
  };

  // Contrast calculation
  const contrast = checkHeaderContrast(header.textColor, header.background);

  const handleFixContrast = () => {
    let effectiveBg = header.background.color || "#FFFFFF";
    if (header.background.type === "gradient") {
      effectiveBg = header.background.gradient.to || header.background.gradient.from;
    } else if (header.background.type === "transparent") {
      effectiveBg = "#FFFFFF";
    }
    const fixedColor = getAutoFixTextColor(effectiveBg);
    updateHeader("textColor", fixedColor);
  };

  // Logo upload handlers
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate: PNG, SVG, JPG up to 2MB
    const validation = validateImageFile(file, 2 * 1024 * 1024, [
      "image/png",
      "image/svg+xml",
      "image/jpeg",
      "image/jpg",
    ]);

    if (!validation.valid) {
      setLogoError(validation.error || "Invalid file");
      return;
    }

    setLogoError(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      updateHeader("logo", { ...header.logo, url: dataUrl });
    };
    reader.readAsDataURL(file);
  };

  // Header button reordering
  const handleMoveButton = (index: number, direction: "up" | "down") => {
    const newButtons = [...header.buttons];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newButtons.length) return;

    const temp = newButtons[index];
    newButtons[index] = newButtons[targetIndex];
    newButtons[targetIndex] = temp;
    updateHeader("buttons", newButtons);
  };

  const handleToggleButton = (id: HeaderButtonId, enabled: boolean) => {
    const newButtons = header.buttons.map((b) =>
      b.id === id ? { ...b, enabled } : b
    );
    updateHeader("buttons", newButtons);
  };

  const isHttpsInvalid = header.link.enabled && !isValidHttpsUrl(header.link.url);

  return (
    <div className="space-y-4">
      {/* Title & Reset Section Header */}
      {!hideTitle && (
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#1F1F1F] text-[13.5px]">Header</span>
            <span
              className="inline-flex items-center text-[#8C919D] hover:text-[#565C66] cursor-pointer"
              title="Configure header branding, title, logo, colors, height, layout, and action buttons."
            >
              <Info className="h-3.5 w-3.5 stroke-[1.8]" />
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="text-xs text-[#6B7280] hover:text-rose-600 flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded hover:bg-rose-50 cursor-pointer font-medium"
            title="Reset header settings to default"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset header</span>
          </button>
        </div>
      )}

      {/* 1. Header Title & Subtitle */}
      <div className="space-y-2.5">
        <div>
          <label className="text-[#374151] text-[13px] font-medium block mb-1">
            Title
          </label>
          <input
            type="text"
            value={header.title}
            onChange={(e) => updateHeader("title", e.target.value)}
            placeholder="Exploring ChatKit Basics"
            className="w-full h-8 bg-white border border-[#E5E7EB] rounded-[6px] px-2.5 text-xs text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
          />
        </div>

        <div>
          <label className="text-[#374151] text-[13px] font-medium block mb-1">
            Subtitle <span className="text-[#9CA3AF] text-xs font-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={header.subtitle || ""}
            onChange={(e) => updateHeader("subtitle", e.target.value)}
            placeholder="e.g. Usually replies in seconds"
            className="w-full h-8 bg-white border border-[#E5E7EB] rounded-[6px] px-2.5 text-xs text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
          />
        </div>

        {/* Status Dot Toggle */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#374151] text-[13px]">Show status dot</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={header.showStatusDot}
            onClick={() => updateHeader("showStatusDot", !header.showStatusDot)}
            className={cn(
              "relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
              header.showStatusDot ? "bg-[#111827]" : "bg-[#E5E7EB]"
            )}
          >
            <span
              className={cn(
                "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                header.showStatusDot ? "translate-x-[18px]" : "translate-x-[2px]"
              )}
            />
          </button>
        </div>
      </div>

      {/* 2. Logo Upload & Display */}
      <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <label className="text-[#374151] text-[13px] font-medium">Logo</label>
          <span className="text-[11px] text-[#9CA3AF]">PNG, SVG, JPG up to 2 MB</span>
        </div>

        {/* Logo Thumbnail or Upload */}
        {header.logo.url ? (
          <div className="flex items-center justify-between p-2 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-md border border-[#CBD5E1] bg-white flex items-center justify-center p-1 overflow-hidden shrink-0">
                <img
                  src={header.logo.url}
                  alt="Header logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="text-xs text-[#4B5563] truncate max-w-[130px]">
                Primary logo uploaded
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <label className="h-7 px-2 rounded-[6px] bg-white border border-[#E5E7EB] hover:bg-slate-50 text-xs font-medium text-[#1F1F1F] flex items-center gap-1 cursor-pointer transition-colors shadow-2xs">
                <RefreshCw className="h-3 w-3 text-[#565C66]" />
                <span>Replace</span>
                <input
                  type="file"
                  accept="image/png,image/svg+xml,image/jpeg,image/jpg"
                  className="hidden"
                  onChange={handleLogoUpload}
                />
              </label>

              <button
                type="button"
                onClick={() => updateHeader("logo", { ...header.logo, url: null })}
                className="h-7 px-2 rounded-[6px] bg-white border border-[#E5E7EB] hover:border-rose-300 hover:bg-rose-50 text-rose-500 text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                title="Remove logo"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        ) : (
          <label className="h-9 w-full px-3 rounded-[6px] bg-white border border-dashed border-[#D1D5DB] hover:border-slate-400 hover:bg-[#F9FAFB] text-xs font-medium text-[#1F1F1F] flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-2xs">
            <Upload className="h-3.5 w-3.5 text-[#565C66]" />
            <span>Upload primary logo</span>
            <input
              type="file"
              accept="image/png,image/svg+xml,image/jpeg,image/jpg"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </label>
        )}

        {logoError && (
          <p className="text-[11px] text-rose-500 font-medium">{logoError}</p>
        )}

        {/* Display mode segmented control */}
        <div className="space-y-1.5">
          <span className="text-[12px] text-[#6B7280]">Display mode</span>
          <SegmentedControl<HeaderLogoDisplay>
            value={header.logo.display}
            onChange={(val) =>
              updateHeader("logo", { ...header.logo, display: val })
            }
            options={[
              { value: "logo-only", label: "Logo only" },
              { value: "logo-title", label: "Logo + title" },
              { value: "title-only", label: "Title only" },
            ]}
          />
        </div>
      </div>

      {/* 3. Layout & Height */}
      <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
        <div className="space-y-1.5">
          <label className="text-[#374151] text-[13px] font-medium block">
            Layout
          </label>
          <SegmentedControl<HeaderLayout>
            value={header.layout}
            onChange={(val) => updateHeader("layout", val)}
            options={[
              { value: "left", label: "Left" },
              { value: "center", label: "Center" },
            ]}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[#374151] text-[13px] font-medium block">
            Height
          </label>
          <SegmentedControl<HeaderHeight>
            value={header.height}
            onChange={(val) => updateHeader("height", val)}
            options={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "tall", label: "Tall" },
            ]}
          />
        </div>
      </div>

      {/* 4. Background Type & Colors */}
      <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
        <div className="space-y-1.5">
          <label className="text-[#374151] text-[13px] font-medium block">
            Background style
          </label>
          <SegmentedControl<HeaderBackgroundType>
            value={header.background.type}
            onChange={(val) =>
              updateHeader("background", {
                ...header.background,
                type: val,
              })
            }
            options={[
              { value: "solid", label: "Solid" },
              { value: "gradient", label: "Gradient" },
              { value: "transparent", label: "Transparent" },
            ]}
          />
        </div>

        {/* Solid Background Controls */}
        {header.background.type === "solid" && (
          <ColorSwatchInput
            label="Header background"
            color={header.background.color}
            defaultColor={DEFAULT_HEADER_CONFIG.background.color}
            onChange={(c) =>
              updateHeader("background", {
                ...header.background,
                color: c,
              })
            }
          />
        )}

        {/* Gradient Background Controls */}
        {header.background.type === "gradient" && (
          <div className="space-y-2.5 p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
            <ColorSwatchInput
              label="Gradient from"
              color={header.background.gradient.from}
              defaultColor={DEFAULT_HEADER_CONFIG.background.gradient.from}
              onChange={(c) =>
                updateHeader("background", {
                  ...header.background,
                  gradient: {
                    ...header.background.gradient,
                    from: c,
                  },
                })
              }
            />

            <ColorSwatchInput
              label="Gradient to"
              color={header.background.gradient.to}
              defaultColor={DEFAULT_HEADER_CONFIG.background.gradient.to}
              onChange={(c) =>
                updateHeader("background", {
                  ...header.background,
                  gradient: {
                    ...header.background.gradient,
                    to: c,
                  },
                })
              }
            />

            {/* Gradient Angle Slider */}
            <div className="space-y-1 pt-1">
              <div className="flex items-center justify-between text-xs text-[#4B5563]">
                <span>Angle</span>
                <span className="font-mono">{header.background.gradient.angle}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={360}
                value={header.background.gradient.angle}
                onChange={(e) =>
                  updateHeader("background", {
                    ...header.background,
                    gradient: {
                      ...header.background.gradient,
                      angle: parseInt(e.target.value, 10),
                    },
                  })
                }
                className="w-full accent-[#111827] cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Transparent Notice */}
        {header.background.type === "transparent" && (
          <p className="text-[11px] text-[#6B7280] italic">
            Header background is transparent; page or card background will show through.
          </p>
        )}

        {/* Header Text Color Swatch */}
        <ColorSwatchInput
          label="Header text"
          color={header.textColor}
          defaultColor={DEFAULT_HEADER_CONFIG.textColor}
          onChange={(c) => updateHeader("textColor", c)}
        />

        {/* Contrast Checker Warning Banner */}
        {!contrast.passes && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs animate-in fade-in duration-150"
          >
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1 space-y-1.5">
              <p className="font-medium leading-tight">
                Contrast ratio {contrast.formattedRatio} fails WCAG AA (4.5:1). Text may be hard to read.
              </p>
              <button
                type="button"
                onClick={handleFixContrast}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-amber-600 hover:bg-amber-700 text-white font-medium text-[11px] transition-colors shadow-2xs cursor-pointer"
              >
                <Sparkles className="h-3 w-3" />
                <span>Fix automatically</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 5. Header Action Buttons Reordering & Toggles */}
      <div className="space-y-2.5 pt-2 border-t border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <label className="text-[#374151] text-[13px] font-medium">
            Header buttons
          </label>
          <span className="text-[11px] text-[#9CA3AF]">Reorder & toggle</span>
        </div>

        <div className="space-y-1.5" role="list">
          {header.buttons.map((btn, index) => (
            <div
              key={btn.id}
              role="listitem"
              className="flex items-center justify-between p-2 rounded-lg bg-white border border-[#E5E7EB] shadow-2xs hover:border-slate-300 transition-colors"
            >
              <div className="flex items-center gap-1.5">
                {/* Reorder Buttons */}
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMoveButton(index, "up")}
                    className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    aria-label={`Move ${BUTTON_LABELS[btn.id]} up`}
                  >
                    <ChevronUp className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={index === header.buttons.length - 1}
                    onClick={() => handleMoveButton(index, "down")}
                    className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    aria-label={`Move ${BUTTON_LABELS[btn.id]} down`}
                  >
                    <ChevronDown className="h-3 w-3" />
                  </button>
                </div>

                <span className="text-xs font-medium text-[#1F1F1F]">
                  {BUTTON_LABELS[btn.id] || btn.id}
                </span>
              </div>

              {/* Enable Toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={btn.enabled}
                onClick={() => handleToggleButton(btn.id, !btn.enabled)}
                className={cn(
                  "relative inline-flex h-[18px] w-[32px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
                  btn.enabled ? "bg-[#111827]" : "bg-[#E5E7EB]"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-[14px] w-[14px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                    btn.enabled ? "translate-x-[16px]" : "translate-x-[2px]"
                  )}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Optional Link */}
      <div className="space-y-2.5 pt-2 border-t border-[#F0F1F3]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <LinkIcon className="h-3.5 w-3.5 text-[#6B7280]" />
            <span className="text-[#374151] text-[13px] font-medium">Header link</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={header.link.enabled}
            onClick={() =>
              updateHeader("link", {
                ...header.link,
                enabled: !header.link.enabled,
              })
            }
            className={cn(
              "relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
              header.link.enabled ? "bg-[#111827]" : "bg-[#E5E7EB]"
            )}
          >
            <span
              className={cn(
                "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                header.link.enabled ? "translate-x-[18px]" : "translate-x-[2px]"
              )}
            />
          </button>
        </div>

        {header.link.enabled && (
          <div className="space-y-1.5 animate-in fade-in duration-100">
            <input
              type="url"
              value={header.link.url}
              onChange={(e) =>
                updateHeader("link", {
                  ...header.link,
                  url: e.target.value,
                })
              }
              placeholder="https://example.com"
              className={cn(
                "w-full h-8 bg-white border rounded-[6px] px-2.5 text-xs text-[#1F1F1F] focus:outline-none shadow-2xs font-mono",
                isHttpsInvalid
                  ? "border-rose-300 focus:border-rose-500"
                  : "border-[#E5E7EB] focus:border-slate-400"
              )}
            />
            {isHttpsInvalid ? (
              <p className="text-[11px] text-rose-500 font-medium">
                URL must start with https:// (e.g. https://yedii.ai)
              </p>
            ) : (
              <p className="text-[11px] text-[#6B7280]">
                Logo and title will open this URL in a new tab with rel="noopener noreferrer".
              </p>
            )}
          </div>
        )}
      </div>

      {/* Reset Confirmation Dialog */}
      <Dialog open={isResetConfirmOpen} onOpenChange={setIsResetConfirmOpen}>
        <DialogContent className="sm:max-w-[420px] bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 text-[#1F1F1F]">
          <DialogHeader className="text-left space-y-1.5">
            <DialogTitle className="text-[17px] font-semibold text-[#1F1F1F] tracking-tight">
              Reset Header Customization?
            </DialogTitle>
            <DialogDescription className="text-sm text-[#565C66] leading-relaxed pt-1">
              This will restore all header settings (title, logo, background, height, layout, and buttons) to their default values. You will be able to undo this action.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex items-center justify-end gap-2.5 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsResetConfirmOpen(false)}
              className="h-9 px-4 rounded-lg border border-[#D1D5DB] bg-white hover:bg-slate-50 text-sm font-medium text-[#374151] transition-colors cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                setIsResetConfirmOpen(false);
                onReset();
              }}
              className="h-9 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-sm font-medium text-white transition-colors cursor-pointer shadow-xs border-0"
            >
              Reset to default
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}