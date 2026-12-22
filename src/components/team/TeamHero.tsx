import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function TeamHero() {
  return (
    <section className="pt-24 pb-8 md:pt-28 md:pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
      <h1 className="text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-[#141C2E] leading-[1.08] max-w-3xl mx-auto">
        The People Behind Yedii
      </h1>

      <p className="mt-5 text-base sm:text-lg text-[#565C66] max-w-2xl mx-auto leading-relaxed">
        We’re a team of builders who enjoy solving real problems with technology. From AI and
        backend engineering to product design and infrastructure, we work together to build a
        better customer support experience.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/customer-support-platform"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#141C2E] text-white text-sm font-semibold hover:bg-black transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
        >
          <span>Explore Platform</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/about"
          className="w-full sm:w-auto px-6 py-3 rounded-lg bg-white text-[#141C2E] text-sm font-semibold border border-[#E0E2E6] hover:bg-zinc-50 transition-colors inline-flex items-center justify-center shadow-2xs"
        >
          About Yedii
        </Link>
      </div>
    </section>
  );
}
