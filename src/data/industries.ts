export interface IndustrySummary {
  slug: string;
  title: string;
  description: string;
  iconName:
    | "layers"
    | "wrench"
    | "shopping-bag"
    | "headphones"
    | "graduation-cap"
    | "briefcase"
    | "trending-up"
    | "plane"
    | "building"
    | "heart-pulse"
    | "factory";
}

export const INDUSTRIES_WE_SERVE: IndustrySummary[] = [
  {
    slug: "saas-software",
    title: "SaaS & Software",
    description:
      "Documentation-heavy businesses with recurring product questions.",
    iconName: "layers",
  },
  {
    slug: "technical-support",
    title: "Technical Support",
    description:
      "Strong match for technical manuals, API documentation, and troubleshooting guides.",
    iconName: "wrench",
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    description:
      "Applicable across nearly every business category.",
    iconName: "headphones",
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Extensive course, admission, and institutional documentation.",
    iconName: "graduation-cap",
  },
  {
    slug: "sales-assistance",
    title: "Sales Assistance",
    description:
      "Product information, pricing, and pre-sales questions.",
    iconName: "briefcase",
  },
  {
    slug: "customer-success",
    title: "Customer Success",
    description:
      "Product education and customer adoption.",
    iconName: "trending-up",
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    description:
      "Policies, facilities, travel packages, and guest information.",
    iconName: "plane",
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    description:
      "Property listings, brochures, and project documentation.",
    iconName: "building",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Good administrative use cases, with greater privacy and compliance requirements.",
    iconName: "heart-pulse",
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    description:
      "Product specifications, technical manuals, distributor support, and troubleshooting guides.",
    iconName: "factory",
  },
];
