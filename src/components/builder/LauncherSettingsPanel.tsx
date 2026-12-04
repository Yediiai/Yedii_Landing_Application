"use client";

import React, { useState } from "react";
import {
  MessageSquare,
  Sparkles,
  HelpCircle,
  Mail,
  Upload,
  Trash2,
  RotateCcw,
  Info,
  Check,
  Eye,
  Sliders,
  Bell,
  MessageCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  LauncherConfig,
  LauncherIconPreset,
  LauncherShape,
  LauncherSize,
  LauncherPosition,
  LauncherAttention,
  LauncherOpenAnimation,
} from "./types";
import {
  DEFAULT_LAUNCHER_CONFIG,
  validateImageFile,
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

interface LauncherSettingsPanelProps {
  launcher: LauncherConfig;
  onChange: (launcher: LauncherConfig) => void;
  onReset: () => void;
  hideTitle?: boolean;
  agentId?: string;
}

const PRESET_ICONS: {
  id: LauncherIconPreset;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "chat",
    label: "Chat",
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    id: "sparkle",
    label: "Sparkle",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    id: "help",
    label: "Help",
    icon: <HelpCircle className="h-5 w-5" />,
  },
  {
    id: "message",
    label: "Message",
    icon: <Mail className="h-5 w-5" />,
  },
];

export function LauncherSettingsPanel({
  launcher,
  onChange,
  onReset,
  hideTitle = false,
  agentId,
}: LauncherSettingsPanelProps) {
  const [customIconError, setCustomIconError] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  const updateLauncher = <K extends keyof LauncherConfig>(
    key: K,
    val: LauncherConfig[K]
  ) => {
    onChange({
      ...launcher,
      [key]: val,
    });
  };

  const handleCustomIconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // SVG or PNG, max 500 KB (500 * 1024)
    const validation = validateImageFile(file, 500 * 1024, [
      "image/svg+xml",
      "image/png",
    ]);

    if (!validation.valid) {
      setCustomIconError(validation.error || "File must be SVG or PNG up to 500 KB");
      return;
    }

    setCustomIconError(null);

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      updateLauncher("icon", {
        type: "custom",
        preset: launcher.icon.preset,
        customUrl: dataUrl,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      {/* Title & Reset Section Header */}
      {!hideTitle && (
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-[#1F1F1F] text-[13.5px]">Launcher</span>
            <span
              className="inline-flex items-center text-[#8C919D] hover:text-[#565C66] cursor-pointer"
              title="Configure floating launcher button icon, shape, size, colors, position, and proactive greeting label."
            >
              <Info className="h-3.5 w-3.5 stroke-[1.8]" />
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="text-xs text-[#6B7280] hover:text-rose-600 flex items-center gap-1 transition-colors px-1.5 py-0.5 rounded hover:bg-rose-50 cursor-pointer font-medium"
            title="Reset launcher settings to default"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset launcher</span>
          </button>
        </div>
      )}

      <div className="space-y-4 animate-in fade-in duration-150">
        {/* 2. Icon Picker Grid + Upload Custom Tile */}
        <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[#374151] text-[13px] font-medium">Launcher icon</label>
              <span className="text-[11px] text-[#9CA3AF]">Presets or custom SVG/PNG</span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {PRESET_ICONS.map((item) => {
                const isSelected =
                  launcher.icon.type === "preset" &&
                  launcher.icon.preset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      updateLauncher("icon", {
                        type: "preset",
                        preset: item.id,
                        customUrl: launcher.icon.customUrl,
                      })
                    }
                    className={cn(
                      "flex flex-col items-center justify-center gap-1 h-14 rounded-lg border transition-all cursor-pointer select-none",
                      isSelected
                        ? "border-[#111827] bg-[#111827] text-white shadow-xs"
                        : "border-[#E5E7EB] bg-white text-[#4B5563] hover:border-slate-300 hover:bg-[#F9FAFB]"
                    )}
                    title={item.label}
                  >
                    {item.icon}
                    <span className="text-[10px] font-medium">{item.label}</span>
                  </button>
                );
              })}

              {/* Upload Custom Icon Tile */}
              {launcher.icon.type === "custom" && launcher.icon.customUrl ? (
                <div className="relative group flex flex-col items-center justify-center h-14 rounded-lg border border-[#111827] bg-[#111827] text-white p-1">
                  <img
                    src={launcher.icon.customUrl}
                    alt="Custom icon"
                    className="h-6 w-6 object-contain invert"
                  />
                  <span className="text-[9px] font-medium truncate max-w-full">
                    Custom
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateLauncher("icon", {
                        type: "preset",
                        preset: "chat",
                        customUrl: null,
                      })
                    }
                    className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Remove custom icon"
                    aria-label="Remove custom icon"
                  >
                    <Trash2 className="h-2.5 w-2.5" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center gap-1 h-14 rounded-lg border border-dashed border-[#CBD5E1] bg-white text-[#6B7280] hover:border-slate-400 hover:bg-[#F9FAFB] cursor-pointer transition-all">
                  <Upload className="h-4 w-4" />
                  <span className="text-[10px] font-medium">Custom</span>
                  <input
                    type="file"
                    accept="image/svg+xml,image/png"
                    className="hidden"
                    onChange={handleCustomIconUpload}
                  />
                </label>
              )}
            </div>

            {customIconError && (
              <p className="text-[11px] text-rose-500 font-medium">
                {customIconError}
              </p>
            )}
          </div>

          {/* 3. Shape & Size */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#F0F1F3]">
            <div className="space-y-1.5">
              <label className="text-[#374151] text-[13px] font-medium block">
                Shape
              </label>
              <SegmentedControl<LauncherShape>
                value={launcher.shape}
                onChange={(val) => updateLauncher("shape", val)}
                options={[
                  { value: "circle", label: "Circle" },
                  { value: "rounded", label: "Rounded" },
                  { value: "pill", label: "Pill" },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#374151] text-[13px] font-medium block">
                Size
              </label>
              <SegmentedControl<LauncherSize>
                value={launcher.size}
                onChange={(val) => updateLauncher("size", val)}
                options={[
                  { value: "small", label: "Small" },
                  { value: "medium", label: "Medium" },
                  { value: "large", label: "Large" },
                ]}
              />
            </div>
          </div>

          {/* 4. Swatches with Reset */}
          <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
            <ColorSwatchInput
              label="Launcher background"
              color={launcher.backgroundColor}
              defaultColor={DEFAULT_LAUNCHER_CONFIG.backgroundColor}
              onChange={(c) => updateLauncher("backgroundColor", c)}
            />

            <ColorSwatchInput
              label="Icon color"
              color={launcher.iconColor}
              defaultColor={DEFAULT_LAUNCHER_CONFIG.iconColor}
              onChange={(c) => updateLauncher("iconColor", c)}
              presets={["#FFFFFF", "#F8FAFC", "#111827", "#673DE6", "#2563EB", "#10B981"]}
            />
          </div>

          {/* 5. Position & Numeric Offsets (0-200 px) */}
          <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
            <div className="space-y-1.5">
              <label className="text-[#374151] text-[13px] font-medium block">
                Position
              </label>
              <SegmentedControl<LauncherPosition>
                value={launcher.position}
                onChange={(val) => updateLauncher("position", val)}
                options={[
                  { value: "bottom-right", label: "Bottom-Right" },
                  { value: "bottom-left", label: "Bottom-Left" },
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Offset X</span>
                  <span className="font-mono">{launcher.offset.x}px</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={200}
                    value={launcher.offset.x}
                    aria-label="Offset X slider"
                    onChange={(e) =>
                      updateLauncher("offset", {
                        ...launcher.offset,
                        x: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="w-full accent-[#111827] cursor-pointer"
                  />
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={launcher.offset.x}
                    aria-label="Offset X value"
                    onChange={(e) =>
                      updateLauncher("offset", {
                        ...launcher.offset,
                        x: Math.max(0, Math.min(200, parseInt(e.target.value, 10) || 0)),
                      })
                    }
                    className="w-14 h-7 text-xs font-mono text-center border border-[#E5E7EB] rounded-[5px]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[#4B5563]">
                  <span>Offset Y</span>
                  <span className="font-mono">{launcher.offset.y}px</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={200}
                    value={launcher.offset.y}
                    aria-label="Offset Y slider"
                    onChange={(e) =>
                      updateLauncher("offset", {
                        ...launcher.offset,
                        y: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="w-full accent-[#111827] cursor-pointer"
                  />
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={launcher.offset.y}
                    aria-label="Offset Y value"
                    onChange={(e) =>
                      updateLauncher("offset", {
                        ...launcher.offset,
                        y: Math.max(0, Math.min(200, parseInt(e.target.value, 10) || 0)),
                      })
                    }
                    className="w-14 h-7 text-xs font-mono text-center border border-[#E5E7EB] rounded-[5px]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 6. Label Bubble */}
          <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[#374151] text-[13px] font-medium block">
                  Label bubble
                </span>
                <span className="text-[11px] text-[#9CA3AF]">
                  Proactive greeting message next to launcher
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-label="Label bubble"
                aria-checked={launcher.label.enabled}
                onClick={() => {
                  const nextEnabled = !launcher.label.enabled;
                  onChange({
                    ...launcher,
                    label: {
                      ...launcher.label,
                      enabled: nextEnabled,
                    },
                    ...(nextEnabled
                      ? {
                          badge: {
                            ...launcher.badge,
                            enabled: false,
                          },
                        }
                      : {}),
                  });
                }}
                className={cn(
                  "relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
                  launcher.label.enabled ? "bg-[#111827]" : "bg-[#E5E7EB]"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                    launcher.label.enabled ? "translate-x-[18px]" : "translate-x-[2px]"
                  )}
                />
              </button>
            </div>

            {launcher.label.enabled && (
              <div className="space-y-2.5 p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] animate-in fade-in duration-100">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-[#4B5563]">
                      Message text
                    </label>
                    <span
                      className={cn(
                        "text-[10px] font-mono",
                        launcher.label.text.length > 40
                          ? "text-rose-500 font-bold"
                          : "text-[#9CA3AF]"
                      )}
                    >
                      {launcher.label.text.length}/40
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={40}
                    value={launcher.label.text}
                    onChange={(e) =>
                      updateLauncher("label", {
                        ...launcher.label,
                        text: e.target.value.slice(0, 40),
                      })
                    }
                    placeholder="Need help?"
                    className="w-full h-8 bg-white border border-[#E5E7EB] rounded-[6px] px-2.5 text-xs text-[#1F1F1F] focus:outline-none focus:border-slate-400"
                  />
                </div>

                {/* Delay Slider */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-[#4B5563]">
                    <span>Show after delay</span>
                    <span className="font-mono">
                      {launcher.label.showAfterSeconds}s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={30}
                    value={launcher.label.showAfterSeconds}
                    onChange={(e) =>
                      updateLauncher("label", {
                        ...launcher.label,
                        showAfterSeconds: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="w-full accent-[#111827] cursor-pointer"
                  />
                </div>

                {/* Dismissible Checkbox */}
                <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={launcher.label.dismissible}
                    onChange={(e) =>
                      updateLauncher("label", {
                        ...launcher.label,
                        dismissible: e.target.checked,
                      })
                    }
                    className="rounded border-[#D1D5DB] text-[#111827] focus:ring-[#111827] h-4 w-4"
                  />
                  <span className="text-xs text-[#374151]">
                    Allow users to dismiss the bubble (× icon)
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* 7. Unread Badge */}
          <div className="space-y-2 pt-2 border-t border-[#F0F1F3]">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[#374151] text-[13px] font-medium block">
                  Notification badge
                </span>
                <span className="text-[11px] text-[#9CA3AF]">
                  Show unread indicator dot or count
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-label="Notification badge"
                aria-checked={launcher.badge.enabled}
                onClick={() => {
                  const nextEnabled = !launcher.badge.enabled;
                  onChange({
                    ...launcher,
                    badge: {
                      ...launcher.badge,
                      enabled: nextEnabled,
                    },
                    ...(nextEnabled
                      ? {
                          label: {
                            ...launcher.label,
                            enabled: false,
                          },
                        }
                      : {}),
                  });
                }}
                className={cn(
                  "relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
                  launcher.badge.enabled ? "bg-[#111827]" : "bg-[#E5E7EB]"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                    launcher.badge.enabled ? "translate-x-[18px]" : "translate-x-[2px]"
                  )}
                />
              </button>
            </div>

            {launcher.badge.enabled && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] animate-in fade-in duration-100">
                <span className="text-xs text-[#4B5563]">Badge count</span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={launcher.badge.count}
                  aria-label="Badge count"
                  onChange={(e) =>
                    updateLauncher("badge", {
                      ...launcher.badge,
                      count: Math.max(1, parseInt(e.target.value, 10) || 1),
                    })
                  }
                  className="w-16 h-7 text-xs font-mono text-center bg-white border border-[#E5E7EB] rounded-[5px]"
                />
              </div>
            )}
          </div>

          {/* 8. Animations: Attention & Open */}
          <div className="space-y-3 pt-2 border-t border-[#F0F1F3]">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[#374151] text-[13px] font-medium">
                  Attention animation
                </label>
                <span className="text-[10px] text-[#9CA3AF]">
                  Respects reduced-motion
                </span>
              </div>
              <SegmentedControl<LauncherAttention>
                value={launcher.attention}
                onChange={(val) => updateLauncher("attention", val)}
                options={[
                  { value: "none", label: "None" },
                  { value: "pulse", label: "Pulse" },
                  { value: "bounce", label: "Bounce" },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[#374151] text-[13px] font-medium block">
                Open animation
              </label>
              <SegmentedControl<LauncherOpenAnimation>
                value={launcher.openAnimation}
                onChange={(val) => updateLauncher("openAnimation", val)}
                options={[
                  { value: "scale", label: "Scale" },
                  { value: "slide", label: "Slide" },
                  { value: "fade", label: "Fade" },
                ]}
              />
            </div>
          </div>

          {/* 9. Auto-Open */}
          <div className="space-y-2.5 pt-2 border-t border-[#F0F1F3]">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[#374151] text-[13px] font-medium block">
                  Auto-open chat
                </span>
                <span className="text-[11px] text-[#9CA3AF]">
                  Open chat automatically after visitor arrives
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-label="Auto-open chat"
                aria-checked={launcher.autoOpen.enabled}
                onClick={() =>
                  updateLauncher("autoOpen", {
                    ...launcher.autoOpen,
                    enabled: !launcher.autoOpen.enabled,
                  })
                }
                className={cn(
                  "relative inline-flex h-[20px] w-[36px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
                  launcher.autoOpen.enabled ? "bg-[#111827]" : "bg-[#E5E7EB]"
                )}
              >
                <span
                  className={cn(
                    "pointer-events-none inline-block h-[16px] w-[16px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
                    launcher.autoOpen.enabled ? "translate-x-[18px]" : "translate-x-[2px]"
                  )}
                />
              </button>
            </div>

            {launcher.autoOpen.enabled && (
              <div className="space-y-2.5 p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] animate-in fade-in duration-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#4B5563]">Delay in seconds</span>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={launcher.autoOpen.afterSeconds}
                    onChange={(e) =>
                      updateLauncher("autoOpen", {
                        ...launcher.autoOpen,
                        afterSeconds: Math.max(1, parseInt(e.target.value, 10) || 1),
                      })
                    }
                    className="w-16 h-7 text-xs font-mono text-center bg-white border border-[#E5E7EB] rounded-[5px]"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={launcher.autoOpen.oncePerSession}
                    onChange={(e) =>
                      updateLauncher("autoOpen", {
                        ...launcher.autoOpen,
                        oncePerSession: e.target.checked,
                      })
                    }
                    className="rounded border-[#D1D5DB] text-[#111827] focus:ring-[#111827] h-4 w-4"
                  />
                  <span className="text-xs text-[#374151]">
                    Trigger only once per session (sessionStorage)
                  </span>
                </label>
              </div>
            )}
          </div>
        </div>

      {/* Reset Confirmation Dialog */}
      <Dialog open={isResetConfirmOpen} onOpenChange={setIsResetConfirmOpen}>
        <DialogContent className="sm:max-w-[420px] bg-white rounded-2xl p-6 shadow-2xl border border-slate-200 text-[#1F1F1F]">
          <DialogHeader className="text-left space-y-1.5">
            <DialogTitle className="text-[17px] font-semibold text-[#1F1F1F] tracking-tight">
              Reset Launcher Customization?
            </DialogTitle>
            <DialogDescription className="text-sm text-[#565C66] leading-relaxed pt-1">
              This will restore all launcher settings (icon, shape, size, colors, position, offsets, and label) to their default values. You can undo this action.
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
