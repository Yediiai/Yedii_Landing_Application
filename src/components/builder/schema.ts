import {
  HeaderConfig,
  LauncherConfig,
  BuilderConfig,
} from "./types";

export const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  title: "Exploring ChatKit Basics",
  subtitle: "",
  showStatusDot: false,
  logo: {
    url: null,
    display: "logo-title",
  },
  layout: "left",
  height: "default",
  background: {
    type: "solid",
    color: "#FFFFFF",
    gradient: {
      from: "#FFFFFF",
      to: "#F3F4F6",
      angle: 90,
    },
  },
  textColor: "#111827",
  buttons: [
    { id: "newChat", enabled: true },
    { id: "history", enabled: true },
    { id: "expand", enabled: true },
    { id: "close", enabled: true },
  ],
  link: {
    enabled: false,
    url: "",
  },
};

export const DEFAULT_LAUNCHER_CONFIG: LauncherConfig = {
  enabled: true,
  icon: {
    type: "preset",
    preset: "chat",
    customUrl: null,
  },
  shape: "circle",
  size: "medium",
  backgroundColor: "#111827",
  iconColor: "#FFFFFF",
  position: "bottom-right",
  offset: {
    x: 24,
    y: 24,
  },
  label: {
    enabled: false,
    text: "Need help?",
    showAfterSeconds: 3,
    dismissible: true,
  },
  badge: {
    enabled: false,
    count: 1,
  },
  attention: "none",
  openAnimation: "scale",
  autoOpen: {
    enabled: false,
    afterSeconds: 10,
    oncePerSession: true,
  },
};

/**
 * Validates a 3, 6, or 8 character hex color code with leading #
 */
export function isValidHex(hex?: string | null): boolean {
  if (!hex || typeof hex !== "string") return false;
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(hex.trim());
}

/**
 * Normalizes a hex color to 6 characters (e.g. #fff -> #ffffff)
 */
export function normalizeHex(hex: string, fallback = "#000000"): string {
  if (!isValidHex(hex)) return fallback;
  let clean = hex.trim().replace("#", "");
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  return `#${clean.substring(0, 6)}`;
}

/**
 * Validates https URL (empty allowed when optional)
 */
export function isValidHttpsUrl(url?: string | null): boolean {
  if (!url || url.trim() === "") return true;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validates image upload size and mime type
 */
export function validateImageFile(
  file: File,
  maxSizeBytes: number,
  allowedMimeTypes: string[]
): { valid: boolean; error?: string } {
  if (file.size > maxSizeBytes) {
    const maxMb = (maxSizeBytes / (1024 * 1024)).toFixed(1);
    const maxKb = Math.round(maxSizeBytes / 1024);
    const sizeStr = maxSizeBytes >= 1024 * 1024 ? `${maxMb} MB` : `${maxKb} KB`;
    return {
      valid: false,
      error: `File size exceeds the limit of ${sizeStr} (file is ${(file.size / 1024).toFixed(0)} KB).`,
    };
  }

  const isValidType =
    allowedMimeTypes.includes(file.type.toLowerCase()) ||
    allowedMimeTypes.some((t) => file.name.toLowerCase().endsWith(t.replace("image/", ".")));

  if (!isValidType) {
    return {
      valid: false,
      error: `Invalid file format. Accepted formats: ${allowedMimeTypes.join(", ")}.`,
    };
  }

  return { valid: true };
}

/**
 * Converts Hex to RGB channel values [0, 255]
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const norm = normalizeHex(hex);
  const r = parseInt(norm.substring(1, 3), 16) || 0;
  const g = parseInt(norm.substring(3, 5), 16) || 0;
  const b = parseInt(norm.substring(5, 7), 16) || 0;
  return { r, g, b };
}

/**
 * Calculates WCAG relative luminance of a color
 */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const transform = (val: number) => {
    const v = val / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const R = transform(r);
  const G = transform(g);
  const B = transform(b);
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

/**
 * Calculates WCAG contrast ratio between two hex colors (1:1 to 21:1)
 */
export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = getRelativeLuminance(foregroundHex);
  const l2 = getRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

/**
 * Evaluates contrast for header against WCAG AA 4.5:1 requirement
 */
export function checkHeaderContrast(
  textColor: string,
  background: HeaderConfig["background"],
  defaultBg = "#FFFFFF"
): {
  ratio: number;
  passes: boolean;
  formattedRatio: string;
  suggestedFix: string;
} {
  let effectiveBg = background.color || defaultBg;
  if (background.type === "gradient") {
    // Check against the darker or average gradient end
    effectiveBg = background.gradient.to || background.gradient.from || defaultBg;
  } else if (background.type === "transparent") {
    effectiveBg = defaultBg;
  }

  const validText = isValidHex(textColor) ? textColor : "#111827";
  const validBg = isValidHex(effectiveBg) ? effectiveBg : "#FFFFFF";

  const ratio = getContrastRatio(validText, validBg);
  const passes = ratio >= 4.5;

  const ratioAgainstDark = getContrastRatio("#111827", validBg);
  const ratioAgainstWhite = getContrastRatio("#FFFFFF", validBg);
  const suggestedFix = ratioAgainstWhite > ratioAgainstDark ? "#FFFFFF" : "#111827";

  return {
    ratio,
    passes,
    formattedRatio: `${ratio.toFixed(1)}:1`,
    suggestedFix,
  };
}

/**
 * Picks black (#111827) or white (#FFFFFF) text to guarantee passing contrast
 */
export function getAutoFixTextColor(backgroundHex: string): string {
  const validBg = isValidHex(backgroundHex) ? backgroundHex : "#FFFFFF";
  const ratioWhite = getContrastRatio("#FFFFFF", validBg);
  const ratioBlack = getContrastRatio("#111827", validBg);
  return ratioWhite >= ratioBlack ? "#FFFFFF" : "#111827";
}

/**
 * Migrates old or partial configs by merging defaults safely
 */
export function migrateBuilderConfig(raw: any): BuilderConfig {
  if (!raw || typeof raw !== "object") {
    return {
      ...DEFAULT_BUILDER_CONFIG_BASE,
      header: { ...DEFAULT_HEADER_CONFIG },
      launcher: { ...DEFAULT_LAUNCHER_CONFIG },
    } as BuilderConfig;
  }

  // 1. Build Header config with fallback to old navbar settings if header is missing/partial
  const rawHeader = raw.header || {};
  const migratedHeader: HeaderConfig = {
    title:
      typeof rawHeader.title === "string"
        ? rawHeader.title
        : typeof raw.navbarTitle === "string"
        ? raw.navbarTitle
        : DEFAULT_HEADER_CONFIG.title,
    subtitle:
      typeof rawHeader.subtitle === "string"
        ? rawHeader.subtitle
        : DEFAULT_HEADER_CONFIG.subtitle,
    showStatusDot:
      typeof rawHeader.showStatusDot === "boolean"
        ? rawHeader.showStatusDot
        : DEFAULT_HEADER_CONFIG.showStatusDot,
    logo: {
      url:
        rawHeader.logo && typeof rawHeader.logo.url !== "undefined"
          ? rawHeader.logo.url
          : raw.navbarLogo || null,
      darkUrl:
        rawHeader.logo && typeof rawHeader.logo.darkUrl !== "undefined"
          ? rawHeader.logo.darkUrl
          : null,
      display:
        rawHeader.logo && ["logo-only", "logo-title", "title-only"].includes(rawHeader.logo.display)
          ? rawHeader.logo.display
          : "logo-title",
    },
    layout: ["left", "center"].includes(rawHeader.layout)
      ? rawHeader.layout
      : DEFAULT_HEADER_CONFIG.layout,
    height: ["compact", "default", "tall"].includes(rawHeader.height)
      ? rawHeader.height
      : DEFAULT_HEADER_CONFIG.height,
    background: {
      type: ["solid", "gradient", "transparent"].includes(rawHeader.background?.type)
        ? rawHeader.background.type
        : DEFAULT_HEADER_CONFIG.background.type,
      color: isValidHex(rawHeader.background?.color)
        ? rawHeader.background.color
        : raw.navbarBgColorEnabled && isValidHex(raw.navbarBgColor)
        ? raw.navbarBgColor
        : DEFAULT_HEADER_CONFIG.background.color,
      gradient: {
        from: isValidHex(rawHeader.background?.gradient?.from)
          ? rawHeader.background.gradient.from
          : DEFAULT_HEADER_CONFIG.background.gradient.from,
        to: isValidHex(rawHeader.background?.gradient?.to)
          ? rawHeader.background.gradient.to
          : DEFAULT_HEADER_CONFIG.background.gradient.to,
        angle:
          typeof rawHeader.background?.gradient?.angle === "number"
            ? Math.max(0, Math.min(360, rawHeader.background.gradient.angle))
            : DEFAULT_HEADER_CONFIG.background.gradient.angle,
      },
    },
    textColor: isValidHex(rawHeader.textColor)
      ? rawHeader.textColor
      : raw.navbarTextColorEnabled && isValidHex(raw.navbarTextColor)
      ? raw.navbarTextColor
      : DEFAULT_HEADER_CONFIG.textColor,
    buttons: Array.isArray(rawHeader.buttons) && rawHeader.buttons.length > 0
      ? rawHeader.buttons.map((b: any) => ({
          id: b.id,
          enabled: typeof b.enabled === "boolean" ? b.enabled : true,
        }))
      : [
          {
            id: "newChat",
            enabled:
              typeof raw.navbarEditChatEnabled === "boolean"
                ? raw.navbarEditChatEnabled
                : true,
          },
          {
            id: "history",
            enabled:
              typeof raw.navbarHistoryEnabled === "boolean"
                ? raw.navbarHistoryEnabled
                : true,
          },
          { id: "expand", enabled: false },
          { id: "close", enabled: true },
        ],
    link: {
      enabled: Boolean(rawHeader.link?.enabled),
      url: typeof rawHeader.link?.url === "string" ? rawHeader.link.url : "",
    },
  };

  // 2. Build Launcher config with defaults
  const rawLauncher = raw.launcher || {};
  const migratedLauncher: LauncherConfig = {
    enabled:
      typeof rawLauncher.enabled === "boolean"
        ? rawLauncher.enabled
        : DEFAULT_LAUNCHER_CONFIG.enabled,
    icon: {
      type: ["preset", "custom"].includes(rawLauncher.icon?.type)
        ? rawLauncher.icon.type
        : DEFAULT_LAUNCHER_CONFIG.icon.type,
      preset: ["chat", "sparkle", "help", "message"].includes(rawLauncher.icon?.preset)
        ? rawLauncher.icon.preset
        : DEFAULT_LAUNCHER_CONFIG.icon.preset,
      customUrl: rawLauncher.icon?.customUrl || null,
    },
    shape: ["circle", "rounded", "pill"].includes(rawLauncher.shape)
      ? rawLauncher.shape
      : DEFAULT_LAUNCHER_CONFIG.shape,
    size: ["small", "medium", "large"].includes(rawLauncher.size)
      ? rawLauncher.size
      : DEFAULT_LAUNCHER_CONFIG.size,
    backgroundColor: isValidHex(rawLauncher.backgroundColor)
      ? rawLauncher.backgroundColor
      : DEFAULT_LAUNCHER_CONFIG.backgroundColor,
    iconColor: isValidHex(rawLauncher.iconColor)
      ? rawLauncher.iconColor
      : DEFAULT_LAUNCHER_CONFIG.iconColor,
    position: ["bottom-right", "bottom-left"].includes(rawLauncher.position)
      ? rawLauncher.position
      : DEFAULT_LAUNCHER_CONFIG.position,
    offset: {
      x:
        typeof rawLauncher.offset?.x === "number"
          ? Math.max(0, Math.min(200, rawLauncher.offset.x))
          : DEFAULT_LAUNCHER_CONFIG.offset.x,
      y:
        typeof rawLauncher.offset?.y === "number"
          ? Math.max(0, Math.min(200, rawLauncher.offset.y))
          : DEFAULT_LAUNCHER_CONFIG.offset.y,
    },
    label: {
      enabled: Boolean(rawLauncher.label?.enabled),
      text:
        typeof rawLauncher.label?.text === "string"
          ? rawLauncher.label.text.slice(0, 40)
          : DEFAULT_LAUNCHER_CONFIG.label.text,
      showAfterSeconds:
        typeof rawLauncher.label?.showAfterSeconds === "number"
          ? Math.max(0, Math.min(60, rawLauncher.label.showAfterSeconds))
          : DEFAULT_LAUNCHER_CONFIG.label.showAfterSeconds,
      dismissible:
        typeof rawLauncher.label?.dismissible === "boolean"
          ? rawLauncher.label.dismissible
          : DEFAULT_LAUNCHER_CONFIG.label.dismissible,
    },
    badge: {
      enabled: Boolean(rawLauncher.badge?.enabled),
      count:
        typeof rawLauncher.badge?.count === "number"
          ? Math.max(0, rawLauncher.badge.count)
          : DEFAULT_LAUNCHER_CONFIG.badge.count,
    },
    attention: ["none", "pulse", "bounce"].includes(rawLauncher.attention)
      ? rawLauncher.attention
      : DEFAULT_LAUNCHER_CONFIG.attention,
    openAnimation: ["fade", "slide", "scale"].includes(rawLauncher.openAnimation)
      ? rawLauncher.openAnimation
      : DEFAULT_LAUNCHER_CONFIG.openAnimation,
    autoOpen: {
      enabled: Boolean(rawLauncher.autoOpen?.enabled),
      afterSeconds:
        typeof rawLauncher.autoOpen?.afterSeconds === "number"
          ? Math.max(1, Math.min(120, rawLauncher.autoOpen.afterSeconds))
          : DEFAULT_LAUNCHER_CONFIG.autoOpen.afterSeconds,
      oncePerSession:
        typeof rawLauncher.autoOpen?.oncePerSession === "boolean"
          ? rawLauncher.autoOpen.oncePerSession
          : DEFAULT_LAUNCHER_CONFIG.autoOpen.oncePerSession,
    },
  };

  return {
    ...DEFAULT_BUILDER_CONFIG_BASE,
    ...raw,
    startScreenOrder: ["greeting-first", "questions-first"].includes(raw?.startScreenOrder)
      ? raw.startScreenOrder
      : "greeting-first",
    startScreenPlacement: ["top", "center", "bottom"].includes(raw?.startScreenPlacement)
      ? raw.startScreenPlacement
      : "top",
    quickAskCardStyle:
      typeof raw?.quickAskCardStyle === "boolean" ? raw.quickAskCardStyle : true,
    quickAskRadius: ["pill", "rounded", "soft", "square"].includes(raw?.quickAskRadius)
      ? raw.quickAskRadius
      : "pill",
    // Keep backward compatible top-level navbar keys synchronized
    navbarTitle: migratedHeader.title,
    navbarLogo: migratedHeader.logo.url || "",
    navbarBgColorEnabled: migratedHeader.background.type === "solid",
    navbarBgColor: migratedHeader.background.color,
    navbarTextColorEnabled: true,
    navbarTextColor: migratedHeader.textColor,
    navbarEditChatEnabled:
      migratedHeader.buttons.find((b) => b.id === "newChat")?.enabled ?? true,
    navbarHistoryEnabled:
      migratedHeader.buttons.find((b) => b.id === "history")?.enabled ?? true,
    header: migratedHeader,
    launcher: migratedLauncher,
  };
}

/**
 * Validates a BuilderConfig, returning the sanitized config and list of validation errors
 */
export function validateBuilderConfig(config: any): {
  config: BuilderConfig;
  errors: string[];
} {
  const errors: string[] = [];
  const migrated = migrateBuilderConfig(config);

  // Validate colors
  if (config?.header?.background?.color && !isValidHex(config.header.background.color)) {
    errors.push("Header background color must be a valid hex code (e.g. #FFFFFF).");
  }
  if (config?.header?.textColor && !isValidHex(config.header.textColor)) {
    errors.push("Header text color must be a valid hex code (e.g. #111827).");
  }
  if (config?.launcher?.backgroundColor && !isValidHex(config.launcher.backgroundColor)) {
    errors.push("Launcher background color must be a valid hex code (e.g. #111827).");
  }
  if (config?.launcher?.iconColor && !isValidHex(config.launcher.iconColor)) {
    errors.push("Launcher icon color must be a valid hex code (e.g. #FFFFFF).");
  }

  // Validate URLs
  if (config?.header?.link?.url && !isValidHttpsUrl(config.header.link.url)) {
    errors.push("Header link URL must use HTTPS (e.g. https://example.com).");
  }

  // Validate text length
  if (config?.launcher?.label?.text && config.launcher.label.text.length > 40) {
    errors.push("Launcher label text must not exceed 40 characters.");
  }

  return { config: migrated, errors };
}

/**
 * Generates scoped CSS variables for the embed widget
 */
export function generateWidgetCssVariables(
  header: HeaderConfig,
  launcher: LauncherConfig,
  zIndex = 999999
): Record<string, string> {
  const heightMap: Record<HeaderConfig["height"], string> = {
    compact: "44px",
    default: "56px",
    tall: "68px",
  };

  const launcherSizeMap: Record<LauncherConfig["size"], string> = {
    small: "44px",
    medium: "56px",
    large: "68px",
  };

  const launcherRadiusMap: Record<LauncherConfig["shape"], string> = {
    circle: "9999px",
    rounded: "16px",
    pill: "28px",
  };

  let headerBg = header.background.color;
  if (header.background.type === "gradient") {
    const { from, to, angle } = header.background.gradient;
    headerBg = `linear-gradient(${angle}deg, ${from}, ${to})`;
  } else if (header.background.type === "transparent") {
    headerBg = "transparent";
  }

  return {
    "--yedii-header-bg": headerBg,
    "--yedii-header-text": header.textColor,
    "--yedii-header-height": heightMap[header.height] || "56px",
    "--yedii-launcher-bg": launcher.backgroundColor,
    "--yedii-launcher-color": launcher.iconColor,
    "--yedii-launcher-size": launcherSizeMap[launcher.size] || "56px",
    "--yedii-launcher-radius": launcherRadiusMap[launcher.shape] || "9999px",
    "--yedii-launcher-offset-x": `${launcher.offset.x}px`,
    "--yedii-launcher-offset-y": `${launcher.offset.y}px`,
    "--yedii-z-index": String(zIndex),
  };
}

const DEFAULT_BUILDER_CONFIG_BASE = {
  colorScheme: "light" as const,
  accentEnabled: false,
  accentColor: "#17181C",
  accentLevel: 1,
  tintedGrayscale: false,
  tintedGrayscaleHue: 75,
  tintedGrayscaleTint: 0,
  tintedGrayscaleShade: 0,
  customSurfaceColors: false,
  surfaceBgColor: "#ffffff",
  surfaceFgColor: "#ffffff",
  surfaceTextColorEnabled: false,
  surfaceTextColor: "#4B5563",
  assistantTextColorEnabled: false,
  assistantTextColor: "#1F1F1F",

  fontFamily: "OpenAI Sans",
  fontSize: "16px",

  radius: "Pill" as const,
  density: "Normal" as const,

  greeting:
    "Ask me anything based on the knowledge you've added. Nobody outside your workspace sees this conversation.",
  greetingAlign: "left" as const,
  greetingFontWeight: "normal" as const,
  greetingTextColorEnabled: false,
  greetingTextColor: "#4B5563",
  startScreenOrder: "greeting-first" as const,
  startScreenPlacement: "top" as const,
  starterPrompts: "Some" as const,
  quickAskEnabled: true,
  quickQuestions: [
    "Build me a website from description",
    "Get an AI expert for my business",
    "Compare my options",
  ],
  quickAskBorderEnabled: true,
  quickAskBorderColor: "#673DE6",
  quickAskBgColorEnabled: false,
  quickAskBgColor: "#FFFFFF",
  quickAskTextColorEnabled: false,
  quickAskTextColor: "#1F1F1F",
  quickAskCardStyle: true,
  quickAskRadius: "pill" as const,

  composerPlaceholder: "Ask a question...",
  composerDisclaimer: "Powered by Yedii",
  attachmentsPinEnabled: true,
  voiceMicEnabled: true,
  composerBgColorEnabled: false,
  composerBgColor: "#FFFFFF",
  composerTextColorEnabled: false,
  composerTextColor: "#1F1F1F",
  composerPlaceholderColorEnabled: false,
  composerPlaceholderColor: "#8C919D",

  footerBgColorEnabled: false,
  footerBgColor: "#FFFFFF",
  footerTextColorEnabled: false,
  footerTextColor: "#6B7280",

  feedbackEnabled: true,
  retryEnabled: true,
  responseIndicator: "dots" as const,
  responseDelay: 1,
  responseDotsColorEnabled: false,
  responseDotsColor: "#6B7280",
  responseBubbleColorEnabled: false,
  responseBubbleColor: "#F3F4F6",
  responseThinkingColorEnabled: false,
  responseThinkingColor: "#673DE6",
  responseThinkingTextColorEnabled: false,
  responseThinkingTextColor: "#3F3F46",
};
