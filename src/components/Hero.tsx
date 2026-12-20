import Link from "next/link";
import { ArrowRight, Zap, Check } from "lucide-react";
import { ModelOrbit } from "./ModelOrbit";

export function Hero() {
  const signupUrl =
    process.env.NEXT_PUBLIC_SIGNUP_URL ||
    `${process.env.NEXT_PUBLIC_APP_BASE_URL || "https://app.yedii.com"}/signup`;

  return (
    <section className="hero-section">
      <div className="site-fluid-container">
        <div className="hero-grid">
          {/* Left Side: Hero Headline, Subtitle, CTA & Trust Badges */}
          <div className="hero-copy">
            {/* Hero Main Headline (Formatted in two clean lines) */}
            <h1 className="hero-title font-bold tracking-tight text-zinc-950">
              <span className="block"><span className="text-orange-500">AI</span> that understands your business.</span>
              <span className="block">Support that understands your customers.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle text-zinc-600 font-normal leading-relaxed">
              Yedii transforms your business Data  into intelligent AI agents that guide customers, answer questions, and help resolve problems.
            </p>

            {/* Hero Action Buttons */}
            <div className="hero-actions flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link
                href={signupUrl}
                className="hero-cta-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#141C2E] text-white font-semibold hover:bg-black transition-all shadow-xs active:scale-[0.99] group"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Micro Social Proof & Security Badges */}
            <div className="hero-trust flex flex-wrap items-center justify-center gap-6 text-zinc-500 font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-zinc-500" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-zinc-400" />
                Setup in &lt; 5 minutes
              </span>
            </div>
          </div>

          {/* Right Side: ModelOrbit — animated LLM provider rings */}
          <div className="hero-orbit-col">
            <ModelOrbit />
          </div>
        </div>
      </div>
    </section>
  );
}
