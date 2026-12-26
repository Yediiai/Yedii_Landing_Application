import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      {
        source: "/docs",
        destination: "/docs/product",
        permanent: false,
      },
      {
        source: "/plans",
        destination: "/pricing",
        permanent: true,
      },
      {
        source: "/terms",
        destination: "/legal/terms-of-service",
        permanent: true,
      },
      {
        source: "/privacy",
        destination: "/legal/privacy-policy",
        permanent: true,
      },
      {
        source: "/dpa",
        destination: "/legal/data-processing-agreement",
        permanent: true,
      },
      {
        source: "/cookies",
        destination: "/legal/cookie-policy",
        permanent: true,
      },
      {
        source: "/security",
        destination: "/legal/security-policy",
        permanent: true,
      },
      {
        source: "/solutions/customer-support",
        destination: "/solutions/use-cases/customer-support",
        permanent: true,
      },
      {
        source: "/solutions/technical-support",
        destination: "/solutions/use-cases/technical-support",
        permanent: true,
      },
      {
        source: "/solutions/ecommerce",
        destination: "/solutions/use-cases/ecommerce",
        permanent: true,
      },
      {
        source: "/solutions/use-cases/ecommerce-support",
        destination: "/solutions/use-cases/ecommerce",
        permanent: true,
      },
      {
        source: "/solutions/sales-assistance",
        destination: "/solutions/use-cases/sales-assistance",
        permanent: true,
      },
      {
        source: "/solutions/customer-success",
        destination: "/solutions/use-cases/customer-success",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        // Prevent HTML pages from being cached by CDN/browser.
        // Exclude /_next/* so Next.js manages static/internal asset caching natively.
        // This ensures users always get fresh HTML with current chunk hashes
        // after a new deployment, preventing "Failed to load chunk" errors.
        source: "/((?!_next/).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
          {
            key: "Expires",
            value: "0",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Allow cross-origin access for JS chunks and all static assets.
        // Fixes CORS failures when www.yedii.com redirects to yedii.com.
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, OPTIONS",
          },
        ],
      },
      {
        // CORS headers specifically for fonts (.woff2 etc).
        // Fixes: "No Access-Control-Allow-Origin header" on font files.
        source: "/_next/static/media/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
