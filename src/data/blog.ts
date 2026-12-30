export type BlogPostStatus = "published" | "draft";

export const SHOW_BLOG_SECTIONS = false;

export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  status: BlogPostStatus;
  featured?: boolean;
  author: {
    name: string;
    role: string;
  };
  sections: BlogPostSection[];
}

export const BLOG_CATEGORIES = [
  "All",
  "Product",
  "Engineering",
  "Tutorials",
  "Architecture",
  "Security",
  "Case Studies",
  "Company",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  // =========================================================================
  // NEW PRE-LAUNCH DRAFTS (Keep as "draft" until approved)
  // =========================================================================
  {
    slug: "why-were-building-yedii",
    title: "Why we're building Yedii",
    excerpt:
      "Traditional support tools bolt AI onto legacy ticketing queues. We are building Yedii to give teams an AI-first support platform with full control over models, knowledge sources, and widget design.",
    category: "Company",
    date: "TODO: Publish date",
    readTime: "TODO: Read time",
    status: "draft",
    featured: true,
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "The gap in existing support tools",
        paragraphs: [
          "Most customer support platforms were designed around manual ticket routing and human-only queues, with AI added later as a rigid add-on. Teams often have little control over which underlying models are used, how their documentation is indexed, or how the assistant behaves before it goes live.",
          "TODO: Add founder perspective or specific origin story for why the team started building Yedii.",
        ],
      },
      {
        heading: "An AI-first platform with developer and team control",
        paragraphs: [
          "Yedii brings together agent configuration, website and PDF knowledge ingestion, an interactive AI Playground for testing prompts and comparing models side-by-side, a customizable website widget builder, a shared team Inbox, and conversation analytics.",
          "TODO: Confirm target launch audience and key positioning statement.",
        ],
      },
    ],
  },
  {
    slug: "what-you-can-do-with-yedii-at-launch",
    title: "What you can do with Yedii at launch",
    excerpt:
      "A walkthrough of the core capabilities available on day one: AI Agents, Data Sources, AI Playground, Website Widget Builder, Team Inbox, and Analytics.",
    category: "Product",
    date: "TODO: Publish date",
    readTime: "TODO: Read time",
    status: "draft",
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "Build and train AI Agents",
        paragraphs: [
          "Create AI agents with a custom name, description, and role. Connect your own business knowledge using website crawling, sitemaps, or uploaded PDFs, and choose the embedding model and vector dimensions that fit your setup.",
        ],
      },
      {
        heading: "Test in the AI Playground",
        paragraphs: [
          "Before deploying to visitors, test your agent in Single Model mode or Model Comparison mode side-by-side, edit system prompts, and review responses directly inside the Playground.",
        ],
      },
      {
        heading: "Customize the website widget, Inbox, and Analytics",
        paragraphs: [
          "Style your embeddable chat widget in the Builder—switching between Classic chat and Messenger home layouts, adjusting colors, typography, and corner radius (Soft, Round, Pill, or Sharp)—and manage live conversations in the shared Inbox with Open/Resolved filters, AI summaries, sentiment, and visitor location.",
          "Track conversation and message volume, AI resolution and confidence, sentiment and user satisfaction, and usage by country in Analytics.",
          "TODO: Confirm whether any additional launch-day integrations or plan limits should be listed here.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-your-first-support-agent",
    title: "How to build your first support agent",
    excerpt:
      "Step-by-step guide to creating an agent, attaching your website or PDF knowledge sources, testing responses in the AI Playground, and embedding the widget.",
    category: "Tutorials",
    date: "TODO: Publish date",
    readTime: "TODO: Read time",
    status: "draft",
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "1. Create your agent and define its role",
        paragraphs: [
          "Start by naming your agent, adding a short description, and choosing its role so the assistant knows how to greet visitors and handle support questions.",
          "TODO: Confirm exact list of selectable role presets at launch.",
        ],
      },
      {
        heading: "2. Connect your Data Sources",
        paragraphs: [
          "Add your website URL, sitemap, or PDF documents as knowledge sources. Select your preferred embedding provider and vector dimensions to index your content for semantic retrieval.",
        ],
      },
      {
        heading: "3. Test in the AI Playground and deploy",
        paragraphs: [
          "Use the AI Playground to refine your system prompt and compare model outputs before publishing. Once satisfied, configure your widget appearance in the Builder and paste the widget script tag onto your site.",
          "TODO: Confirm exact onboarding checklist order and any workspace limits.",
        ],
      },
    ],
  },
  {
    slug: "how-to-prepare-documents-for-an-ai-agent",
    title: "How to prepare documents for an AI agent",
    excerpt:
      "Practical tips for structuring websites, sitemaps, and PDFs so semantic indexing retrieves accurate answers for your customers.",
    category: "Tutorials",
    date: "TODO: Publish date",
    readTime: "TODO: Read time",
    status: "draft",
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "Choose clean, up-to-date sources",
        paragraphs: [
          "Yedii indexes websites, sitemaps, and PDFs into vector representations for semantic retrieval. Keeping your help pages and PDFs focused on current product behavior reduces conflicting answers.",
        ],
      },
      {
        heading: "Structure headings and tables clearly",
        paragraphs: [
          "Use clear section headings, concise paragraphs, and plain text for policies, pricing, and troubleshooting steps rather than embedding critical instructions inside screenshots or scanned images.",
          "TODO: Confirm supported file size limits, maximum page/URL counts, and any additional file formats beyond PDF and websites at launch.",
        ],
      },
    ],
  },
  {
    slug: "how-yedii-handles-your-data",
    title: "How Yedii handles your data",
    excerpt:
      "An overview of how knowledge sources, embeddings, and conversation data are processed in Yedii.",
    category: "Security",
    date: "TODO: Publish date",
    readTime: "TODO: Read time",
    status: "draft",
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "Knowledge ingestion and vector embeddings",
        paragraphs: [
          "When you connect a website, sitemap, or PDF, Yedii converts those documents into vector embeddings using your configured embedding provider and vector dimensions so your agent can retrieve relevant context.",
        ],
      },
      {
        heading: "Data retention, model providers, and compliance",
        paragraphs: [
          "TODO: Confirm data retention windows, encryption details, whether customer data is excluded from model training across supported providers, hosting region(s), and any formal compliance certifications (do not publish without legal/security sign-off).",
        ],
      },
    ],
  },
  {
    slug: "yedii-launch-announcement",
    title: "Yedii launch announcement",
    excerpt:
      "Introducing Yedii—our AI-powered customer support platform. Join the waitlist for early access and launch updates.",
    category: "Company",
    date: "TODO: Launch date",
    readTime: "TODO: Read time",
    status: "draft",
    author: {
      name: "TODO: Author name",
      role: "TODO: Author role",
    },
    sections: [
      {
        heading: "What is launching",
        paragraphs: [
          "Yedii brings AI Agents, Data Sources (websites, sitemaps, PDFs), the AI Playground, the customizable Website Widget Builder, a shared Team Inbox, and Analytics together in one platform.",
          "TODO: Confirm official launch date, pricing/free plan details, and early-access availability.",
        ],
      },
      {
        heading: "How to get started",
        paragraphs: [
          "TODO: Add final launch signup URL, onboarding instructions, and any launch-day offer once confirmed.",
        ],
      },
    ],
  },

  // =========================================================================
  // EXISTING POSTS SET TO DRAFT (Preserved, not deleted)
  // =========================================================================
  {
    slug: "scaling-multi-agent-rag-support",
    title: "How We Scaled Multi-Agent Hybrid RAG for Enterprise Support With Zero Hallucinations",
    excerpt:
      "A deep architectural breakdown of our dual-index vector retrieval, cross-encoder reranking, and citation verification mechanisms that prevent hallucination in mission-critical customer support.",
    category: "Architecture",
    date: "October 28, 2026",
    readTime: "8 min read",
    status: "draft",
    author: {
      name: "Alex Vance",
      role: "Head of AI Engineering",
    },
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "A deep architectural breakdown of our dual-index vector retrieval, cross-encoder reranking, and citation verification mechanisms that prevent hallucination in mission-critical customer support.",
        ],
      },
    ],
  },
  {
    slug: "whatsapp-business-api-ai-agent-guide",
    title: "Connecting WhatsApp Business API to Autonomous Customer Support Agents",
    excerpt:
      "Step-by-step implementation guide to handle 10,000+ daily WhatsApp customer queries with sub-second latency and verified knowledge bases.",
    category: "Tutorials",
    date: "October 12, 2026",
    readTime: "5 min read",
    status: "draft",
    author: { name: "Marcus Chen", role: "DevRel Lead" },
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Step-by-step implementation guide to handle 10,000+ daily WhatsApp customer queries with sub-second latency and verified knowledge bases.",
        ],
      },
    ],
  },
  {
    slug: "enterprise-data-privacy-llm-security",
    title: "Enterprise Data Privacy in the LLM Era: Zero Retention, SOC 2, and Single-Tenant VPCs",
    excerpt:
      "How security-conscious organizations deploy AI support agents without risking proprietary knowledge or PII leaks to public foundation models.",
    category: "Security",
    date: "September 29, 2026",
    readTime: "7 min read",
    status: "draft",
    author: { name: "Sarah Jenkins", role: "VP of Security & Compliance" },
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "How security-conscious organizations deploy AI support agents without risking proprietary knowledge or PII leaks to public foundation models.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-support-benchmarks-csat",
    title: "E-commerce Support Benchmarks: Measuring Resolution Time vs. Customer CSAT",
    excerpt:
      "We analyzed 250,000 e-commerce support interactions to discover the exact threshold where automation boosts CSAT instead of frustrating shoppers.",
    category: "Case Studies",
    date: "September 15, 2026",
    readTime: "9 min read",
    status: "draft",
    author: { name: "David Miller", role: "Product Analytics" },
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "We analyzed 250,000 e-commerce support interactions to discover the exact threshold where automation boosts CSAT instead of frustrating shoppers.",
        ],
      },
    ],
  },

  // =========================================================================
  // REMAINING EXISTING POSTS (Unchanged, pending user confirmation)
  // =========================================================================
  {
    slug: "why-chatbots-fail-technical-support",
    title: "Why Traditional Chatbots Fail at Technical Support (And How Agentic Workflows Fix It)",
    excerpt:
      "Static decision trees fail when users paste error stacks. Learn how step-by-step reasoning agents debug code and parse server logs in real time.",
    category: "Engineering",
    date: "October 19, 2026",
    readTime: "6 min read",
    status: "published",
    author: { name: "Elena Rostova", role: "Staff AI Researcher" },
    sections: [
      {
        heading: "Why static decision trees break down",
        paragraphs: [
          "Static decision trees fail when users paste error stacks. Learn how step-by-step reasoning agents debug code and parse server logs in real time.",
          "TODO: Expand full article body once claims and author are confirmed.",
        ],
      },
    ],
  },
  {
    slug: "semantic-chunking-vs-fixed-window-rag",
    title: "Semantic Chunking vs. Fixed Window Ingestion for Product Documentation",
    excerpt:
      "Why fixed 512-token chunks destroy code blocks and markdown tables in technical docs, and how AST-aware parsing improves retrieval precision by 42%.",
    category: "Engineering",
    date: "August 28, 2026",
    readTime: "6 min read",
    status: "published",
    author: { name: "Alex Vance", role: "Head of AI Engineering" },
    sections: [
      {
        heading: "Preserving structure in technical docs",
        paragraphs: [
          "Why fixed 512-token chunks destroy code blocks and markdown tables in technical docs, and how AST-aware parsing improves retrieval precision by 42%.",
          "TODO: Expand full article body once numbers, claims, and author are confirmed.",
        ],
      },
    ],
  },
  {
    slug: "proactive-customer-success-shift",
    title: "The Shift from Reactive Ticketing to Autonomous Proactive Customer Success",
    excerpt:
      "How modern SaaS companies detect user struggle states before churn tickets are opened, turning customer success into an automated growth engine.",
    category: "Product",
    date: "August 14, 2026",
    readTime: "5 min read",
    status: "published",
    author: { name: "Elena Rostova", role: "Staff AI Researcher" },
    sections: [
      {
        heading: "Moving beyond reactive queues",
        paragraphs: [
          "How modern SaaS companies detect user struggle states before churn tickets are opened, turning customer success into an automated growth engine.",
          "TODO: Expand full article body once claims and author are confirmed.",
        ],
      },
    ],
  },
];

export function getPublishedBlogPosts(): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.status === "published");
}

export function getDraftBlogPosts(): BlogPost[] {
  return BLOG_POSTS.filter((post) => post.status === "draft");
}

export function getFeaturedBlogPost(): BlogPost | null {
  const published = getPublishedBlogPosts();
  if (published.length === 0) return null;
  return published.find((post) => post.featured) ?? published[0];
}

export function getVisibleBlogCategories(): string[] {
  const published = getPublishedBlogPosts();
  const activeCategories = new Set(published.map((post) => post.category));
  return BLOG_CATEGORIES.filter(
    (cat) => cat === "All" || (cat !== "Case Studies" && activeCategories.has(cat))
  );
}

export function getPublishedBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(
    (post) => post.slug === slug && post.status === "published"
  );
}
