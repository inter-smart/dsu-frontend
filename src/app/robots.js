// Live site is crawlable; every other deployment is blocked (see SITE_INDEXABLE in next.config.ts)
export default function robots() {
  if (process.env.SITE_INDEXABLE !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "SiteAuditBot", allow: "/" },
    ],
    sitemap: "https://dsu.edu.in/sitemap.xml",
  };
}
