"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { BuilderConfig } from "../types";
import { BuilderSwitch, InfoTip } from "./SidebarComponents";

interface SidebarColorSectionProps {
  config: BuilderConfig;
  onChange: <K extends keyof BuilderConfig>(key: K, value: BuilderConfig[K]) => void;
}

export function SidebarColorSection({ config, onChange }: SidebarColorSectionProps) {

  return (
    <div className="p-4 space-y-4">


      {/* Tinted grayscale */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div
            onClick={() => {
              const nextVal = !config.tintedGrayscale;
              onChange("tintedGrayscale", nextVal);
              if (nextVal) onChange("customSurfaceColors", false);
            }}
            className="flex items-center cursor-pointer hover:text-[#1F1F1F] transition-colors"
          >
            <span className="text-[#374151] text-[13px]">Tinted grayscale</span>
            <InfoTip text="Subtly tint gray background surfaces with accent hue." />
          </div>
          <BuilderSwitch
            checked={config.tintedGrayscale}
            onCheckedChange={(val) => {
              onChange("tintedGrayscale", val);
              if (val) onChange("customSurfaceColors", false);
            }}
          />
        </div>

        {config.tintedGrayscale && (
          <div className="space-y-3 pt-1 pl-0.5">
            {/* Hue with Rainbow Slider */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#565C66] text-[13px] shrink-0 w-12">Hue</span>
              <div className="flex-1 flex items-center gap-2.5">
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={config.tintedGrayscaleHue ?? 75}
                  onChange={(e) => onChange("tintedGrayscaleHue", Number(e.target.value))}
                  style={{
                    background:
                      "linear-gradient(to right, #ff0000 0%, #ffa500 17%, #ffff00 33%, #00ff00 50%, #00ffff 67%, #0000ff 83%, #ff00ff 100%)",
                  }}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer accent-white"
                />
                <span className="text-xs text-[#565C66] font-mono shrink-0 w-8 text-right">
                  {config.tintedGrayscaleHue ?? 75}°
                </span>
              </div>
            </div>

            {/* Tint Slider */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#565C66] text-[13px] shrink-0 w-12">Tint</span>
              <div className="flex-1 flex items-center gap-2.5">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={config.tintedGrayscaleTint ?? 0}
                  onChange={(e) => onChange("tintedGrayscaleTint", Number(e.target.value))}
                  className="w-full h-1.5 bg-[#E5E7EB] rounded-full appearance-none cursor-pointer accent-[#1F1F1F]"
                />
                <span className="text-xs text-[#565C66] font-mono shrink-0 w-8 text-right">
                  {config.tintedGrayscaleTint ?? 0}
                </span>
              </div>
            </div>

            {/* Shade Slider */}
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#565C66] text-[13px] shrink-0 w-12">Shade</span>
              <div className="flex-1 flex items-center gap-2.5">
                <input
                  type="range"
                  min="-100"
                  max="100"
                  value={config.tintedGrayscaleShade ?? 0}
                  onChange={(e) => onChange("tintedGrayscaleShade", Number(e.target.value))}
                  className="w-full h-1.5 bg-[#E5E7EB] rounded-full appearance-none cursor-pointer accent-[#1F1F1F]"
                />
                <span className="text-xs text-[#565C66] font-mono shrink-0 w-8 text-right">
                  {config.tintedGrayscaleShade ?? 0}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Custom surface colors */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div
            onClick={() => {
              const nextVal = !config.customSurfaceColors;
              onChange("customSurfaceColors", nextVal);
              if (nextVal) onChange("tintedGrayscale", false);
            }}
            className="flex items-center cursor-pointer hover:text-[#1F1F1F] transition-colors"
          >
            <span className="text-[#374151] text-[13px]">Custom surface colors</span>
            <InfoTip text="Configure surface and background colors individually." />
          </div>
          <BuilderSwitch
            checked={config.customSurfaceColors}
            onCheckedChange={(val) => {
              onChange("customSurfaceColors", val);
              if (val) onChange("tintedGrayscale", false);
            }}
          />
        </div>

        {config.customSurfaceColors && (
          <div className="space-y-3 pt-2 border-t border-[#F1F3F5] mt-2">
            {/* Background Type (Solid vs Gradient) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[#565C66] text-[13px]">Background type</span>
                <div className="grid grid-cols-2 gap-1 p-0.5 bg-[#F3F4F6] rounded-lg text-xs font-medium w-[150px]">
                  {[
                    { value: "solid", label: "Solid" },
                    { value: "gradient", label: "Gradient" },
                  ].map(({ value, label }) => {
                    const isSelected = (config.surfaceBgType || "solid") === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => onChange("surfaceBgType", value as "solid" | "gradient")}
                        className={cn(
                          "py-1 rounded-[5px] text-center transition-all cursor-pointer text-[11.5px]",
                          isSelected
                            ? "bg-white text-[#1F1F1F] font-semibold shadow-xs"
                            : "text-[#6B7280] hover:text-[#1F1F1F]"
                        )}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Solid Background Controls */}
            {config.surfaceBgType !== "gradient" && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#565C66] text-[13px]">Surface background</span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="color"
                      value={config.surfaceBgColor || "#ffffff"}
                      onChange={(e) => onChange("surfaceBgColor", e.target.value)}
                      className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                      title="Pick surface background color"
                    />
                    <div
                      style={{ backgroundColor: config.surfaceBgColor || "#ffffff" }}
                      className="w-[24px] h-[24px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
                    />
                  </div>

                  <input
                    type="text"
                    value={config.surfaceBgColor}
                    onChange={(e) => onChange("surfaceBgColor", e.target.value)}
                    placeholder="#ffffff"
                    className="w-[100px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                  />
                </div>
              </div>
            )}

            {/* Gradient Background Controls */}
            {config.surfaceBgType === "gradient" && (
              <div className="space-y-2.5 p-2.5 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB]">
                {/* Gradient from */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#565C66] text-[12px]">Gradient from</span>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <input
                        type="color"
                        value={config.surfaceBgGradient?.from || "#ffffff"}
                        onChange={(e) =>
                          onChange("surfaceBgGradient", {
                            from: e.target.value,
                            to: config.surfaceBgGradient?.to || "#f3f4f6",
                            angle: config.surfaceBgGradient?.angle ?? 135,
                          })
                        }
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                        title="Pick gradient from color"
                      />
                      <div
                        style={{ backgroundColor: config.surfaceBgGradient?.from || "#ffffff" }}
                        className="w-[24px] h-[24px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
                      />
                    </div>

                    <input
                      type="text"
                      value={config.surfaceBgGradient?.from || "#ffffff"}
                      onChange={(e) =>
                        onChange("surfaceBgGradient", {
                          from: e.target.value,
                          to: config.surfaceBgGradient?.to || "#f3f4f6",
                          angle: config.surfaceBgGradient?.angle ?? 135,
                        })
                      }
                      placeholder="#ffffff"
                      className="w-[100px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                    />
                  </div>
                </div>

                {/* Gradient to */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#565C66] text-[12px]">Gradient to</span>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <input
                        type="color"
                        value={config.surfaceBgGradient?.to || "#f3f4f6"}
                        onChange={(e) =>
                          onChange("surfaceBgGradient", {
                            from: config.surfaceBgGradient?.from || "#ffffff",
                            to: e.target.value,
                            angle: config.surfaceBgGradient?.angle ?? 135,
                          })
                        }
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                        title="Pick gradient to color"
                      />
                      <div
                        style={{ backgroundColor: config.surfaceBgGradient?.to || "#f3f4f6" }}
                        className="w-[24px] h-[24px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
                      />
                    </div>

                    <input
                      type="text"
                      value={config.surfaceBgGradient?.to || "#f3f4f6"}
                      onChange={(e) =>
                        onChange("surfaceBgGradient", {
                          from: config.surfaceBgGradient?.from || "#ffffff",
                          to: e.target.value,
                          angle: config.surfaceBgGradient?.angle ?? 135,
                        })
                      }
                      placeholder="#f3f4f6"
                      className="w-[100px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                    />
                  </div>
                </div>

                {/* Angle slider */}
                <div className="space-y-1 pt-1">
                  <div className="flex items-center justify-between text-xs text-[#4B5563]">
                    <span>Angle</span>
                    <span className="font-mono">{config.surfaceBgGradient?.angle ?? 135}°</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={360}
                    value={config.surfaceBgGradient?.angle ?? 135}
                    onChange={(e) =>
                      onChange("surfaceBgGradient", {
                        from: config.surfaceBgGradient?.from || "#ffffff",
                        to: config.surfaceBgGradient?.to || "#f3f4f6",
                        angle: parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full accent-[#111827] cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Surface foreground (assistant bubble / cards) */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#F1F3F5]">
              <span className="text-[#565C66] text-[13px]">Surface foreground</span>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="color"
                    value={config.surfaceFgColor || "#ffffff"}
                    onChange={(e) => onChange("surfaceFgColor", e.target.value)}
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer z-10"
                    title="Pick surface foreground color"
                  />
                  <div
                    style={{ backgroundColor: config.surfaceFgColor || "#ffffff" }}
                    className="w-[24px] h-[24px] rounded-[5px] border border-[#CBD5E1] shadow-2xs cursor-pointer"
                  />
                </div>

                <input
                  type="text"
                  value={config.surfaceFgColor}
                  onChange={(e) => onChange("surfaceFgColor", e.target.value)}
                  placeholder="#ffffff"
                  className="w-[100px] h-[28px] bg-white border border-[#E5E7EB] rounded-[6px] px-2 text-xs font-mono text-[#1F1F1F] focus:outline-none focus:border-slate-400 shadow-2xs"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
