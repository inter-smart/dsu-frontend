import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import InnerHero from "@/components/layout/common/InnerHero";
import NewsEvents from "@/components/sections/news-events/news-events";
import { getNewsEventsPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadNewsEventsPage = cache(getNewsEventsPage);



export async function generateMetadata() {
  const pageData = await loadNewsEventsPage();

  return {
    title: pageData?.seo?.metaTitle || undefined,
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["news-events"] || "news-events"}`).alternates,
  };
}

export default async function Page({ viaSlug } = {}) {
  await redirectToSlug("news-events", viaSlug);
  const pageData = await loadNewsEventsPage();

  return (
    <>
      {pageData?.hero && <InnerHero data={pageData.hero} />}
      {pageData?.newsEvents && <NewsEvents data={pageData.newsEvents} />}
    </>
  );
}
