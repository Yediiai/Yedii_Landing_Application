import { CompetitorComparison } from "./types";

export const gorgiasComparison: CompetitorComparison = {
  id: "gorgias",
  slug: "yedii-vs-gorgias",
  name: "Gorgias",
  brandColor: "#1B1B1F",
  tagline: "Ticket-Volume E-Commerce Helpdesk vs. Predictable AI Support Platform",
  shortDescription:
    "Gorgias prices helpdesk plans by monthly ticket volume ($10–$900/mo) plus $0.85–$1.00 per AI Agent automated interaction. Yedii offers predictable flat-rate AI support across SaaS, e-commerce, and technical teams without per-resolution surcharges.",
  cardHighlights: [
    "No $0.85–$1.00 per-automated-interaction surcharge on top of ticket tiers",
    "Works across SaaS, technical docs, and e-commerce—not locked to one store stack",
    "Interactive AI Playground to test prompts and compare models before going live",
    "Predictable monthly pricing without ticket overage penalties",
  ],
  meta: {
    title: "Yedii vs Gorgias | AI Customer Support & Helpdesk Comparison",
    description:
      "Compare Yedii vs Gorgias side by side. Review Gorgias ticket-volume pricing, $0.85–$1.00 AI Agent per-interaction fees, features, and migration steps.",
    keywords: [
      "Yedii vs Gorgias",
      "Gorgias alternative",
      "Gorgias AI Agent pricing",
      "ecommerce AI support",
      "AI customer support platform",
    ],
  },
  hero: {
    title: "Yedii vs Gorgias: Which AI Customer Support Platform Is Right for You?",
    subtitle:
      "Comparing AI support costs for your growing store or SaaS? See how Yedii's flat-rate AI agents and multi-model playground compare to Gorgias's ticket-volume tiers and per-interaction AI fees.",
  },
  overview: {
    yediiSummary:
      "Yedii is a versatile AI customer support platform built for instant knowledge grounding over websites, catalogs, and PDFs—featuring an AI Playground, customizable widget Builder, unified Inbox, and real-time Analytics.",
    competitorSummary:
      "Gorgias is an e-commerce-focused helpdesk priced by monthly billable tickets (Starter $10/mo for 50 tickets, Basic $60/mo for 300, Pro $360/mo for 2,000, Advanced $900/mo for 5,000) with its AI Agent billed separately at ~$0.85–$1.00 per automated interaction.",
    coreDifference:
      "Gorgias charges both for monthly ticket volume and per AI-resolved interaction ($0.85–$1.00 each, with overages up to ~$1.50), whereas Yedii provides predictable flat monthly plans without per-resolution taxes.",
  },
  featureTable: [
    {
      name: "AI Resolution Pricing Model",
      category: "enterprise",
      yedii: {
        supported: true,
        label: "Flat Monthly Plan Quotas",
        detail: "No per-resolution surcharge when your AI agent resolves questions.",
      },
      competitor: {
        supported: "addon",
        label: "$0.85–$1.00 per AI Interaction",
        detail: "Billed per automated interaction on top of monthly ticket plan fees.",
      },
    },
    {
      name: "Knowledge Grounding (Docs, Catalogs & PDFs)",
      category: "knowledge",
      yedii: {
        supported: true,
        label: "Website, Sitemap & PDF RAG",
        detail: "Customizable embedding models and vector dimensions.",
      },
      competitor: {
        supported: true,
        label: "Help Center, Site & Guidance Docs",
        detail: "Pulls from Gorgias Help Center, store catalog, and custom Guidance.",
      },
    },
    {
      name: "AI Playground & Model Comparison",
      category: "core",
      yedii: {
        supported: true,
        label: "Single, Compare & Prompt Modes",
        detail: "Compare responses across leading LLMs before pushing to production.",
      },
      competitor: {
        supported: false,
        label: "Single-Vendor AI Agent Config",
        detail: "Uses Gorgias Skills and Guidance without multi-LLM comparison.",
      },
    },
    {
      name: "Deep Shopify / E-Commerce Order Actions",
      category: "integration",
      yedii: {
        supported: true,
        label: "REST API & Webhook Actions",
        detail: "Connects to store APIs via webhooks; native app store listings on roadmap.",
      },
      competitor: {
        supported: true,
        label: "Native Shopify & BigCommerce Actions",
        detail: "Built-in order edits, cancellations, refunds, and shipping updates.",
      },
    },
    {
      name: "Unified Inbox & Sentiment Analytics",
      category: "core",
      yedii: {
        supported: true,
        label: "Included in All Plans",
        detail: "Open/resolved inbox, AI summaries, sentiment, and country analytics.",
      },
      competitor: {
        supported: true,
        label: "Helpdesk Ticket Inbox",
        detail: "Includes up to 500 user seats on Basic+ with ticket-based billing.",
      },
    },
  ],
  aiCapabilities: [
    {
      dimension: "Scaling Economics",
      yedii:
        "Predictable monthly plans let you scale automated conversations during seasonal peaks without per-resolution surcharges.",
      competitor:
        "Automated interactions cost ~$0.85–$1.00 each (with overages around $1.50), on top of $60–$900/mo ticket tiers.",
      verdict: "Yedii avoids compounding ticket + AI interaction fees at scale.",
    },
    {
      dimension: "E-Commerce Order Workflows",
      yedii:
        "Answers sizing, shipping, return policy, and product questions from your site and PDFs, with webhook support for order lookups.",
      competitor:
        "Purpose-built native actions inside Shopify and BigCommerce for modifying or canceling orders.",
      verdict: "Gorgias has deeper native Shopify mutations; Yedii excels at flexible knowledge + predictable cost.",
    },
    {
      dimension: "Prompt & Model Control",
      yedii:
        "Test system prompts and compare multiple LLMs side by side in the AI Playground.",
      competitor:
        "Managed AI Agent configured via Skills and Guidance rules without model switching.",
      verdict: "Yedii gives teams full model and prompt transparency.",
    },
  ],
  pricing: {
    yedii: {
      platformName: "Yedii",
      startingPrice: "$29",
      billingPeriod: "per month (Starter tier) with predictable message quotas",
      aiPricingModel: "Flat monthly subscription—no per-resolved-interaction fees",
      planRestrictions: "Free tier available; Pro at $79/mo for growing teams",
      verificationDate: "December 2026",
      sourceUrl: "https://www.yedii.com/pricing",
      highlights: [
        "No $0.85–$1.00 per-interaction AI surcharge",
        "No $0.36–$0.40 per-ticket overage fees",
        "Includes AI Playground, Builder, Inbox, and Analytics",
      ],
    },
    competitor: {
      platformName: "Gorgias",
      startingPrice: "$10–$60/mo",
      billingPeriod: "Starter ($10/mo, 50 tickets) · Basic ($60/mo or $50/mo annual, 300 tickets) · Pro ($360/mo, 2,000) · Advanced ($900/mo, 5,000)",
      aiPricingModel: "~$0.85 to $1.00 per automated AI Agent interaction (in addition to monthly ticket plan)",
      planRestrictions: "Ticket overages cost $0.36–$0.40 per extra ticket; AI interaction overages can reach ~$1.50.",
      verificationDate: "December 2026",
      sourceUrl: "https://www.gorgias.com/pricing",
      highlights: [
        "Ticket-volume plans from $10/mo (50 tickets) to $900/mo (5,000 tickets)",
        "AI Agent billed separately per resolved interaction ($0.85–$1.00)",
        "Includes 500 user seats on Basic, Pro, and Advanced plans",
      ],
    },
    summary:
      "On Gorgias, 2,000 monthly tickets ($360/mo Pro) plus 1,000 AI Agent resolutions (~$900/mo) can exceed $1,250/month. Yedii keeps AI resolution costs predictable on flat monthly tiers.",
  },
  prosAndConsiderations: {
    yediiPros: [
      "No per-automated-interaction fees or ticket-volume overage penalties",
      "Works seamlessly across e-commerce, SaaS, and technical documentation",
      "Interactive AI Playground and visual Classic/Messenger Builder",
    ],
    yediiConsiderations: [
      "Native one-click Shopify order-mutation apps are on the roadmap (currently via webhooks/REST API)",
    ],
    competitorPros: [
      "Deep native integrations with Shopify, BigCommerce, and Magento",
      "Up to 500 team seats included on Basic+ helpdesk plans",
    ],
    competitorConsiderations: [
      "Dual billing: monthly ticket tiers plus $0.85–$1.00 per AI interaction",
      "Heavily specialized for e-commerce; less suited for SaaS/developer support",
    ],
  },
  whenToChoose: {
    chooseYedii: [
      "You want predictable monthly AI support pricing without per-interaction fees",
      "You support customers across product docs, policies, and store FAQs",
      "You want to test prompts and compare LLMs in an AI Playground",
    ],
    chooseCompetitor: [
      "You run a high-volume Shopify store that relies on native in-ticket order refunds and edits",
      "Your budget accounts for per-ticket and per-AI-interaction usage billing",
    ],
  },
  migrationSteps: [
    {
      step: "01",
      title: "Index Store & Policy Docs",
      desc: "Add your store URL, shipping FAQs, size guides, and return policies into Yedii.",
    },
    {
      step: "02",
      title: "Set Escalation & Tone Rules",
      desc: "Configure your support persona and escalation triggers for order-specific human review.",
    },
    {
      step: "03",
      title: "Test in AI Playground",
      desc: "Run sample WISMO, return, and sizing questions across models before going live.",
    },
    {
      step: "04",
      title: "Deploy Your Branded Widget",
      desc: "Match your storefront colors in the Yedii Builder and embed the widget snippet.",
    },
  ],
  faqs: [
    {
      question: "How does Yedii pricing differ from Gorgias AI Agent?",
      answer:
        "Gorgias charges a monthly ticket plan ($10–$900/mo) plus ~$0.85–$1.00 per automated AI interaction. Yedii uses flat monthly tiers with no per-resolution fees.",
    },
    {
      question: "Can Yedii answer shipping, return, and product sizing questions?",
      answer:
        "Yes. Upload your store policies, size charts, and product catalogs, and Yedii delivers grounded answers 24/7.",
    },
    {
      question: "Can we connect Yedii to our order management system?",
      answer:
        "Yes. Yedii supports REST APIs and webhooks for custom order lookups, alongside a unified Inbox for human escalation.",
    },
    {
      question: "How fast can we launch Yedii on our storefront?",
      answer:
        "Most teams index their store pages, customize the widget in the Builder, and go live in under 10 minutes.",
    },
  ],
};
