import type { Metadata } from "next";
import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";
import { DocsSidebar } from "@/docs/components/DocsSidebar";
import { getArticlesBySection, CATEGORIES_BY_SECTION } from "@/docs/data";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Learning Center & Tutorials | Yedii AI",
  description:
    "Comprehensive tutorials, real-world e-commerce use cases, prompt engineering best practices, agent templates, and glossary for building autonomous AI customer support.",
  alternates: { canonical: `${SITE_URL}/docs/learning` },
  openGraph: {
    title: "Yedii Learning Center & Tutorials",
    description: "Learn how to build effective AI support agents through hands-on tutorials, practical use cases, and prompt templates.",
    url: `${SITE_URL}/docs/learning`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Learning Center" }],
  },
};

export default function LearningCenterIndexPage() {
  const categories = CATEGORIES_BY_SECTION.learning;
  const articles = getArticlesBySection("learning");

  return (
    <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col lg:flex-row gap-8 bg-[#FAFAFA]">
      {/* Left Navigation Sidebar */}
      <DocsSidebar currentSection="learning" />

      {/* Main Content Area */}
      <main className="flex-1 py-8 lg:py-10 max-w-4xl min-w-0">
        <div className="mb-8 pb-7 border-b border-[#E8E9EC]">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 text-[#141C2E] border border-[#E8E9EC] font-mono text-xs font-semibold mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Learning Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-[#141C2E] mb-3 leading-tight">
            Learning Center &amp; Implementation Playbooks
          </h1>
          <p className="text-[#565C66] text-sm sm:text-base leading-relaxed max-w-3xl">
            Educate customers, developers, and business teams on how to get maximum value from Yedii through practical, scenario-based guidance.
          </p>
        </div>

        {/* Featured Educational Playbook */}
        <div className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-xs mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase font-bold text-zinc-500">
              Featured Tutorial
            </span>
            <h3 className="text-lg font-bold text-[#111827] mt-1">
              Build an Autonomous Support Agent from Scratch
            </h3>
            <p className="text-xs text-[#6B7280] mt-1">
              Master agent creation, sitemap crawling, system instruction engineering, and playground verification.
            </p>
          </div>
          <Link
            href="/docs/learning/tutorials/build-your-first-ai-support-agent"
            className="px-4 py-2 rounded-lg bg-[#141C2E] text-white font-semibold text-xs shrink-0 hover:bg-black transition-colors flex items-center gap-1.5 shadow-2xs"
          >
            <span>Start Tutorial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="space-y-10">
          {categories.map((cat) => {
            const catArticles = cat.articleSlugs
              .map((slug) => articles.find((a) => a.slug === slug))
              .filter(Boolean);

            return (
              <section key={cat.id} className="space-y-4">
                <div>
                  <h2 className="text-xl font-bold text-[#111827]">
                    {cat.name}
                  </h2>
                  <p className="text-xs text-zinc-500 mt-0.5">{cat.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {catArticles.map((art) => {
                    if (!art) return null;
                    return (
                      <Link
                        key={art.id}
                        href={`/docs/learning/${art.slug}`}
                        className="p-4 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#141C2E] shadow-2xs hover:shadow-xs transition-all group flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[11px] font-mono text-zinc-400">
                              {art.readingTimeMinutes} min read
                            </span>
                            {art.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-100 text-zinc-800 border border-zinc-200 font-semibold uppercase">
                                {art.badge}
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm font-semibold text-[#111827] group-hover:text-black transition-colors">
                            {art.title}
                          </h3>
                          <p className="text-xs text-[#6B7280] mt-1 line-clamp-2 leading-relaxed">
                            {art.description}
                          </p>
                        </div>

                        <div className="mt-4 pt-2 flex items-center gap-1 text-xs text-zinc-400 group-hover:text-black font-medium">
                          <span>Read article</span>
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
