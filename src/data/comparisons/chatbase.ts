import { CompetitorComparison } from "./types";

export const chatbaseComparison: CompetitorComparison = {
  id: "chatbase",
  slug: "yedii-vs-chatbase",
  name: "Chatbase",
  brandColor: "#18181B",
  tagline: "Credit-Metered AI Chatbot Builder",
  shortDescription:
    "Chatbase offers a chatbot builder priced around monthly message credits and per-model credit multipliers. Yedii combines autonomous AI agents, a unified team inbox, analytics, and multi-model testing in one support workspace.",
  cardHighlights: [
    "No per-model credit multipliers (2x–5x credits) or action-doubling penalties",
    "Includes unified team Inbox & sentiment analytics out of the box",
    "Interactive side-by-side AI Playground for model and prompt testing",
    "No $99/mo add-on required to remove platform branding",
  ],
  meta: {
    title: "Yedii vs Chatbase | AI Customer Support & Chatbot Comparison",
    description:
      "Compare Yedii vs Chatbase side by side. Review message credit multipliers, team inbox, AI Playground, pricing, and migration steps.",
    keywords: [
      "Yedii vs Chatbase",
      "Chatbase alternative",
      "Chatbase pricing comparison",
      "AI customer support platform",
      "custom AI chatbot",
    ],
  },
  hero: {
    title: "Which AI Customer Support Platform Is Right for You?",
    subtitle:
      "Building AI chatbots from your own knowledge base? Discover how Yedii compares with Chatbase on pricing, team collaboration, AI testing, and customer support — all in one platform.",
  },
  overview: {
    yediiSummary:
      "Yedii is a unified AI customer support platform that brings together specialized AI agents, hybrid vector RAG for website and PDF knowledge, an interactive AI Playground, a shared team Inbox with AI-generated conversation summaries, and real-time support analytics — all in one platform.",
    competitorSummary:
      "Chatbase focuses on building custom AI chatbots trained on business data, with usage-based monthly message credits. Credit consumption can vary depending on the AI model selected and the features used, making usage and costs important considerations as support requirements grow.",
    coreDifference:
      "Chatbase focuses on standalone embeddable chatbots with credit multipliers per model and action, whereas Yedii provides a complete support workflow—from playground testing to human inbox handoff and analytics.",
  },
  featureTable: [
    {
      name: "AI Agent Knowledge Grounding (Web & PDFs)",
      category: "core",
      yedii: {
        supported: true,
        label: "Website, Sitemap & PDF RAG",
        detail: "Configurable embedding models and vector dimensions with source citations.",
      },
      competitor: {
        supported: true,
        label: "Files, Text, Websites & Q&A",
        detail: "Training storage limits vary by plan (e.g., 40 MB on Basic).",
      },
    },
    {
      name: "Multi-Model Testing Playground",
      category: "core",
      yedii: {
        supported: true,
        label: "Single, Compare & Prompt Modes",
        detail: "Test and compare frontier models side by side before deploying.",
      },
      competitor: {
        supported: "partial",
        label: "Model Selector with Credit Multipliers",
        detail: "Higher-tier models consume 2 to 5 message credits per reply.",
      },
    },
    {
      name: "Unified Human Team Inbox",
      category: "core",
      yedii: {
        supported: true,
        label: "Built-in Team Inbox",
        detail: "Open/resolved filters, AI conversation summaries, and visitor location.",
      },
      competitor: {
        supported: false,
        label: "Human Handoff via Integrations",
        detail: "Relies on external helpdesk integrations rather than a native team inbox.",
      },
    },
    {
      name: "Widget Layout & Visual Builder",
      category: "customization",
      yedii: {
        supported: true,
        label: "Classic & Messenger Home Layouts",
        detail: "Live visual builder for colors, typography, radius, and launcher styles.",
      },
      competitor: {
        supported: "partial",
        label: "Theme & Branding ($99/mo Add-on)",
        detail: "Removing 'Powered By Chatbase' branding is a $99/mo add-on.",
      },
    },
    {
      name: "Resolution & Sentiment Analytics",
      category: "enterprise",
      yedii: {
        supported: true,
        label: "Native Analytics Suite",
        detail: "Tracks resolution rate, confidence scores, sentiment, and country usage.",
      },
      competitor: {
        supported: "partial",
        label: "Chat Logs & Plan-Gated Analytics",
        detail: "Advanced analytics are gated to higher tiers such as Business.",
      },
    },
    {
      name: "Pricing Predictability",
      category: "enterprise",
      yedii: {
        supported: true,
        label: "Predictable Monthly Quotas",
        detail: "Clear monthly plans without per-model credit multipliers.",
      },
      competitor: {
        supported: "addon",
        label: "Credit Multipliers & Add-ons",
        detail: "2–5x credits for premium LLMs, 2x for actions, $25/mo per extra agent.",
      },
    },
  ],
  aiCapabilities: [
    {
      dimension: "Model Usage & Costing",
      yedii:
        "Switch between frontier models in the Playground and deploy without 2x–5x per-reply credit multipliers.",
      competitor:
        "Default models use 1 credit/reply, mid-tier models use 2 credits, and flagship models use 4–5 credits (doubled when Actions run).",
      verdict: "Yedii keeps monthly usage predictable across models.",
    },
    {
      dimension: "Human Escalation & Inbox",
      yedii:
        "Includes a built-in Inbox with AI summaries, sentiment tracking, and visitor metadata for seamless human takeover.",
      competitor:
        "Focused on standalone bot responses; full human inbox workflows require connecting external tools like Zendesk or Slack.",
      verdict: "Yedii unifies AI deflection and human support in one app.",
    },
    {
      dimension: "Widget Customization",
      yedii:
        "Includes both Classic chat and Messenger home layouts with full control over colors, typography, and launcher behavior.",
      competitor:
        "Provides chat widget styling, with white-label branding removal priced at $99/month.",
      verdict: "Yedii gives richer layout flexibility out of the box.",
    },
  ],
  pricing: {
    yedii: {
      platformName: "Yedii",
      startingPrice: "$29",
      billingPeriod: "per month (Starter tier) with predictable message quotas",
      aiPricingModel: "Flat monthly plans with built-in Inbox, Playground, Builder, and Analytics",
      planRestrictions: "Free tier available; Pro at $79/mo includes higher quotas and API access",
      verificationDate: "December 2026",
      sourceUrl: "https://www.yedii.com/pricing",
      highlights: [
        "No 2x–5x credit multipliers for flagship models",
        "Built-in unified Inbox and Analytics included",
        "Classic & Messenger home widget layouts included",
      ],
    },
    competitor: {
      platformName: "Chatbase",
      startingPrice: "$40/mo",
      billingPeriod: "Hobby ($40/mo monthly, ~$32/mo yearly) · Basic ($150/mo) · Business ($500/mo)",
      aiPricingModel: "Message credits per month (700 on Hobby, 4,000 on Basic, 15,000 on Business) with 1–5x model multipliers",
      planRestrictions: "Unused credits do not roll over. Removing branding costs $99/mo; extra AI agents cost $25/mo each; actions double credit cost.",
      verificationDate: "December 2026",
      sourceUrl: "https://www.chatbase.co/pricing",
      highlights: [
        "Hobby: $40/mo for 700 message credits and 1 AI agent",
        "Basic: $150/mo for 4,000 credits and unlimited team seats",
        "Add-ons: $99/mo branding removal, $25/mo per extra agent",
      ],
    },
    summary:
      "Chatbase's entry Hobby plan starts at $40/mo for 700 credits, and using flagship models or AI actions multiplies credit consumption by 2x–5x. Yedii delivers predictable monthly pricing with a built-in team Inbox, Analytics, and Playground.",
  },
  prosAndConsiderations: {
    yediiPros: [
      "Unified Inbox, AI Playground, Builder, and Analytics in one workspace",
      "No per-model credit multipliers or $99/mo branding-removal fee",
      "Configurable embedding models and vector dimensions",
    ],
    yediiConsiderations: [
      "Focused on customer support and knowledge-grounded agents rather than general-purpose consumer bots",
    ],
    competitorPros: [
      "Quick standalone widget setup for simple Q&A bots",
      "Supports training from website URLs, files, and helpdesk integrations on higher plans",
    ],
    competitorConsiderations: [
      "Credits do not roll over and flagship models/actions consume 2x–5x credits",
      "Extra agents ($25/mo) and branding removal ($99/mo) add recurring costs",
      "No native full-featured team support inbox",
    ],
  },
  whenToChoose: {
    chooseYedii: [
      "You want AI agents, a human team Inbox, Analytics, and a Widget Builder in one platform",
      "You want to test and run flagship LLMs without 2x–5x credit multipliers",
      "You need both Classic chat and Messenger home widget layouts",
    ],
    chooseCompetitor: [
      "You only need a standalone Q&A chatbot with minimal inbox workflows",
      "Your monthly volume fits comfortably within 700–4,000 single-credit replies",
    ],
  },
  migrationSteps: [
    {
      step: "01",
      title: "Connect Your Knowledge Sources",
      desc: "Add your website URLs, sitemaps, or PDF documents directly in Yedii's Create Your Agent wizard.",
    },
    {
      step: "02",
      title: "Set System Prompt & Role",
      desc: "Copy your existing system instructions into Yedii and choose your agent role and embedding model.",
    },
    {
      step: "03",
      title: "Benchmark in AI Playground",
      desc: "Compare model outputs side by side in the AI Playground to verify accuracy and tone.",
    },
    {
      step: "04",
      title: "Replace the Embed Script",
      desc: "Customize your widget in the Builder and swap the script tag on your site in under 5 minutes.",
    },
  ],
  faqs: [
    {
      question: "How does Yedii pricing compare to Chatbase message credits?",
      answer:
        "Chatbase bills in monthly message credits where flagship models use 4–5 credits and AI actions double the cost. Yedii offers predictable monthly plans without per-model credit multipliers.",
    },
    {
      question: "Does Yedii include a human support inbox?",
      answer:
        "Yes. Yedii includes a unified Inbox with Open/Resolved filters, AI conversation summaries, sentiment tracking, and visitor location—features Chatbase delegates to third-party helpdesks.",
    },
    {
      question: "Can I migrate my existing website and PDF knowledge from Chatbase?",
      answer:
        "Yes. Simply point Yedii to your website or sitemap and upload your PDFs; semantic indexing completes in minutes.",
    },
    {
      question: "Can I test multiple LLMs before deploying to my website?",
      answer:
        "Yes. Yedii's AI Playground lets you test single models, compare two models side by side, and refine system prompts before going live.",
    },
  ],
};
