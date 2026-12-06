import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TeamHero, TeamGrid, TeamCultureSection } from "@/components/team";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Our Team | Yedii — Engineering & Leadership",
  description:
    "Meet the builders behind Yedii—Prashant Talele (Co-Founder & Backend Architect), Ansari Rehan (Frontend Engineer), and Rutik Khairnar (DevOps & Cloud Engineer).",
  alternates: { canonical: `${SITE_URL}/our-team` },
  openGraph: {
    title: "Our Team | Yedii",
    description:
      "Meet the engineering and leadership team building Yedii's autonomous AI customer support platform.",
    url: `${SITE_URL}/our-team`,
    siteName: SITE_NAME,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: "Yedii Team" }],
  },
};

export default function OurTeamPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#141C2E] flex flex-col font-sans selection:bg-[#141C2E] selection:text-white relative z-10">
      <Navbar />

      <main className="flex-1">
        <TeamHero />
        <TeamGrid />
        <TeamCultureSection />
      </main>

      <Footer />
    </div>
  );
}
