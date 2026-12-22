export type ColorScheme = "light" | "dark";
export type RadiusOption = "Pill" | "Round" | "Soft" | "Sharp";
export type DensityOption = "Compact" | "Normal" | "Spacious";
export type StarterPromptsOption = "None" | "Some" | "All";

// Header Customization Types
export type HeaderLogoDisplay = "logo-only" | "logo-title" | "title-only";
export type HeaderLayout = "left" | "center";
export type HeaderHeight = "compact" | "default" | "tall";
export type HeaderBackgroundType = "solid" | "gradient" | "transparent";

export interface HeaderGradient {
  from: string;
  to: string;
  angle: number;
}

export interface HeaderBackground {
  type: HeaderBackgroundType;
  color: string;
  gradient: HeaderGradient;
}

export interface HeaderLogo {
  url: string | null;
  darkUrl?: string | null;
  display: HeaderLogoDisplay;
}

export type HeaderButtonId = "newChat" | "history" | "expand" | "close";

export interface HeaderButtonConfig {
  id: HeaderButtonId;
  enabled: boolean;
}

export interface HeaderLinkConfig {
  enabled: boolean;
  url: string;
}

export interface HeaderConfig {
  title: string;
  subtitle?: string;
  showStatusDot: boolean;
  logo: HeaderLogo;
  layout: HeaderLayout;
  height: HeaderHeight;
  background: HeaderBackground;
  textColor: string;
  buttons: HeaderButtonConfig[];
  link: HeaderLinkConfig;
}

// Launcher Customization Types
export type LauncherIconType = "preset" | "custom";
export type LauncherIconPreset = "chat" | "sparkle" | "help" | "message";
export type LauncherShape = "circle" | "rounded" | "pill";
export type LauncherSize = "small" | "medium" | "large";
export type LauncherPosition = "bottom-right" | "bottom-left";
export type LauncherAttention = "none" | "pulse" | "bounce";
export type LauncherOpenAnimation = "fade" | "slide" | "scale";

export interface LauncherOffset {
  x: number;
  y: number;
}

export interface LauncherLabel {
  enabled: boolean;
  text: string;
  showAfterSeconds: number;
  dismissible: boolean;
}

export interface LauncherBadge {
  enabled: boolean;
  count: number;
}

export interface LauncherAutoOpen {
  enabled: boolean;
  afterSeconds: number;
  oncePerSession: boolean;
}

export interface LauncherIconConfig {
  type: LauncherIconType;
  preset: LauncherIconPreset;
  customUrl: string | null;
}

export interface LauncherConfig {
  enabled: boolean;
  icon: LauncherIconConfig;
  shape: LauncherShape;
  size: LauncherSize;
  backgroundColor: string;
  iconColor: string;
  position: LauncherPosition;
  offset: LauncherOffset;
  label: LauncherLabel;
  badge: LauncherBadge;
  attention: LauncherAttention;
  openAnimation: LauncherOpenAnimation;
  autoOpen: LauncherAutoOpen;
}

export type WidgetLayoutMode = "classic" | "messenger";
export type MessengerTabId = "home" | "messages" | "news";
export type MessengerHeroBgType = "solid" | "gradient" | "image";
export type MessengerBlockType = "askCard" | "imageCard" | "linkList" | "newsFeed";

export interface MessengerTabConfig {
  id: MessengerTabId;
  enabled: boolean;
  label: string;
  icon: MessengerTabId;
  order: number;
}

export interface MessengerTabBarConfig {
  showLabels: boolean;
  activeColor: string;
  inactiveColor: string;
  background: string;
}

export interface MessengerHeroBackground {
  type: MessengerHeroBgType;
  color?: string;
  from: string;
  to: string;
  angle: number;
  image: string | null;
}

export interface MessengerHeroConfig {
  logo: string | null;
  background: MessengerHeroBackground;
  greeting: string;
  title: string;
  textColor: string;
  darkOverlay?: boolean;
}

export interface MessengerBlockLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface MessengerBlockFields {
  title?: string;
  subtitle?: string;
  titleColor?: string;
  subtitleColor?: string;
  buttonColor?: string;
  actionColor?: string;
  image?: string | null;
  url?: string;
  links?: MessengerBlockLinkItem[];
  maxItems?: number;
}

export interface MessengerBlockConfig {
  id: string;
  type: MessengerBlockType;
  enabled: boolean;
  order: number;
  config: MessengerBlockFields;
}

export interface MessengerNewsItem {
  id: string;
  title: string;
  description: string;
  image: string | null;
  url: string;
  date: string;
}

export interface MessengerConfig {
  defaultTab: MessengerTabId;
  tabs: MessengerTabConfig[];
  tabBar: MessengerTabBarConfig;
  home: {
    hero: MessengerHeroConfig;
    blocks: MessengerBlockConfig[];
  };
  messages: {
    emptyTitle: string;
    emptyText: string;
    showNewChatButton: boolean;
    newChatButtonText?: string;
    newChatButtonBgColor?: string;
    newChatButtonTextColor?: string;
    newChatButtonRadius?: "pill" | "rounded" | "square";
  };
  news: {
    items: MessengerNewsItem[];
  };
}

export interface BuilderConfig {
  // Layout mode
  layout?: WidgetLayoutMode;
  messenger?: MessengerConfig;

  // Color scheme
  colorScheme: ColorScheme;
  accentEnabled: boolean;
  accentColor: string;
  accentLevel: number;
  tintedGrayscale: boolean;
  tintedGrayscaleHue: number;
  tintedGrayscaleTint: number;
  tintedGrayscaleShade: number;
  customSurfaceColors: boolean;
  surfaceBgColor: string;
  surfaceBgType?: "solid" | "gradient";
  surfaceBgGradient?: {
    from: string;
    to: string;
    angle: number;
  };
  surfaceFgColor: string;
  surfaceTextColorEnabled: boolean;
  surfaceTextColor: string;
  assistantTextColorEnabled: boolean;
  assistantTextColor: string;

  // New Header & Launcher configuration groups
  header: HeaderConfig;
  launcher: LauncherConfig;

  // Navbar / Header (Backwards compatibility)
  navbarTitle: string;
  navbarLogo: string;
  navbarBgColorEnabled: boolean;
  navbarBgColor: string;
  navbarTextColorEnabled: boolean;
  navbarTextColor: string;
  navbarEditChatEnabled: boolean;
  navbarHistoryEnabled: boolean;

  // Typography
  fontFamily: string;
  fontSize: string;

  // Style
  radius: RadiusOption;
  density: DensityOption;

  // Start screen
  greeting: string;
  greetingAlign?: "left" | "center" | "right";
  greetingFontWeight?: "normal" | "medium" | "bold";
  greetingTextColorEnabled?: boolean;
  greetingTextColor?: string;
  startScreenOrder?: "greeting-first" | "questions-first";
  startScreenPlacement?: "top" | "center" | "bottom";
  starterPrompts: StarterPromptsOption;
  quickAskEnabled: boolean;
  quickQuestions: string[];
  quickAskBorderEnabled: boolean;
  quickAskBorderColor: string;
  quickAskBgColorEnabled?: boolean;
  quickAskBgColor?: string;
  quickAskTextColorEnabled?: boolean;
  quickAskTextColor?: string;
  quickAskCardStyle?: boolean;
  quickAskRadius?: "pill" | "rounded" | "soft" | "square" | "theme";

  // Composer
  composerPlaceholder: string;
  composerDisclaimer: string;
  attachmentsPinEnabled: boolean;
  voiceMicEnabled: boolean;
  composerBgColorEnabled: boolean;
  composerBgColor: string;
  composerTextColorEnabled: boolean;
  composerTextColor: string;
  composerPlaceholderColorEnabled: boolean;
  composerPlaceholderColor: string;

  // Footer
  footerBgColorEnabled: boolean;
  footerBgColor: string;
  footerTextColorEnabled: boolean;
  footerTextColor: string;

  // Message actions & Response styling
  feedbackEnabled: boolean;
  retryEnabled: boolean;
  responseIndicator?: "dots" | "thinking";
  responseDelay?: number;
  responseDotsColorEnabled?: boolean;
  responseDotsColor?: string;
  responseBubbleColorEnabled?: boolean;
  responseBubbleColor?: string;
  responseThinkingColorEnabled?: boolean;
  responseThinkingColor?: string;
  responseThinkingTextColorEnabled?: boolean;
  responseThinkingTextColor?: string;
}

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

export const DEFAULT_MESSENGER_CONFIG: MessengerConfig = {
  defaultTab: "home",
  tabs: [
    { id: "home", enabled: true, label: "Home", icon: "home", order: 0 },
    { id: "messages", enabled: true, label: "Messages", icon: "messages", order: 1 },
    { id: "news", enabled: true, label: "News", icon: "news", order: 2 },
  ],
  tabBar: {
    showLabels: true,
    activeColor: "#111827",
    inactiveColor: "#6B7280",
    background: "#FFFFFF",
  },
  home: {
    hero: {
      logo: null,
      background: {
        type: "gradient",
        color: "#111827",
        from: "#111827",
        to: "#4F46E5",
        angle: 135,
        image: null,
      },
      greeting: "Hi there 👋",
      title: "How can we help?",
      textColor: "#FFFFFF",
      darkOverlay: false,
    },
    blocks: [
      {
        id: "block-ask",
        type: "askCard",
        enabled: true,
        order: 0,
        config: {
          title: "Send us a message",
          subtitle: "We typically reply in a few moments",
        },
      },
      {
        id: "block-links",
        type: "linkList",
        enabled: true,
        order: 1,
        config: {
          title: "Helpful links",
          links: [
            { id: "link-1", label: "Help Center & Docs", url: "https://yedii.com/docs" },
            { id: "link-2", label: "Pricing & Plans", url: "https://yedii.com/pricing" },
          ],
        },
      },
      {
        id: "block-news",
        type: "newsFeed",
        enabled: true,
        order: 2,
        config: {
          title: "Latest updates",
          maxItems: 2,
        },
      },
    ],
  },
  messages: {
    emptyTitle: "No conversations yet",
    emptyText: "Start a new chat and ask us anything.",
    showNewChatButton: true,
    newChatButtonText: "Start new chat",
    newChatButtonBgColor: "#4F46E5",
    newChatButtonTextColor: "#FFFFFF",
    newChatButtonRadius: "pill",
  },
  news: {
    items: [
      {
        id: "news-1",
        title: "Welcome to our new support experience",
        description: "Get instant answers from our AI assistant or browse helpful guides anytime.",
        image: null,
        url: "https://yedii.com",
        date: "2026-12-01",
      },
      {
        id: "news-2",
        title: "Faster responses & smarter search",
        description: "We upgraded our knowledge engine to deliver more accurate answers.",
        image: null,
        url: "https://yedii.com",
        date: "2026-11-20",
      },
    ],
  },
};

export const DEFAULT_BUILDER_CONFIG: BuilderConfig = {
  layout: "classic",
  messenger: DEFAULT_MESSENGER_CONFIG,
  colorScheme: "light",
  accentEnabled: false,
  accentColor: "#17181C",
  accentLevel: 1,
  tintedGrayscale: false,
  tintedGrayscaleHue: 75,
  tintedGrayscaleTint: 0,
  tintedGrayscaleShade: 0,
  customSurfaceColors: false,
  surfaceBgColor: "#ffffff",
  surfaceBgType: "solid",
  surfaceBgGradient: {
    from: "#ffffff",
    to: "#f3f4f6",
    angle: 135,
  },
  surfaceFgColor: "#ffffff",
  surfaceTextColorEnabled: false,
  surfaceTextColor: "#4B5563",
  assistantTextColorEnabled: false,
  assistantTextColor: "#1F1F1F",

  // New groups
  header: DEFAULT_HEADER_CONFIG,
  launcher: DEFAULT_LAUNCHER_CONFIG,

  // Navbar backwards compatibility
  navbarTitle: "Exploring ChatKit Basics",
  navbarLogo: "",
  navbarBgColorEnabled: false,
  navbarBgColor: "#FFFFFF",
  navbarTextColorEnabled: false,
  navbarTextColor: "#17181C",
  navbarEditChatEnabled: true,
  navbarHistoryEnabled: true,

  fontFamily: "Inter",
  fontSize: "16px",

  radius: "Soft",
  density: "Normal",

  greeting:
    "Hi! I'm your AI agent.\nAsk me anything based on the knowledge you've added. Nobody outside your workspace sees this conversation.",
  greetingAlign: "left",
  greetingFontWeight: "normal",
  greetingTextColorEnabled: false,
  greetingTextColor: "#4B5563",
  startScreenOrder: "greeting-first",
  startScreenPlacement: "top",
  starterPrompts: "Some",
  quickAskEnabled: true,
  quickQuestions: [
    "Build me a website from description",
    "Get an AI expert for my business",
    "Compare my options",
  ],
  quickAskBorderEnabled: true,
  quickAskBorderColor: "#E5E7EB",
  quickAskBgColorEnabled: false,
  quickAskBgColor: "#FFFFFF",
  quickAskTextColorEnabled: false,
  quickAskTextColor: "#1F1F1F",
  quickAskCardStyle: true,
  quickAskRadius: "rounded",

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

  // Footer
  footerBgColorEnabled: false,
  footerBgColor: "#FFFFFF",
  footerTextColorEnabled: false,
  footerTextColor: "#6B7280",

  feedbackEnabled: true,
  retryEnabled: true,
  responseIndicator: "dots",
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

export const FONT_FAMILY_OPTIONS = [
  "OpenAI Sans",
  "Inter",
  "Geist Sans",
  "Roboto",
  "System",
  "Custom",
];

export const FONT_SIZE_OPTIONS = ["14px", "15px", "16px", "18px"];

export const RADIUS_OPTIONS: RadiusOption[] = ["Pill", "Round", "Soft", "Sharp"];

export const DENSITY_OPTIONS: DensityOption[] = ["Compact", "Normal", "Spacious"];

export const STARTER_PROMPTS_OPTIONS: StarterPromptsOption[] = [
  "None",
  "Some",
  "All",
];

export const ACCENT_PALETTE = [
  "#17181C", // Charcoal / Black
  "#2563EB", // Blue
  "#7C3AED", // Violet
  "#10B981", // Emerald
  "#EA580C", // Orange
  "#DB2777", // Rose / Pink
  "#0891B2", // Cyan
  "#4F46E5", // Indigo
];

export const NAVBAR_PRESET_COLORS = [
  "#FFFFFF", // White
  "#F8FAFC", // Slate 50
  "#673DE6", // Hostinger Purple
  "#1E1B4B", // Deep Indigo
  "#111827", // Dark Gray
  "#000000", // Black
  "#2563EB", // Blue
  "#0F766E", // Teal
];

export const NAVBAR_TEXT_PRESET_COLORS = [
  "#111827", // Slate 900
  "#17181C", // Dark Charcoal
  "#374151", // Gray 700
  "#6B7280", // Gray 500
  "#FFFFFF", // Pure White
  "#F3F4F6", // Light Gray
  "#673DE6", // Purple
  "#2563EB", // Blue
];
