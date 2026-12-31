import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  Headphones,
  HeartPulse,
  Layers,
  Plane,
  ShoppingBag,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { INDUSTRIES_WE_SERVE, type IndustrySummary } from "@/data/industries";

const INDUSTRY_ICONS: Record<IndustrySummary["iconName"], React.ElementType> = {
  layers: Layers,
  wrench: Wrench,
  "shopping-bag": ShoppingBag,
  headphones: Headphones,
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "trending-up": TrendingUp,
  plane: Plane,
  building: Building2,
  "heart-pulse": HeartPulse,
  factory: Factory,
};

export function IndustriesWeServeSection() {
  return (
    <section
      id="industries"
      className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-200/80"
    >
      <div className="max-w-2xl mx-auto text-center mb-12">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-xs border border-zinc-200 text-zinc-700 text-xs font-semibold mb-3.5 shadow-2xs">
          <span>Industries We Serve</span>
        </div>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#141C2E] font-sans">
          One platform. Built for every industry.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
          Turn what your business knows into helpful AI support. Connect your website and documents, choose the AI model that works for you, and give your customers answers that fit your business.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {INDUSTRIES_WE_SERVE.map((industry) => {
          const Icon = INDUSTRY_ICONS[industry.iconName];
          return (
            <Link
              key={industry.slug}
              href={`/solutions/industries/${industry.slug}`}
              className="group bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-2xs hover:border-[#141C2E]/40 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="text-[#141C2E] mb-4">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-sm font-bold text-[#141C2E] font-sans mb-1.5">
                  {industry.title}
                </h3>

                <p className="text-xs text-zinc-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-100 flex items-center justify-between text-[11.5px] font-semibold text-[#141C2E]">
                <span>Explore solution</span>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#141C2E] group-hover:translate-x-0.5 transition-all" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
