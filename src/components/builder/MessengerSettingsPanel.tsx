"use client";

import React, { useState } from "react";
import {
  ChevronUp,
  ChevronDown,
  Plus,
  Trash2,
  Upload,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_MESSENGER_CONFIG,
  MessengerBlockConfig,
  MessengerBlockType,
  MessengerConfig,
  MessengerNewsItem,
  MessengerTabId,
} from "./types";
import { validateImageFile } from "./schema";
import { AccordionSection, BuilderDropdown } from "./sidebar/SidebarComponents";
import { CHATKIT_TOKENS } from "./theme";

let uidCounter = 1;
const nextUid = (prefix: string) => `${prefix}-${uidCounter++}`;

interface MessengerSettingsPanelProps {
  messenger: MessengerConfig;
  onChange: (next: MessengerConfig) => void;
  onResetMessenger: () => void;
}

const BLOCK_TYPE_LABELS: Record<MessengerBlockType, string> = {
  askCard: "Ask card",
  imageCard: "Image card",
  linkList: "Link list",
  newsFeed: "News feed",
};

function ImageField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null | undefined;
  onChange: (val: string | null) => void;
}) {
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validation = validateImageFile(file, 2 * 1024 * 1024, [
      "image/png",
      "image/svg+xml",
      "image/jpeg",
      "image/jpg",
      "image/webp",
    ]);
    if (!validation.valid) {
      setError(validation.error || "Invalid image");
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      onChange((ev.target?.result as string) || null);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-1.5">
      <span className="text-[#565C66] text-[12.5px] block">{label}</span>
      <div className="flex items-center gap-2">
        {value ? (
          <img
            src={value}
            alt={label}
            className="w-9 h-9 rounded-md object-cover border border-[#E5E7EB] shrink-0 bg-[#F9FAFB]"
          />
        ) : null}
        <input
          type="url"
          value={value || ""}
          onChange={(e) => onChange(e.target.value || null)}
          placeholder="Paste image URL..."
          className="flex-1 min-w-0 bg-white rounded-[6px] px-2.5 py-1 text-xs text-[#1F1F1F] border border-[#E5E7EB] focus:outline-none placeholder:text-[#9CA3AF]"
        />
        <label
          className="h-[28px] px-2 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-[11px] font-medium text-[#374151] flex items-center gap-1 cursor-pointer shrink-0"
          title="Upload image"
        >
          <Upload className="w-3 h-3" />
          <span>Upload</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            className="hidden"
            onChange={handleFile}
          />
        </label>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label={`Remove ${label}`}
            title={`Remove ${label}`}
            className="w-7 h-7 rounded-[6px] border border-[#E5E7EB] bg-white hover:bg-rose-50 text-[#6B7280] hover:text-rose-600 flex items-center justify-center cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {error && <p className="text-[11px] text-rose-600">{error}</p>}
    </div>
  );
}

function ColorRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[#565C66] text-[12.5px]">{label}</span>
      <div className="flex items-center gap-1.5">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#111827"}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="w-6 h-6 rounded border border-[#E5E7EB] cursor-pointer bg-transparent p-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-[82px] bg-white rounded-[6px] px-2 py-1 text-xs font-mono text-[#1F1F1F] border border-[#E5E7EB] focus:outline-none"
        />
      </div>
    </div>
  );
}

function SwitchToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-[18px] w-[32px] shrink-0 cursor-pointer rounded-full transition-colors duration-150 ease-in-out focus:outline-none",
        checked ? "bg-[#111827]" : "bg-[#E5E7EB]"
      )}
    >
      <span
        className={cn(
          "pointer-events-none inline-block h-[14px] w-[14px] transform rounded-full bg-white shadow-xs ring-0 transition duration-150 ease-in-out mt-[2px]",
          checked ? "translate-x-[16px]" : "translate-x-[2px]"
        )}
      />
    </button>
  );
}

export function MessengerSettingsPanel({
  messenger,
  onChange,
  onResetMessenger,
}: MessengerSettingsPanelProps) {
  const [openSections, setOpenSections] = useState({
    hero: true,
    blocks: false,
    tabs: false,
    news: false,
    tabBar: false,
  });
  const [expandedBlockId, setExpandedBlockId] = useState<string | null>(null);
  const [expandedNewsId, setExpandedNewsId] = useState<string | null>(null);
  const [isAddBlockOpen, setIsAddBlockOpen] = useState(false);

  const shadowXs = { boxShadow: CHATKIT_TOKENS.shadows.xs };

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hero = messenger.home.hero;
  const blocks = [...messenger.home.blocks].sort((a, b) => a.order - b.order);
  const tabs = [...messenger.tabs].sort((a, b) => a.order - b.order);
  const newsItems = messenger.news.items;

  const updateHero = (patch: Partial<typeof hero>) => {
    onChange({
      ...messenger,
      home: {
        ...messenger.home,
        hero: { ...hero, ...patch },
      },
    });
  };

  const updateBlocks = (nextBlocks: MessengerBlockConfig[]) => {
    onChange({
      ...messenger,
      home: {
        ...messenger.home,
        blocks: nextBlocks.map((b, i) => ({ ...b, order: i })),
      },
    });
  };

  const handleAddBlock = (type: MessengerBlockType) => {
    const id = nextUid("block");
    const defaultConfigs: Record<MessengerBlockType, MessengerBlockConfig["config"]> = {
      askCard: {
        title: "Send us a message",
        subtitle: "We typically reply in a few moments",
      },
      imageCard: {
        title: "Featured guide",
        image: null,
        url: "https://example.com",
      },
      linkList: {
        title: "Quick links",
        links: [{ id: nextUid("link"), label: "Documentation", url: "https://example.com" }],
      },
      newsFeed: {
        title: "Latest updates",
        maxItems: 2,
      },
    };
    const newBlock: MessengerBlockConfig = {
      id,
      type,
      enabled: true,
      order: blocks.length,
      config: defaultConfigs[type],
    };
    updateBlocks([...blocks, newBlock]);
    setExpandedBlockId(id);
    setIsAddBlockOpen(false);
  };

  const moveBlock = (index: number, dir: "up" | "down") => {
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    updateBlocks(copy);
  };

  const moveTab = (index: number, dir: "up" | "down") => {
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= tabs.length) return;
    const copy = [...tabs];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange({
      ...messenger,
      tabs: copy.map((t, i) => ({ ...t, order: i })),
    });
  };

  const moveNews = (index: number, dir: "up" | "down") => {
    const target = dir === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= newsItems.length) return;
    const copy = [...newsItems];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange({ ...messenger, news: { items: copy } });
  };

  const handleAddNews = () => {
    const item: MessengerNewsItem = {
      id: `news-${Date.now()}`,
      title: "New announcement",
      description: "Share product updates or announcements here.",
      image: null,
      url: "https://example.com",
      date: new Date().toISOString().slice(0, 10),
    };
    onChange({
      ...messenger,
      news: { items: [item, ...newsItems] },
    });
    setExpandedNewsId(item.id);
  };

  return (
    <>
      {/* 1. Home banner */}
      <AccordionSection
        title="Home banner"
        isOpen={openSections.hero}
        onToggle={() => toggleSection("hero")}
        infoTip="Customize the hero banner at the top of the Messenger home tab."
      >
        <div className="space-y-3">
          <ImageField
            label="Hero logo"
            value={hero.logo}
            onChange={(logo) => updateHero({ logo })}
          />

          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[12.5px]">Background</span>
            <BuilderDropdown
              value={hero.background.type}
              options={["solid", "gradient", "image"]}
              onChange={(val) =>
                updateHero({
                  background: {
                    ...hero.background,
                    type: val as "solid" | "gradient" | "image",
                  },
                })
              }
              minWidth="120px"
            />
          </div>

          {hero.background.type === "solid" && (
            <ColorRow
              label="Background color"
              value={hero.background.color || hero.background.from}
              onChange={(color) =>
                updateHero({ background: { ...hero.background, color } })
              }
            />
          )}

          {hero.background.type === "gradient" && (
            <div className="space-y-2">
              <ColorRow
                label="Gradient from"
                value={hero.background.from}
                onChange={(from) =>
                  updateHero({ background: { ...hero.background, from } })
                }
              />
              <ColorRow
                label="Gradient to"
                value={hero.background.to}
                onChange={(to) =>
                  updateHero({ background: { ...hero.background, to } })
                }
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#565C66] text-[12.5px]">Angle ({hero.background.angle}°)</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  value={hero.background.angle}
                  onChange={(e) =>
                    updateHero({
                      background: {
                        ...hero.background,
                        angle: Number(e.target.value),
                      },
                    })
                  }
                  className="w-[120px]"
                />
              </div>
            </div>
          )}

          {hero.background.type === "image" && (
            <ImageField
              label="Banner image"
              value={hero.background.image}
              onChange={(image) =>
                updateHero({ background: { ...hero.background, image } })
              }
            />
          )}

          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[12.5px]">Dark contrast overlay</span>
            <SwitchToggle
              checked={Boolean(hero.darkOverlay)}
              onChange={(darkOverlay) => updateHero({ darkOverlay })}
              label="Dark contrast overlay"
            />
          </div>

          <ColorRow
            label="Text color"
            value={hero.textColor}
            onChange={(textColor) => updateHero({ textColor })}
          />

          <div className="space-y-1">
            <span className="text-[#565C66] text-[12.5px] block">Greeting</span>
            <input
              type="text"
              value={hero.greeting}
              onChange={(e) => updateHero({ greeting: e.target.value })}
              style={shadowXs}
              className="w-full bg-white rounded-[6px] px-2.5 py-1.5 text-xs text-[#1F1F1F] border border-[#E5E7EB] focus:outline-none"
              placeholder="Hi there 👋"
            />
          </div>

          <div className="space-y-1">
            <span className="text-[#565C66] text-[12.5px] block">Title</span>
            <input
              type="text"
              value={hero.title}
              onChange={(e) => updateHero({ title: e.target.value })}
              style={shadowXs}
              className="w-full bg-white rounded-[6px] px-2.5 py-1.5 text-xs text-[#1F1F1F] border border-[#E5E7EB] focus:outline-none"
              placeholder="How can we help?"
            />
          </div>
        </div>
      </AccordionSection>

      {/* 2. Home blocks */}
      <AccordionSection
        title="Home blocks"
        isOpen={openSections.blocks}
        onToggle={() => toggleSection("blocks")}
        infoTip="Reorder, toggle, and customize cards shown on the Messenger home tab."
      >
        <div className="space-y-2">
          <div className="space-y-1.5" role="list">
            {blocks.map((block, index) => {
              const isExpandedBlock = expandedBlockId === block.id;
              return (
                <div
                  key={block.id}
                  role="listitem"
                  className="rounded-lg bg-white border border-[#E5E7EB] shadow-2xs overflow-hidden"
                >
                  <div className="flex items-center justify-between p-2 gap-2">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      <div className="flex flex-col gap-0.5 shrink-0">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => moveBlock(index, "up")}
                          className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          aria-label={`Move ${BLOCK_TYPE_LABELS[block.type]} up`}
                        >
                          <ChevronUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={index === blocks.length - 1}
                          onClick={() => moveBlock(index, "down")}
                          className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                          aria-label={`Move ${BLOCK_TYPE_LABELS[block.type]} down`}
                        >
                          <ChevronDown className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedBlockId(isExpandedBlock ? null : block.id)
                        }
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <span className="text-xs font-medium text-[#1F1F1F] block truncate">
                          {block.config.title || BLOCK_TYPE_LABELS[block.type]}
                        </span>
                        <span className="text-[10.5px] text-[#6B7280] block">
                          {BLOCK_TYPE_LABELS[block.type]}
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          updateBlocks(blocks.filter((b) => b.id !== block.id))
                        }
                        aria-label={`Delete ${BLOCK_TYPE_LABELS[block.type]}`}
                        className="p-1 rounded text-[#9CA3AF] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <SwitchToggle
                        checked={block.enabled}
                        onChange={(enabled) =>
                          updateBlocks(
                            blocks.map((b) =>
                              b.id === block.id ? { ...b, enabled } : b
                            )
                          )
                        }
                        label={`Toggle ${BLOCK_TYPE_LABELS[block.type]}`}
                      />
                    </div>
                  </div>

                  {isExpandedBlock && (
                    <div className="p-2.5 pt-2 border-t border-[#F0F1F3] bg-[#FAFAFB] space-y-2">
                      <div className="space-y-1">
                        <span className="text-[#565C66] text-[11.5px] block">Title</span>
                        <input
                          type="text"
                          value={block.config.title || ""}
                          onChange={(e) =>
                            updateBlocks(
                              blocks.map((b) =>
                                b.id === block.id
                                  ? { ...b, config: { ...b.config, title: e.target.value } }
                                  : b
                              )
                            )
                          }
                          className="w-full bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                        />
                      </div>

                      {block.type === "askCard" && (
                        <>
                          <div className="space-y-1">
                            <span className="text-[#565C66] text-[11.5px] block">Subtitle</span>
                            <input
                              type="text"
                              value={block.config.subtitle || ""}
                              onChange={(e) =>
                                updateBlocks(
                                  blocks.map((b) =>
                                    b.id === block.id
                                      ? { ...b, config: { ...b.config, subtitle: e.target.value } }
                                      : b
                                  )
                                )
                              }
                              className="w-full bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                            />
                          </div>
                          <ColorRow
                            label="Title color"
                            value={block.config.titleColor || "#111827"}
                            onChange={(titleColor) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, titleColor } }
                                    : b
                                )
                              )
                            }
                          />
                          <ColorRow
                            label="Subtitle color"
                            value={block.config.subtitleColor || "#6B7280"}
                            onChange={(subtitleColor) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, subtitleColor } }
                                    : b
                                )
                              )
                            }
                          />
                          <ColorRow
                            label="Arrow button color"
                            value={block.config.buttonColor || "#4F46E5"}
                            onChange={(buttonColor) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, buttonColor } }
                                    : b
                                )
                              )
                            }
                          />
                        </>
                      )}

                      {block.type === "imageCard" && (
                        <>
                          <ImageField
                            label="Card image"
                            value={block.config.image}
                            onChange={(image) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, image } }
                                    : b
                                )
                              )
                            }
                          />
                          <div className="space-y-1">
                            <span className="text-[#565C66] text-[11.5px] block">Link URL</span>
                            <input
                              type="url"
                              value={block.config.url || ""}
                              onChange={(e) =>
                                updateBlocks(
                                  blocks.map((b) =>
                                    b.id === block.id
                                      ? { ...b, config: { ...b.config, url: e.target.value } }
                                      : b
                                  )
                                )
                              }
                              placeholder="https://..."
                              className="w-full bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                            />
                          </div>
                        </>
                      )}

                      {block.type === "linkList" && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[#565C66] text-[11.5px]">Links</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateBlocks(
                                  blocks.map((b) =>
                                    b.id === block.id
                                      ? {
                                          ...b,
                                          config: {
                                            ...b.config,
                                            links: [
                                              ...(b.config.links || []),
                                              {
                                                id: `link-${Date.now()}`,
                                                label: "New link",
                                                url: "https://example.com",
                                              },
                                            ],
                                          },
                                        }
                                      : b
                                  )
                                )
                              }
                              className="text-[11px] font-medium text-[#111827] hover:underline flex items-center gap-0.5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" /> Add link
                            </button>
                          </div>
                          {(block.config.links || []).map((lnk) => (
                            <div key={lnk.id} className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={lnk.label}
                                placeholder="Label"
                                onChange={(e) =>
                                  updateBlocks(
                                    blocks.map((b) =>
                                      b.id === block.id
                                        ? {
                                            ...b,
                                            config: {
                                              ...b.config,
                                              links: (b.config.links || []).map((l) =>
                                                l.id === lnk.id ? { ...l, label: e.target.value } : l
                                              ),
                                            },
                                          }
                                        : b
                                    )
                                  )
                                }
                                className="w-1/2 bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                              />
                              <input
                                type="url"
                                value={lnk.url}
                                placeholder="https://..."
                                onChange={(e) =>
                                  updateBlocks(
                                    blocks.map((b) =>
                                      b.id === block.id
                                        ? {
                                            ...b,
                                            config: {
                                              ...b.config,
                                              links: (b.config.links || []).map((l) =>
                                                l.id === lnk.id ? { ...l, url: e.target.value } : l
                                              ),
                                            },
                                          }
                                        : b
                                    )
                                  )
                                }
                                className="w-1/2 bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  updateBlocks(
                                    blocks.map((b) =>
                                      b.id === block.id
                                        ? {
                                            ...b,
                                            config: {
                                              ...b.config,
                                              links: (b.config.links || []).filter(
                                                (l) => l.id !== lnk.id
                                              ),
                                            },
                                          }
                                        : b
                                    )
                                  )
                                }
                                aria-label="Remove link"
                                className="p-1 text-[#9CA3AF] hover:text-rose-600 cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {block.type === "newsFeed" && (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-[#565C66] text-[11.5px]">Max items</span>
                            <input
                              type="number"
                              min={1}
                              max={10}
                              value={block.config.maxItems ?? 2}
                              onChange={(e) =>
                                updateBlocks(
                                  blocks.map((b) =>
                                    b.id === block.id
                                      ? {
                                          ...b,
                                          config: {
                                            ...b.config,
                                            maxItems: Math.max(1, Number(e.target.value) || 2),
                                          },
                                        }
                                      : b
                                  )
                                )
                              }
                              className="w-16 bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                            />
                          </div>
                          <ColorRow
                            label="Title color"
                            value={block.config.titleColor || "#111827"}
                            onChange={(titleColor) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, titleColor } }
                                    : b
                                )
                              )
                            }
                          />
                          <ColorRow
                            label="View all text color"
                            value={block.config.actionColor || "#4F46E5"}
                            onChange={(actionColor) =>
                              updateBlocks(
                                blocks.map((b) =>
                                  b.id === block.id
                                    ? { ...b, config: { ...b.config, actionColor } }
                                    : b
                                )
                              )
                            }
                          />
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsAddBlockOpen((prev) => !prev)}
              style={shadowXs}
              className="w-full h-[32px] rounded-[8px] bg-white border border-[#E5E7EB] text-xs font-medium text-[#1F1F1F] hover:bg-[#F9FAFB] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add block</span>
            </button>

            {isAddBlockOpen && (
              <div className="mt-1.5 p-1 rounded-lg bg-white border border-[#E5E7EB] shadow-md grid grid-cols-2 gap-1">
                {(["askCard", "imageCard", "linkList", "newsFeed"] as MessengerBlockType[]).map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleAddBlock(type)}
                      className="px-2.5 py-1.5 rounded-md text-xs font-medium text-[#1F1F1F] hover:bg-[#F3F4F6] text-left cursor-pointer"
                    >
                      + {BLOCK_TYPE_LABELS[type]}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </AccordionSection>

      {/* 3. Tabs */}
      <AccordionSection
        title="Tabs"
        isOpen={openSections.tabs}
        onToggle={() => toggleSection("tabs")}
        infoTip="Configure visible tabs, order, default tab, and Messages empty state."
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[12.5px]">Default tab</span>
            <BuilderDropdown
              value={messenger.defaultTab}
              options={["home", "messages", "news"]}
              onChange={(val) =>
                onChange({ ...messenger, defaultTab: val as MessengerTabId })
              }
              minWidth="120px"
            />
          </div>

          <div className="space-y-1.5" role="list">
            {tabs.map((tab, index) => (
              <div
                key={tab.id}
                role="listitem"
                className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white border border-[#E5E7EB] shadow-2xs"
              >
                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                  <div className="flex flex-col gap-0.5 shrink-0">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveTab(index, "up")}
                      className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                      aria-label={`Move ${tab.label} tab up`}
                    >
                      <ChevronUp className="h-3 w-3" />
                    </button>
                    <button
                      type="button"
                      disabled={index === tabs.length - 1}
                      onClick={() => moveTab(index, "down")}
                      className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                      aria-label={`Move ${tab.label} tab down`}
                    >
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>

                  <input
                    type="text"
                    value={tab.label}
                    onChange={(e) =>
                      onChange({
                        ...messenger,
                        tabs: tabs.map((t) =>
                          t.id === tab.id ? { ...t, label: e.target.value } : t
                        ),
                      })
                    }
                    className="w-full min-w-0 bg-transparent text-xs font-medium text-[#1F1F1F] focus:outline-none border-b border-transparent focus:border-[#D1D5DB]"
                  />
                </div>

                <SwitchToggle
                  checked={tab.enabled}
                  onChange={(enabled) =>
                    onChange({
                      ...messenger,
                      tabs: tabs.map((t) =>
                        t.id === tab.id ? { ...t, enabled } : t
                      ),
                    })
                  }
                  label={`Toggle ${tab.label} tab`}
                />
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#F0F1F3] space-y-2">
            <span className="text-[11.5px] font-semibold text-[#374151] block">
              Messages tab
            </span>
            <input
              type="text"
              value={messenger.messages.emptyTitle}
              onChange={(e) =>
                onChange({
                  ...messenger,
                  messages: { ...messenger.messages, emptyTitle: e.target.value },
                })
              }
              placeholder="Empty state title"
              className="w-full bg-white rounded-[6px] px-2.5 py-1 text-xs border border-[#E5E7EB]"
            />
            <input
              type="text"
              value={messenger.messages.emptyText}
              onChange={(e) =>
                onChange({
                  ...messenger,
                  messages: { ...messenger.messages, emptyText: e.target.value },
                })
              }
              placeholder="Empty state subtitle"
              className="w-full bg-white rounded-[6px] px-2.5 py-1 text-xs border border-[#E5E7EB]"
            />
            <div className="flex items-center justify-between">
              <span className="text-[#565C66] text-[12.5px]">Show &ldquo;Start new chat&rdquo;</span>
              <SwitchToggle
                checked={messenger.messages.showNewChatButton}
                onChange={(showNewChatButton) =>
                  onChange({
                    ...messenger,
                    messages: { ...messenger.messages, showNewChatButton },
                  })
                }
                label="Show Start new chat button"
              />
            </div>
            {messenger.messages.showNewChatButton && (
              <div className="space-y-2 pt-1">
                <div className="space-y-1">
                  <span className="text-[#565C66] text-[11.5px] block">Button label</span>
                  <input
                    type="text"
                    value={messenger.messages.newChatButtonText ?? "Start new chat"}
                    onChange={(e) =>
                      onChange({
                        ...messenger,
                        messages: { ...messenger.messages, newChatButtonText: e.target.value },
                      })
                    }
                    placeholder="Start new chat"
                    className="w-full bg-white rounded-[6px] px-2.5 py-1 text-xs border border-[#E5E7EB]"
                  />
                </div>
                <ColorRow
                  label="Button background"
                  value={messenger.messages.newChatButtonBgColor || "#4F46E5"}
                  onChange={(newChatButtonBgColor) =>
                    onChange({
                      ...messenger,
                      messages: { ...messenger.messages, newChatButtonBgColor },
                    })
                  }
                />
                <ColorRow
                  label="Button text color"
                  value={messenger.messages.newChatButtonTextColor || "#FFFFFF"}
                  onChange={(newChatButtonTextColor) =>
                    onChange({
                      ...messenger,
                      messages: { ...messenger.messages, newChatButtonTextColor },
                    })
                  }
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#565C66] text-[12.5px]">Button radius</span>
                  <BuilderDropdown
                    value={messenger.messages.newChatButtonRadius || "pill"}
                    options={["pill", "rounded", "square"]}
                    onChange={(val) =>
                      onChange({
                        ...messenger,
                        messages: {
                          ...messenger.messages,
                          newChatButtonRadius: val as "pill" | "rounded" | "square",
                        },
                      })
                    }
                    minWidth="105px"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </AccordionSection>

      {/* 4. News */}
      <AccordionSection
        title="News"
        isOpen={openSections.news}
        onToggle={() => toggleSection("news")}
        infoTip="Manage announcements displayed in the News tab and News feed block."
      >
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleAddNews}
            style={shadowXs}
            className="w-full h-[32px] rounded-[8px] bg-white border border-[#E5E7EB] text-xs font-medium text-[#1F1F1F] hover:bg-[#F9FAFB] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add news item</span>
          </button>

          <div className="space-y-1.5">
            {newsItems.map((item, idx) => {
              const isExpandedItem = expandedNewsId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-lg bg-white border border-[#E5E7EB] overflow-hidden"
                >
                  <div className="flex items-center justify-between p-2 gap-2">
                    <div className="flex items-center gap-1.5 min-w-0 flex-1">
                      <div className="flex flex-col gap-0.5 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveNews(idx, "up")}
                          className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                          aria-label={`Move ${item.title} up`}
                        >
                          <ChevronUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === newsItems.length - 1}
                          onClick={() => moveNews(idx, "down")}
                          className="p-0.5 rounded text-[#9CA3AF] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                          aria-label={`Move ${item.title} down`}
                        >
                          <ChevronDown className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedNewsId(isExpandedItem ? null : item.id)
                        }
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <span className="text-xs font-medium text-[#1F1F1F] block truncate">
                          {item.title || "Untitled news"}
                        </span>
                        {item.date && (
                          <span className="text-[10.5px] text-[#6B7280] block">
                            {item.date}
                          </span>
                        )}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...messenger,
                          news: { items: newsItems.filter((n) => n.id !== item.id) },
                        })
                      }
                      aria-label={`Remove ${item.title}`}
                      className="p-1 text-[#9CA3AF] hover:text-rose-600 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {isExpandedItem && (
                    <div className="p-2.5 pt-2 border-t border-[#F0F1F3] bg-[#FAFAFB] space-y-2">
                      <ImageField
                        label="Cover image"
                        value={item.image}
                        onChange={(image) =>
                          onChange({
                            ...messenger,
                            news: {
                              items: newsItems.map((n) =>
                                n.id === item.id ? { ...n, image } : n
                              ),
                            },
                          })
                        }
                      />
                      <input
                        type="text"
                        value={item.title}
                        placeholder="Title"
                        onChange={(e) =>
                          onChange({
                            ...messenger,
                            news: {
                              items: newsItems.map((n) =>
                                n.id === item.id ? { ...n, title: e.target.value } : n
                              ),
                            },
                          })
                        }
                        className="w-full bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                      />
                      <textarea
                        rows={2}
                        value={item.description}
                        placeholder="Description"
                        onChange={(e) =>
                          onChange({
                            ...messenger,
                            news: {
                              items: newsItems.map((n) =>
                                n.id === item.id ? { ...n, description: e.target.value } : n
                              ),
                            },
                          })
                        }
                        className="w-full bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB] resize-none"
                      />
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="url"
                          value={item.url}
                          placeholder="https://..."
                          onChange={(e) =>
                            onChange({
                              ...messenger,
                              news: {
                                items: newsItems.map((n) =>
                                  n.id === item.id ? { ...n, url: e.target.value } : n
                                ),
                              },
                            })
                          }
                          className="bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                        />
                        <input
                          type="date"
                          value={item.date}
                          onChange={(e) =>
                            onChange({
                              ...messenger,
                              news: {
                                items: newsItems.map((n) =>
                                  n.id === item.id ? { ...n, date: e.target.value } : n
                                ),
                              },
                            })
                          }
                          className="bg-white rounded-[6px] px-2 py-1 text-xs border border-[#E5E7EB]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </AccordionSection>

      {/* 5. Tab bar style */}
      <AccordionSection
        title="Tab bar style"
        isOpen={openSections.tabBar}
        onToggle={() => toggleSection("tabBar")}
        infoTip="Customize the bottom tab bar colors and labels."
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[#565C66] text-[12.5px]">Show labels</span>
            <SwitchToggle
              checked={messenger.tabBar.showLabels}
              onChange={(showLabels) =>
                onChange({
                  ...messenger,
                  tabBar: { ...messenger.tabBar, showLabels },
                })
              }
              label="Show tab bar labels"
            />
          </div>

          <ColorRow
            label="Active color"
            value={messenger.tabBar.activeColor}
            onChange={(activeColor) =>
              onChange({
                ...messenger,
                tabBar: { ...messenger.tabBar, activeColor },
              })
            }
          />
          <ColorRow
            label="Inactive color"
            value={messenger.tabBar.inactiveColor}
            onChange={(inactiveColor) =>
              onChange({
                ...messenger,
                tabBar: { ...messenger.tabBar, inactiveColor },
              })
            }
          />
          <ColorRow
            label="Background"
            value={messenger.tabBar.background}
            onChange={(background) =>
              onChange({
                ...messenger,
                tabBar: { ...messenger.tabBar, background },
              })
            }
          />

          <button
            type="button"
            onClick={() => {
              onResetMessenger();
            }}
            style={shadowXs}
            className="w-full h-[32px] mt-1 rounded-[8px] bg-white border border-[#E5E7EB] text-xs font-medium text-[#1F1F1F] hover:bg-[#F9FAFB] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to default</span>
          </button>
        </div>
      </AccordionSection>
    </>
  );
}

