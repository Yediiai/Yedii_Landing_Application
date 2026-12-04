export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: "Backend & Leadership" | "Frontend" | "DevOps";
  iconName: "server" | "layout" | "cloud";
  bio: string;
  highlights: string[];
  accentBadge: string;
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
    role: "Co-Founder & Backend Architect",
    department: "Backend & Leadership",
    iconName: "server",
    bio: "Leads Yedii's technical vision and core backend engineering—architecting multi-model LLM orchestration, hybrid RAG pipelines, scalable APIs, and enterprise-grade data workflows.",
    highlights: ["Backend Architecture", "LLM & RAG Pipelines", "API & Data Systems"],
    accentBadge: "Co-Founder",
  },
  {
    id: "ansari-rehan",
    name: "Ansari Rehan",
    initials: "AR",
    role: "Frontend Engineer",
    department: "Frontend",
    iconName: "layout",
    bio: "Designs and builds Yedii's customer-facing interfaces—from the interactive AI Playground and live Widget Builder to high-conversion landing experiences and responsive UI systems.",
    highlights: ["Next.js & React", "Interactive Builder UI", "Design Systems"],
    accentBadge: "Frontend",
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
