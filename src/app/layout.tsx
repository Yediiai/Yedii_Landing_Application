import type { Metadata } from "next";
import { Suspense } from "react";
import Script from "next/script";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FlowBackground } from "@/components/FlowBackground";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { LazyCookieConsentManager } from "@/components/legal/LazyCookieConsentManager";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  LINKEDIN_URL,
  REDDIT_URL,
} from "@/lib/seo/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{ url: "/Yedii.svg", type: "image/svg+xml" }],
    shortcut: "/Yedii.svg",
    apple: "/Yedii.svg",
  },
  title: {
    default: "Yedii | AI-Powered Customer Support Platform",
    template: "%s | Yedii",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "AI customer support",
    "AI agent platform",
    "autonomous AI agents",
    "customer support automation",
    "chatbot platform",
    "conversational AI",
    "enterprise AI agents",
    "zero data retention AI",
  ],
  authors: [{ name: "Yedii" }],
  creator: "Yedii",
  publisher: "Yedii",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Yedii - AI-Powered Customer Support Platform",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Yedii — AI-Powered Customer Support Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yedii - AI-Powered Customer Support Platform",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: { canonical: SITE_URL },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Yedii",
  url: SITE_URL,
  logo: `${SITE_URL}/Yedii.svg`,
  sameAs: [LINKEDIN_URL, REDDIT_URL],
  description:
    "AI-powered autonomous agent platform for customer support automation",
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Yedii",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <JsonLd data={organizationSchema} />
        <JsonLd data={webSiteSchema} />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.className} min-h-screen flex flex-col font-sans antialiased text-[#141C2E] bg-[#f7f7f5]`}
      >
        <FlowBackground />
        <SmoothScrollProvider>
          <div className="relative z-10 flex-1 flex flex-col">
            {children}
          </div>
          <Suspense fallback={null}>
            <LazyCookieConsentManager />
          </Suspense>
        </SmoothScrollProvider>
        <Script
          src="https://yedii1.statuspage.io/embed/script.js"
          strategy="afterInteractive"
        />
        {process.env.NEXT_PUBLIC_WIDGET_KEY && (
          <Script
            src="https://cdn.yedii.com/dev/widget.js"
            data-key={process.env.NEXT_PUBLIC_WIDGET_KEY}
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
