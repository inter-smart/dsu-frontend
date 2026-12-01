import { cache } from "react";
import { redirect } from "next/navigation";
import AboutPageView from "@/components/sections/about/about-page-view";
import { getAboutPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAbout = cache(getAboutPage);

export async function generateMetadata() {
  const pageData = await loadAbout();
  // a CMS slug other than "about" redirects, so that is the final URL
  const path = pageData?.slug ? `/${pageData.slug}` : "/about";
  return buildMetadata(pageData?.seo, path);
}

export default async function Page() {
  const pageData = await loadAbout();

  if (!pageData) return null;

  // the page lives at the slug set in the CMS
  if (pageData.slug && pageData.slug !== "about") redirect(`/${pageData.slug}`);

  return <AboutPageView pageData={pageData} />;
}