export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: "Backend & Leadership" | "Frontend" | "DevOps" | "Design" | "Security";
  iconName: "server" | "layout" | "cloud" | "palette" | "shield";
  bio: string;
  highlights: string[];
  accentBadge: string;
  linkedinUrl?: string;
}

export interface EngineeringPillar {
  number: string;
  title: string;
  description: string;
  iconName: "cpu" | "layers" | "shield";
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "prashant-talele",
    name: "Prashant Talele",
    initials: "PT",
    role: "Founder & Backend Architect",
    department: "Backend & Leadership",
    iconName: "server",
    bio: "Leads Yedii's technical vision and core backend engineering—architecting multi-model LLM orchestration, hybrid RAG pipelines, scalable APIs, and enterprise-grade data workflows.",
    highlights: ["Backend Architecture", "LLM & RAG Pipelines", "API & Data Systems"],
    accentBadge: "Founder",
    linkedinUrl:
      process.env.NEXT_PUBLIC_PRASHANT_LINKEDIN_URL ||
      "https://www.linkedin.com/in/prashant-talele-b473b8176/",
  },
  {
    id: "ansari-rehan",
    name: "Rehan Ansari",
    initials: "RA",
    role: "Frontend Engineer",
    department: "Frontend",
    iconName: "layout",
    bio: "Designs and builds Yedii's customer-facing interfaces—from the interactive AI Playground and live Widget Builder to high-conversion landing experiences and responsive UI systems.",
    highlights: ["Next.js & React", "Interactive Builder UI", "Design Systems"],
    accentBadge: "Frontend",
    linkedinUrl:
      process.env.NEXT_PUBLIC_REHAN_LINKEDIN_URL ||
      "https://www.linkedin.com/in/rehan-ansari-5a49b1316/",
  },
  {
    id: "rutik-khairnar",
    name: "Rutik Khairnar",
    initials: "RK",
    role: "DevOps & Cloud Engineer",
    department: "DevOps",
    iconName: "cloud",
    bio: "Owns cloud infrastructure, automated CI/CD pipelines, container orchestration, and observability—ensuring zero-downtime releases, low latency, and hardened production security.",
    highlights: ["Cloud Infrastructure", "CI/CD Automation", "Security & Uptime"],
    accentBadge: "DevOps",
    linkedinUrl:
      process.env.NEXT_PUBLIC_RUTIK_LINKEDIN_URL ||
      "https://www.linkedin.com/in/rutik-khairnar/",
  },
  {
    id: "figma-designer",
    name: "Ayushi Gupta",
    initials: "AG",
    role: "UI/UX & Figma Designer",
    department: "Design",
    iconName: "palette",
    bio: "Crafts Yedii's visual language in Figma—shaping clean component libraries, interactive user flows, and intuitive layouts across the widget builder, playground, and analytics.",
    highlights: ["Figma Design Systems", "UI/UX Prototyping", "Visual Consistency"],
    accentBadge: "Design",
    linkedinUrl:
      process.env.NEXT_PUBLIC_AYUSHI_LINKEDIN_URL ||
      "https://www.linkedin.com/in/ayushi-gupta1585ab005/",
  },
  {
    id: "cyber-security",
    name: "Anand Jogawade",
    initials: "AJ",
    role: "Security & Compliance Engineer",
    department: "Security",
    iconName: "shield",
    bio: "Protects customer knowledge bases and agent traffic—enforcing Zero Data Retention, tenant isolation, PII redaction, and continuous security audits across all services.",
    highlights: ["Zero Data Retention", "Tenant & PII Security", "Vulnerability Audits"],
    accentBadge: "Security",
    linkedinUrl:
      process.env.NEXT_PUBLIC_ANAND_LINKEDIN_URL ||
      "https://www.linkedin.com/in/anand-jogawade/",
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    number: "01",
    title: "Production-Grade AI",
    description:
      "Every retrieval pipeline, prompt guardrail, and model fallback is engineered for predictable accuracy in real customer conversations.",
    iconName: "cpu",
  },
  {
    number: "02",
    title: "Crafted Interfaces",
    description:
      "Complex agent configuration, live playground testing, and analytics are distilled into fast, intuitive interfaces.",
    iconName: "layers",
  },
  {
    number: "03",
    title: "Always-On Reliability",
    description:
      "Automated deployments, strict tenant isolation, and continuous monitoring keep support agents fast and dependable 24/7.",
    iconName: "shield",
  },
];
