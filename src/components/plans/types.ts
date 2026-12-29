export type BillingCycle = "monthly" | "yearly";

export type PlanId = "free" | "starter" | "growth" | "pro" | "enterprise" | (string & {});

export interface PlanMetrics {
  aiAgents: string | number;
  creditsPerMonth: string;
  ragStorage: string;
  workspaces: string | number;
  members: string | number;
  conversationRetentionDays?: string | number | null;
}

export interface PlanItem {
  id: PlanId;
  name: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  tagline: string;
  isRecommended?: boolean;
  isFree?: boolean;
  metrics: PlanMetrics;
  features: string[];
  featureValues?: {
    retraining?: string;
    recrawling?: string;
    conversationSummary?: string;
    branding?: boolean;
  };
}

export interface ModelUsageItem {
  name: string;
  credits: string;
  capability: string;
  availability: string;
}
