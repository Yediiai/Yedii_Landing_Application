"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import { SHOW_BLOG_SECTIONS } from "@/data/blog";
import { WaitlistForm } from "@/components/changelog/WaitlistForm";

interface BlogFeedProps {
  posts: BlogPost[];
  featuredPost: BlogPost | null;
  categories: string[];
}

export function BlogFeed({ posts, featuredPost, categories }: BlogFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const showFeatured =
    selectedCategory === "All" && featuredPost !== null;

  const visibleGridPosts =
    selectedCategory === "All"
      ? posts.filter((post) => post.slug !== featuredPost?.slug)
      : posts.filter((post) => post.category === selectedCategory);

  const articleCountLabel = `${visibleGridPosts.length} ${
    visibleGridPosts.length === 1 ? "article" : "articles"
  }`;

  return (
    <>
      {/* Hero Section */}
      <section className="pt-24 pb-10 px-4 md:px-8 max-w-6xl mx-auto border-b border-[#141C2E]/10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#141C2E] mb-6 font-sans">
          The Yedii Blog
        </h1>
        <p className="text-lg md:text-xl text-[#141C2E]/70 max-w-2xl leading-relaxed mb-8">
          Perspectives, architectural deep dives, and technical guides on building reliable, autonomous AI agents for modern enterprise operations.
        </p>

        {/* Category Filter Pills */}
        {SHOW_BLOG_SECTIONS && categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#141C2E] text-white"
                      : "bg-white border border-[#141C2E]/10 text-zinc-700 hover:border-[#141C2E]/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Featured Article */}
      {SHOW_BLOG_SECTIONS && showFeatured && featuredPost && (
        <section className="py-12 px-4 md:px-8 max-w-6xl mx-auto">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-4 block">
            Featured Deep Dive
          </span>

          <div className="bg-white border border-[#141C2E]/10 rounded-2xl p-6 md:p-10 shadow-sm hover:border-[#141C2E]/30 transition-all group">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-4">
              <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-[#141C2E] font-medium border border-[#E5E7EB]">
                {featuredPost.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {featuredPost.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-sans mb-4 text-[#141C2E] group-hover:text-blue-900 transition-colors">
              <Link href={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
            </h2>

            <p className="text-sm md:text-base text-[#141C2E]/70 leading-relaxed mb-6 max-w-4xl">
              {featuredPost.excerpt}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-zinc-100">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#141C2E] text-white flex items-center justify-center font-bold text-xs">
                  {featuredPost.author.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-[#141C2E]">{featuredPost.author.name}</div>
                  <div className="text-[11px] text-zinc-500">{featuredPost.author.role}</div>
                </div>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141C2E] group-hover:translate-x-1 transition-transform"
              >
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      {SHOW_BLOG_SECTIONS && (
        <section className={`py-6 pb-12 px-4 md:px-8 max-w-6xl mx-auto ${!showFeatured ? "pt-12" : ""}`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl md:text-2xl font-bold font-sans">
              {selectedCategory === "All" ? "Latest Articles" : `${selectedCategory} Articles`}
            </h3>
            <span className="text-xs text-zinc-500 font-mono">Showing {articleCountLabel}</span>
          </div>

          {visibleGridPosts.length === 0 ? (
            <div className="bg-white border border-[#141C2E]/10 rounded-2xl p-8 text-center text-sm text-zinc-600">
              No published articles in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGridPosts.map((post) => (
                <article
                  key={post.slug}
                  className="bg-white border border-[#141C2E]/10 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-zinc-500 mb-3">
                      <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-700 font-medium">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-[11px]">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#141C2E] mb-2 leading-snug group-hover:text-blue-900 transition-colors font-sans">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h4>

                    <p className="text-xs text-[#141C2E]/70 leading-relaxed mb-6 line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                    <span>{post.date}</span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="font-semibold text-[#141C2E] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1"
                    >
                      Read <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Join Waitlist Box */}
      <section className="py-8 pb-16 px-4 md:px-8 max-w-6xl mx-auto">
        <div className="bg-white border border-[#141C2E]/10 rounded-2xl p-6 md:p-10 shadow-sm">
          <div className="max-w-xl">
            <h3 className="text-xl md:text-2xl font-bold font-sans text-[#141C2E] mb-2">
              Join the waitlist
            </h3>
            <p className="text-sm text-[#141C2E]/70 mb-6 leading-relaxed">
              Yedii is launching soon. Leave your email to get early access and launch updates.
            </p>
            <WaitlistForm />
          </div>
        </div>
      </section>
    </>
  );
}
