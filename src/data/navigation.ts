export interface SolutionNavItem {
  slug: string;
  href: string;
  title: string;
  shortDesc: string;
  iconKey: "headphones" | "code" | "shopping-bag" | "trending-up" | "heart-handshake";
}

export const SOLUTION_NAV_ITEMS: SolutionNavItem[] = [
  {
    slug: "customer-support",
    href: "/solutions/use-cases/customer-support",
    title: "Customer Support",
    shortDesc: "Automate tier-1 tickets 24/7",
    iconKey: "headphones",
  },
  {
    slug: "technical-support",
    href: "/solutions/use-cases/technical-support",
    title: "Technical Support",
    shortDesc: "Code-aware troubleshooting",
    iconKey: "code",
  },
  {
    slug: "ecommerce",
    href: "/solutions/use-cases/ecommerce",
    title: "E-commerce",
    shortDesc: "Order tracking, sizing & returns",
    iconKey: "shopping-bag",
  },
  {
    slug: "sales-assistance",
    href: "/solutions/use-cases/sales-assistance",
    title: "Sales Assistance",
    shortDesc: "Qualify inbound leads",
    iconKey: "trending-up",
  },
  {
    slug: "customer-success",
    href: "/solutions/use-cases/customer-success",
    title: "Customer Success",
    shortDesc: "Guided onboarding flows",
    iconKey: "heart-handshake",
  },
];

export interface ComparisonNavItem {
  href: string;
  label: string;
}

export const COMPARISON_NAV_ITEMS: ComparisonNavItem[] = [
  { href: "/compare/yedii-vs-intercom", label: "Yedii vs Fin (Intercom)" },
  { href: "/compare/yedii-vs-zendesk", label: "Yedii vs Zendesk" },
  { href: "/compare/yedii-vs-freshdesk", label: "Yedii vs Freshdesk" },
  { href: "/compare/yedii-vs-tidio", label: "Yedii vs Tidio" },
  { href: "/compare/yedii-vs-chatbase", label: "Yedii vs Chatbase" },
  { href: "/compare/yedii-vs-crisp", label: "Yedii vs Crisp" },
  { href: "/compare/yedii-vs-gorgias", label: "Yedii vs Gorgias" },
];
