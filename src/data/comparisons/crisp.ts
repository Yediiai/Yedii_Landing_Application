import { CompetitorComparison } from "./types";

export const crispComparison: CompetitorComparison = {
  id: "crisp",
  slug: "yedii-vs-crisp",
  name: "Crisp",
  brandColor: "#1972F5",
  tagline: "Omnichannel Team Chat Suite vs. AI-First Support & RAG Platform",
  shortDescription:
    "Crisp provides a shared omnichannel inbox with its Hugo AI agent gated by per-tier credit allowances ($5–$75/mo). Yedii puts knowledge-grounded AI agents, multi-model playground testing, and customizable widget layouts at the center.",
  cardHighlights: [
    "Dedicated AI Playground with side-by-side model comparison and prompt tuning",
    "Configurable embedding models and custom vector dimensions for RAG accuracy",
    "Transparent AI usage without hitting $5–$75/mo Hugo AI credit caps",
    "Built-in Classic and Messenger home widget layouts in one visual builder",
  ],
  meta: {
    title: "Yedii vs Crisp | AI Customer Support Platform Comparison",
    description:
      "Compare Yedii vs Crisp side by side. Explore Crisp Mini, Essentials, and Plus pricing, Hugo AI credits, AI Playground testing, and migration steps.",
    keywords: [
      "Yedii vs Crisp",
      "Crisp chat alternative",
      "Crisp pricing comparison",
      "Hugo AI vs Yedii",
      "AI customer support",
    ],
  },
  hero: {
    title: "Yedii vs Crisp: Which AI Customer Support Platform Is Right for You?",
    subtitle:
      "Looking at Crisp for live chat and Hugo AI? See how Yedii's AI-first agent architecture, multi-model playground, and semantic RAG compare to Crisp's workspace tiers.",
  },
  overview: {
    yediiSummary:
      "Yedii is purpose-built for AI-first customer support: train specialized agents on your websites and PDFs with custom vector dimensions, benchmark models in the AI Playground, and manage escalations in a unified Inbox.",
    competitorSummary:
      "Crisp is a flat-rate shared inbox and omnichannel messaging suite (Free, Mini $45/mo, Essentials $95/mo, Plus $295/mo) with its Hugo AI agent layered on top via monthly AI credit allowances.",
    coreDifference:
      "Crisp treats AI as a credit-capped add-on inside a traditional live-chat suite (requiring the $295/mo Plus plan for white-labeling and full AI Copilot), whereas Yedii makes AI grounding, model testing, and widget customization core to every workspace.",
  },
  featureTable: [
    {
      name: "Knowledge-Grounded RAG & Vector Config",
      category: "knowledge",
      yedii: {
        supported: true,
        label: "Custom Embeddings & Dimensions",
        detail: "Choose embedding providers and vector dimensions for optimal retrieval.",
      },
      competitor: {
        supported: true,
        label: "Website, PDF, CSV & Knowledge Base",
        detail: "Trains Hugo AI on web pages, files, and Crisp Helpdesk articles.",
      },
    },
    {
      name: "Side-by-Side AI Model Comparison",
      category: "core",
      yedii: {
        supported: true,
        label: "Interactive AI Playground",
        detail: "Test single models, compare responses side by side, and edit system prompts.",
      },
      competitor: {
        supported: false,
        label: "Automated Model Routing Only",
        detail: "Uses multi-model routing internally without a side-by-side testing playground.",
      },
    },
    {
      name: "Unified Inbox & AI Summaries",
      category: "core",
      yedii: {
        supported: true,
        label: "Built-in Inbox & Sentiment",
        detail: "Open/resolved filters, AI summaries, sentiment, and visitor location.",
      },
      competitor: {
        supported: true,
        label: "Omnichannel Shared Inbox",
        detail: "Social & WhatsApp channels available from Essentials ($95/mo) upward.",
      },
    },
    {
      name: "White-Label / Remove Branding",
      category: "customization",
      yedii: {
        supported: true,
        label: "Visual Builder & Custom Theme",
        detail: "Classic and Messenger home layouts with full color and typography control.",
      },
      competitor: {
        supported: "addon",
        label: "Requires Plus Plan ($295/mo)",
        detail: "Crisp branding removal is only included on the $295/mo Plus tier.",
      },
    },
    {
      name: "AI Usage Allowance",
      category: "enterprise",
      yedii: {
        supported: true,
        label: "Predictable Monthly Message Quotas",
        detail: "Designed for high-volume autonomous AI resolution.",
      },
      competitor: {
        supported: "partial",
        label: "Tiered Hugo AI Credits",
        detail: "Includes ~$5/mo on Mini, ~$25/mo on Essentials, ~$75/mo on Plus.",
      },
    },
  ],
  aiCapabilities: [
    {
      dimension: "Prompt & Model Testing",
      yedii:
        "Full AI Playground with Single Model, Model Comparison, and System Prompt testing before publishing changes.",
      competitor:
        "Provides visual workflow builders and observability logs, but no side-by-side LLM comparison playground.",
      verdict: "Yedii gives teams direct control over model quality before launch.",
    },
    {
      dimension: "AI Credit Allowances",
      yedii:
        "Built from the ground up for AI support volume with predictable monthly tiers.",
      competitor:
        "Lower tiers include small Hugo AI credit pools (~$5/mo on Mini, ~$25/mo on Essentials) before overages apply.",
      verdict: "Yedii scales more predictably for AI-heavy support teams.",
    },
    {
      dimension: "Widget Experience",
      yedii:
        "Switch between Classic chat and Messenger home layouts with live preview in the Builder.",
      competitor:
        "Customizable chatbox with helpdesk integration; white-labeling requires the $295/mo Plus plan.",
      verdict: "Yedii offers modern Messenger-style home layouts without a $295/mo gate.",
    },
  ],
  pricing: {
    yedii: {
      platformName: "Yedii",
      startingPrice: "$29",
      billingPeriod: "per month (Starter tier) with predictable AI message quotas",
      aiPricingModel: "AI-first monthly plans with Playground, Builder, Inbox, and Analytics included",
      planRestrictions: "Free tier available; Pro at $79/mo for scaling teams",
      verificationDate: "December 2026",
      sourceUrl: "https://www.yedii.com/pricing",
      highlights: [
        "AI Playground & side-by-side model comparison included",
        "Classic & Messenger home widget layouts included",
        "Unified Inbox with AI summaries & sentiment",
      ],
    },
    competitor: {
      platformName: "Crisp",
      startingPrice: "$45/mo",
      billingPeriod: "Free ($0, 2 seats) · Mini ($45/mo, 4 seats) · Essentials ($95/mo, 10 seats) · Plus ($295/mo, 20 seats)",
      aiPricingModel: "Hugo AI credits bundled by tier (~$5/mo on Mini, ~$25/mo on Essentials, ~$75/mo on Plus)",
      planRestrictions: "Omnichannel social/WhatsApp inbox requires Essentials ($95/mo); white-label and AI Copilot require Plus ($295/mo).",
      verificationDate: "December 2026",
      sourceUrl: "https://crisp.chat/en/pricing/",
      highlights: [
        "Flat workspace pricing with included agent seats (2 to 20 seats)",
        "Essentials ($95/mo) unlocks omnichannel inbox and workflow builder",
        "Plus ($295/mo) unlocks white-label, ticketing, and AI Copilot",
      ],
    },
    summary:
      "Crisp is cost-effective if you primarily want a human live-chat inbox for 4–10 agents, but white-labeling and full AI Copilot require the $295/mo Plus tier. Yedii delivers AI-first grounding, model comparison, and customizable layouts from $29/mo.",
  },
  prosAndConsiderations: {
    yediiPros: [
      "Built-in AI Playground for prompt and model benchmarking",
      "Custom embedding model and vector dimension configuration",
      "Classic and Messenger home widget layouts without a $295/mo tier gate",
    ],
    yediiConsiderations: [
      "Focuses on AI-first support automation rather than social DM marketing campaigns",
    ],
    competitorPros: [
      "Generous seat allowances on flat workspace plans (4–20 seats)",
      "Broad social channel coverage (Instagram, Telegram, Messenger) on Essentials+",
    ],
    competitorConsiderations: [
      "White-labeling and AI Copilot require the $295/mo Plus plan",
      "Hugo AI credits are modest on Mini ($5/mo) and Essentials ($25/mo)",
    ],
  },
  whenToChoose: {
    chooseYedii: [
      "Your priority is high-accuracy AI resolution backed by RAG and model testing",
      "You want to compare LLMs side by side and fine-tune system prompts",
      "You want a modern Messenger home or Classic chat widget from $29/mo",
    ],
    chooseCompetitor: [
      "You need a flat-rate shared inbox for 10+ human agents handling Instagram/Telegram DMs",
      "AI automation is secondary to live human chat routing",
    ],
  },
  migrationSteps: [
    {
      step: "01",
      title: "Import Crisp Knowledge & URLs",
      desc: "Connect your website, help center URLs, and PDFs in Yedii's knowledge base setup.",
    },
    {
      step: "02",
      title: "Configure Role & Model",
      desc: "Pick your agent role, embedding model, and system prompt instructions.",
    },
    {
      step: "03",
      title: "Validate in AI Playground",
      desc: "Test common customer questions across models before embedding on your site.",
    },
    {
      step: "04",
      title: "Embed the Yedii Widget",
      desc: "Style your Classic or Messenger home widget in the Builder and deploy with one script tag.",
    },
  ],
  faqs: [
    {
      question: "How does Yedii compare to Crisp's Hugo AI?",
      answer:
        "Hugo AI is bundled with $5–$75/mo credit limits inside Crisp's workspace plans, while Yedii is built AI-first with configurable RAG, side-by-side model comparison, and predictable monthly quotas.",
    },
    {
      question: "Do I need a $295/mo plan to customize my widget in Yedii?",
      answer:
        "No. Yedii includes its visual Builder with Classic and Messenger home layouts, custom colors, typography, and launcher controls on standard plans.",
    },
    {
      question: "Does Yedii still support human takeover?",
      answer:
        "Yes. Every Yedii workspace includes a unified Inbox with Open/Resolved filters, AI summaries, and sentiment tracking for human follow-up.",
    },
    {
      question: "Can I migrate my help center articles from Crisp?",
      answer:
        "Yes. Point Yedii's web crawler at your help center URL or sitemap to index all articles automatically.",
    },
  ],
};
