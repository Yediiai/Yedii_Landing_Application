import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactUsView } from "@/components/contact/ContactUsView";
import { env } from "@/env";
import { SITE_URL, SITE_NAME, DEFAULT_OG_IMAGE } from "@/lib/seo/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have questions about Yedii or looking to explore how AI can transform your customer support? We're here to help.",
  alternates: { canonical: `${SITE_URL}/contact-us` },
  openGraph: {
    title: "Contact Us | Yedii",
    description:
      "Have questions about Yedii or looking to explore how AI can transform your customer support? We're here to help.",
    url: `${SITE_URL}/contact-us`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact Yedii",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Yedii",
    description:
      "Have questions about Yedii or looking to explore how AI can transform your customer support? We're here to help.",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#111827] font-sans selection:bg-[#141C2E] selection:text-white flex flex-col relative z-10">
      <Navbar />

      <main className="flex-1 w-full pt-20 pb-10">
        <ContactUsView companyAddress={env.COMPANY_ADDRESS} />
      </main>

      <Footer />
    </div>
  );
}
