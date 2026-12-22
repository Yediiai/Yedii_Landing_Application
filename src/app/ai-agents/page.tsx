import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";
import { DedicatedPageTemplate } from "@/components/templates/DedicatedPageTemplate";
import { AgentsOverviewBox } from "@/components/agents/AgentsOverviewBox";
import { CreateAgentFlowPreview } from "@/components/agents/CreateAgentFlowPreview";

export const metadata: Metadata = {
  title: "Autonomous AI Agents | Role-Based Intelligent Automation",
  description:
    "Build, configure, and orchestrate specialized AI agents with custom roles, grounded knowledge bases, and multi-channel deployment in Yedii.",
  alternates: { canonical: `${SITE_URL}/ai-agents` },
  openGraph: {
    title: "Autonomous AI Agents | Yedii",
    description: "Design role-specialized AI agents grounded on your company data with full workflow execution.",
    url: `${SITE_URL}/ai-agents`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii AI Agents" }],
  },
};

export default function AiAgentsPage() {
  return (
    <DedicatedPageTemplate
      hero={{
        title: "Build specialized AI agents grounded on your knowledge",
        subtitle:
          "Configure intelligent agents tailored to specific operational domains — customer support, technical troubleshooting, sales assistance, or internal knowledge triage. Define exact roles, assign isolated knowledge bases, and deploy everywhere.",
        primaryCta: { text: "Deploy an Agent in 5 Minutes", href: "https://app.yedii.com/signup" },
        secondaryCta: { text: "View Pricing & Plans", href: "/pricing" },
      }}
      heroBox={<AgentsOverviewBox />}
      mockPreview={<CreateAgentFlowPreview />}
      cta={{
        title: "Build your first specialized AI agent today",
        subtitle: "Deploy production-grade conversational agents in 10 minutes with our 14-day free trial.",
        primaryText: "Create an Agent Now",
        primaryHref: "https://app.yedii.com/signup",
      }}
    />
  );
}

