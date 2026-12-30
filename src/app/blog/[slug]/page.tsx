import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WaitlistForm } from "@/components/changelog/WaitlistForm";
import {
  getPublishedBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Yedii Blog",
    };
  }

  return {
    title: `${post.title} | Yedii Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPublishedBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        <article className="pt-24 pb-12 px-4 md:px-8 max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#141C2E] mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 mb-4">
            <span className="px-2.5 py-1 rounded-md bg-zinc-100 text-[#141C2E] font-medium border border-[#E5E7EB]">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#141C2E] mb-6 font-sans leading-tight">
            {post.title}
          </h1>

          <p className="text-base md:text-lg text-[#141C2E]/75 leading-relaxed mb-8">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-3 pb-8 mb-8 border-b border-[#141C2E]/10">
            <div className="w-9 h-9 rounded-full bg-[#141C2E] text-white flex items-center justify-center font-bold text-xs">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <div className="text-xs font-bold text-[#141C2E]">
                {post.author.name}
              </div>
              <div className="text-[11px] text-zinc-500">
                {post.author.role}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="text-xl md:text-2xl font-bold text-[#141C2E] font-sans">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm md:text-base text-[#141C2E]/80 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Join waitlist box at the end of every post */}
          <div className="mt-12 bg-white border border-[#141C2E]/10 rounded-2xl p-6 md:p-8 shadow-sm">
            <h3 className="text-lg md:text-xl font-bold font-sans text-[#141C2E] mb-2">
              Join the waitlist
            </h3>
            <p className="text-sm text-[#141C2E]/70 mb-6 leading-relaxed">
              Yedii is launching soon. Leave your email to get early access and launch updates.
            </p>
            <WaitlistForm />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
