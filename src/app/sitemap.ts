import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/config";
import { ALL_LEGAL_DOCUMENTS } from "@/data/legal";
import { ALL_DOC_ARTICLES } from "@/docs/data";
import { SOLUTION_NAV_ITEMS } from "@/data/navigation";
import { INDUSTRIES_WE_SERVE } from "@/data/industries";
import { getAllComparisons } from "@/data/comparisons";
import { getPublishedBlogPosts, SHOW_BLOG_SECTIONS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = "2026-11-04";

  return [
    // Main Pages
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/customer-support-platform`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/our-team`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Platform Pages
    {
      url: `${SITE_URL}/ai-playground`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ai-agents`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/knowledge-base`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // Solutions Pages (Canonical /solutions/use-cases/<slug>)
    ...SOLUTION_NAV_ITEMS.map((item) => ({
      url: `${SITE_URL}${item.href}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    ...INDUSTRIES_WE_SERVE.map((industry) => ({
      url: `${SITE_URL}/solutions/industries/${industry.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),

    // Documentation Platform Pages
    {
      url: `${SITE_URL}/docs`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/docs/product`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/docs/developer`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/docs/developer/api-reference`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/docs/learning`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...ALL_DOC_ARTICLES.filter((art) => art.status === "PUBLISHED").map((art) => ({
      url: `${SITE_URL}/docs/${art.section}/${art.slug}`,
      lastModified: art.updatedAt || now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...(SHOW_BLOG_SECTIONS
      ? getPublishedBlogPosts().map((post) => ({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.7,
        }))
      : []),
    {
      url: `${SITE_URL}/help-center`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/changelog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    // Company & Information Pages
    {
      url: `${SITE_URL}/customers`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/careers`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },

    // Comparison Pages
    ...getAllComparisons().map((comp) => ({
      url: `${SITE_URL}/compare/${comp.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/compare/ahrefs`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${SITE_URL}/compare/profound`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
    {
      url: `${SITE_URL}/compare/semrush`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },

    // Legal & Compliance Hub and Documents
    {
      url: `${SITE_URL}/legal`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...ALL_LEGAL_DOCUMENTS.map((doc) => ({
      url: `${SITE_URL}/legal/${doc.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: doc.requiresAcceptance ? 0.75 : 0.65,
    })),
  ];
}
