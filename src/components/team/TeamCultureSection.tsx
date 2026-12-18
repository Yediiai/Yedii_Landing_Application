import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TeamCultureSection() {
  return (
    <section className="pb-12 md:pb-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Bottom CTA Banner */}
      <div className="bg-black text-white p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Take a Closer Look at Yedii.
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Explore the AI Playground, test different models, customize your chat widget, and see
            how Yedii helps you build AI-powered customer support.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
          <Link
            href="/ai-playground"
            className="px-5 py-3 bg-white text-black text-sm font-semibold hover:bg-zinc-100 transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>Try AI Playground</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="https://app.yedii.com/signup"
            className="px-5 py-3 border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
