/**
 * Type-safe environment configuration for Yedii Landing Application.
 * Centralizes process.env access with runtime validation, type coercion, and safe defaults.
 */

export interface EnvConfig {
  NODE_ENV: "development" | "production" | "test";
  PORT: number;
  HOSTNAME: string;
  NEXT_PUBLIC_APP_URL: string;
  NEXT_PUBLIC_APP_BASE_URL: string;
  NEXT_PUBLIC_SIGNUP_URL: string;
  LINKEDIN_URL: string;
  REDDIT_URL: string;
  INDUSTRIES_URL: string;
  YEDII_API_KEY?: string;
  YEDII_BACKEND_API_URL?: string;
  NEXT_PUBLIC_SUPPORT_EMAIL: string;
  NEXT_PUBLIC_SALES_EMAIL: string;
  COMPANY_ADDRESS: string;
  NEXT_PUBLIC_PRASHANT_LINKEDIN_URL: string;
  NEXT_PUBLIC_REHAN_LINKEDIN_URL: string;
  NEXT_PUBLIC_ANAND_LINKEDIN_URL: string;
  NEXT_PUBLIC_AYUSHI_LINKEDIN_URL: string;
  NEXT_PUBLIC_RUTIK_LINKEDIN_URL: string;
  isDevelopment: boolean;
  isProduction: boolean;
  isTest: boolean;
}

const nodeEnv = (process.env.NODE_ENV || "development") as EnvConfig["NODE_ENV"];
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4001;
const hostname = process.env.HOSTNAME || "0.0.0.0";
const appUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (nodeEnv === "production" ? "https://yedii.com" : `http://localhost:${port}`);

const rawBackendUrl = (process.env.YEDII_BACKEND_API_URL || "")
  .trim()
  .replace(/^["']|["']$/g, "")
  .trim()
  .replace(/\/+$/, "");
const backendApiUrl = /^https?:\/\//i.test(rawBackendUrl) ? rawBackendUrl : undefined;

export const env: EnvConfig = {
  NODE_ENV: nodeEnv,
  PORT: Number.isNaN(port) ? 4001 : port,
  HOSTNAME: hostname,
  NEXT_PUBLIC_APP_URL: appUrl,
  NEXT_PUBLIC_APP_BASE_URL: process.env.NEXT_PUBLIC_APP_BASE_URL || "https://app.yedii.com",
  NEXT_PUBLIC_SIGNUP_URL:
    process.env.NEXT_PUBLIC_SIGNUP_URL ||
    `${process.env.NEXT_PUBLIC_APP_BASE_URL || "https://app.yedii.com"}/signup`,
  LINKEDIN_URL: process.env.NEXT_PUBLIC_LINKEDIN_URL || process.env.LINKEDIN_URL || "https://linkedin.com/company/yedii",
  REDDIT_URL: process.env.NEXT_PUBLIC_REDDIT_URL || process.env.REDDIT_URL || "https://reddit.com/r/yedii",
  INDUSTRIES_URL: process.env.NEXT_PUBLIC_INDUSTRIES_URL || process.env.INDUSTRIES_URL || "/customers",
  YEDII_API_KEY: process.env.YEDII_API_KEY,
  YEDII_BACKEND_API_URL: backendApiUrl,
  NEXT_PUBLIC_SUPPORT_EMAIL: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@yedii.com",
  NEXT_PUBLIC_SALES_EMAIL: process.env.NEXT_PUBLIC_SALES_EMAIL || "sales@yedii.com",
  COMPANY_ADDRESS:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    process.env.COMPANY_ADDRESS ||
    "Office 334, 19th Floor, Blue Tech Business Park, Hinjewadi Phase 1, Pune, Maharashtra 411057, India",
  NEXT_PUBLIC_PRASHANT_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_PRASHANT_LINKEDIN_URL ||
    "https://www.linkedin.com/in/prashant-talele-b473b8176/",
  NEXT_PUBLIC_REHAN_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_REHAN_LINKEDIN_URL ||
    "https://www.linkedin.com/in/rehan-ansari-5a49b1316/",
  NEXT_PUBLIC_ANAND_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_ANAND_LINKEDIN_URL ||
    "https://www.linkedin.com/in/anand-jogawade/",
  NEXT_PUBLIC_AYUSHI_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_AYUSHI_LINKEDIN_URL ||
    "https://www.linkedin.com/in/ayushi-gupta1585ab005/",
  NEXT_PUBLIC_RUTIK_LINKEDIN_URL:
    process.env.NEXT_PUBLIC_RUTIK_LINKEDIN_URL ||
    "https://www.linkedin.com/in/rutik-khairnar/",
  isDevelopment: nodeEnv === "development",
  isProduction: nodeEnv === "production",
  isTest: nodeEnv === "test",
};

export default env;
