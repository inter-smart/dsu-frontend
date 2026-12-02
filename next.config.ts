import type { NextConfig } from "next";

// Only the live server (DEPLOY_ENV=live) may be indexed; beta and local stay hidden from search engines
const isLive = process.env.DEPLOY_ENV === "live";

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  // Inlined at build time so metadata and robots.txt agree with the headers
  env: { SITE_INDEXABLE: String(isLive) },
  async headers() {
    return [{ source: "/:path*", headers: [
      ...(isLive ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ] }];
  },
  async redirects() {
    // Old International URLs. On dsu.edu.in nginx answers these itself (static site);
    // this covers local and beta, where they reach Next.js.
    return [
      { source: "/international", destination: "/internationals", permanent: false },
      { source: "/international/:slug", destination: "/internationals/:slug", permanent: false },
    ];
  },
  async rewrites() {
    // DEPLOY_ENV=live on the live server (dsu.edu.in); anything else in production is the beta server
    const defaultStrapiUrl =
      process.env.NODE_ENV === "production"
        ? process.env.DEPLOY_ENV === "live"
          ? "https://dsu.edu.in"
          : "https://dsu-beta.intersmarthosting.in"
        : "http://localhost:1337";
    const configuredStrapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
    const strapiUrl =
      process.env.NODE_ENV === "production" &&
      configuredStrapiUrl &&
      /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configuredStrapiUrl)
        ? defaultStrapiUrl
        : configuredStrapiUrl || defaultStrapiUrl;

    // Files from before S3 are served from NEXT_PUBLIC_MEDIA_URL (the bucket) when it is set
    const mediaUrl = (process.env.NEXT_PUBLIC_MEDIA_URL || "").replace(/\/+$/, "");

    return [
      {
        source: "/uploads/:path*",
        destination: `${mediaUrl || strapiUrl}/uploads/:path*`,
      },
    ];
  },
  images: {
    // Serve uploaded images as-is: the optimizer's resize/re-encode made some of them look soft.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "1337",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "dsu.edu.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.dsu.edu.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "wasso.intersmart.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "dsu-beta.intersmarthosting.in",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
