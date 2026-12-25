import {
  PlanId,
  PlanItem,
  YEDII_APPLICATION_PLANS,
} from "@/components/plans/types";

export interface BackendPlanDto {
  id?: string;
  _id?: string;
  name: string;
  slug?: string;
  description?: string;
  currency?: string;
  prices?: {
    monthly?: number | null;
    yearly?: number | null;
  };
  limits?: {
    agents?: number;
    workspaces?: number;
    ai_credits?: number;
    aiCredits?: number;
    memberInvites?: number;
    conversationRetentionDays?: number | null;
    knowledge_limit?: {
      unit?: string;
      max_size?: number;
    };
    knowledge?: {
      unit?: string;
      maxSize?: number;
    };
  };
  features?: {
    retraining?: string;
    recrawling?: string;
    conversationSummary?: string;
    branding?: boolean;
    personalization?: string;
    analytics?: string;
    support?: string;
  };
  conversationRetentionDays?: number | null;
  isPopular?: boolean;
}

const PLANS_API_URL = "/api/v3/plans";

function resolvePlanId(plan: BackendPlanDto): PlanId {
  const raw = (plan.slug || plan.name || "").trim().toLowerCase();
  if (raw === "free" || raw === "starter" || raw === "growth" || raw === "pro" || raw === "enterprise") {
    return raw;
  }
  return (plan.id || plan._id || "starter") as PlanId;
}

function mapBackendPlanToPlanItem(plan: BackendPlanDto): PlanItem {
  const planId = resolvePlanId(plan);
  const fallback = YEDII_APPLICATION_PLANS.find((p) => p.id === planId);
  const isEnterprise = planId === "enterprise";
  const isFree = planId === "free";

  const knowledgeUnit =
    plan.limits?.knowledge_limit?.unit || plan.limits?.knowledge?.unit || "MB";
  const knowledgeSize =
    plan.limits?.knowledge_limit?.max_size ?? plan.limits?.knowledge?.maxSize;
  const aiCredits = plan.limits?.ai_credits ?? plan.limits?.aiCredits;

  const featuresList: string[] = [];
  if (plan.features?.personalization) {
    const p = String(plan.features.personalization);
    const cap = p.charAt(0).toUpperCase() + p.slice(1);
    featuresList.push(`${cap} customizations`);
  }
  if (plan.features?.analytics) {
    const a = String(plan.features.analytics);
    const cap = a.charAt(0).toUpperCase() + a.slice(1);
    featuresList.push(`${cap} analytics`);
  }
  if (plan.features?.support) {
    const supportMap: Record<string, string> = {
      email: "Email support",
      priority_email: "Priority email support",
      priority_chat: "Priority chat support",
      dedicated_manager: "Dedicated manager support",
    };
    const rawSupport = String(plan.features.support);
    featuresList.push(
      supportMap[rawSupport] || `${rawSupport.replace(/_/g, " ")} support`,
    );
  }
  if (isFree) {
    featuresList.push("No credit card required");
  } else {
    if (plan.features?.retraining && plan.features.retraining !== "Disabled") {
      featuresList.push("Re-Training");
    }
    if (plan.features?.recrawling && plan.features.recrawling !== "Disabled") {
      featuresList.push("Re-Crawling");
    }
    if (
      plan.features?.conversationSummary &&
      plan.features.conversationSummary !== "Disabled"
    ) {
      featuresList.push("Quick Summary");
    }
    if (plan.features?.branding) {
      featuresList.push("Remove Branding");
    }
  }

  return {
    id: planId,
    name: plan.name || fallback?.name || "Plan",
    monthlyPrice: isEnterprise
      ? null
      : (plan.prices?.monthly ?? fallback?.monthlyPrice ?? 0),
    yearlyPrice: isEnterprise
      ? null
      : (plan.prices?.yearly ?? fallback?.yearlyPrice ?? 0),
    tagline:
      plan.description || fallback?.tagline || `For ${plan.name || "your"} teams`,
    isRecommended: Boolean(plan.isPopular ?? fallback?.isRecommended),
    isFree,
    metrics: {
      aiAgents: isEnterprise
        ? "Custom"
        : (plan.limits?.agents ?? fallback?.metrics.aiAgents ?? 1),
      creditsPerMonth: isEnterprise
        ? "Custom"
        : typeof aiCredits === "number"
          ? aiCredits.toLocaleString("en-US")
          : (fallback?.metrics.creditsPerMonth ?? "0"),
      ragStorage: isEnterprise
        ? "Custom"
        : typeof knowledgeSize === "number"
          ? `${knowledgeSize} ${String(knowledgeUnit).toUpperCase()}`
          : (fallback?.metrics.ragStorage ?? "500 KB"),
      workspaces: isEnterprise
        ? "Custom"
        : (plan.limits?.workspaces ?? fallback?.metrics.workspaces ?? 1),
      members: isEnterprise
        ? "Custom"
        : (plan.limits?.memberInvites ?? fallback?.metrics.members ?? 1),
      conversationRetentionDays:
        plan.conversationRetentionDays ??
        plan.limits?.conversationRetentionDays ??
        fallback?.metrics.conversationRetentionDays ??
        null,
    },
    features: featuresList.length > 0 ? featuresList : (fallback?.features ?? []),
    featureValues: plan.features
      ? {
          retraining: plan.features.retraining,
          recrawling: plan.features.recrawling,
          conversationSummary: plan.features.conversationSummary,
          branding: plan.features.branding,
        }
      : undefined,
  };
}

export const pricingService = {
  /**
   * Fetches public pricing plans from GET /api/v3/plans.
   */
  async getPlans(): Promise<PlanItem[]> {
    const response = await fetch(PLANS_API_URL, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const json = (await response.json().catch(() => ({}))) as {
      data?: BackendPlanDto[];
      error?: string;
    };

    if (!response.ok || !Array.isArray(json.data) || json.data.length === 0) {
      throw new Error(json.error || "Unable to fetch pricing plans.");
    }

    return json.data.map(mapBackendPlanToPlanItem);
  },
};
