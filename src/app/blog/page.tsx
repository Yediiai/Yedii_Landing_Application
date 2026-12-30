import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogFeed } from "@/components/blog/BlogFeed";
import {
  getFeaturedBlogPost,
  getPublishedBlogPosts,
  getVisibleBlogCategories,
} from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog | Yedii AI Engineering & Insights",
  description:
    "Articles, technical architectures, and engineering deep dives on autonomous AI agents, RAG pipelines, and enterprise customer support.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  const publishedPosts = getPublishedBlogPosts();
  const featuredPost = getFeaturedBlogPost();
  const categories = getVisibleBlogCategories();

  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        <BlogFeed
          posts={publishedPosts}
          featuredPost={featuredPost}
          categories={categories}
        />
      </main>

      <Footer />
    </div>
  );
}
