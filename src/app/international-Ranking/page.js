import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import InnerHero from "@/components/layout/common/InnerHero";
import NationalRanking from "@/components/sections/national-Ranking/national-Ranking";
import NationalRankingStats from "@/components/sections/national-Ranking/national-Ranking-stats";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import { getInternationalRankingPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadInternationalRankingPage = cache(getInternationalRankingPage);



export async function generateMetadata() {
  const pageData = await loadInternationalRankingPage();

  return {
    title:
      pageData?.seo?.metaTitle ||
      "International Rankings | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["international-ranking"] || "international-Ranking"}`).alternates,
  };
}

// agency cards and stats reuse the National Rankings sections (same data shape)
export default async function Page({ viaSlug } = {}) {
  await redirectToSlug("international-ranking", viaSlug);
  const pageData = await loadInternationalRankingPage();


  if (!pageData) return null;

  return (
    <>
      {pageData.hero && <InnerHero data={pageData.hero} className="leadership-detail-hero" />}
      {pageData.template === "flexible-page" ? (
        <FlexibleSections sections={pageData.flexiblePage?.sections} />
      ) : (
        <>
          {pageData.internationalRankingsData && (
            <NationalRanking data={pageData.internationalRankingsData} />
          )}
          {pageData.stats?.length > 0 && (
            <NationalRankingStats data={pageData.stats} />
          )}
        </>
      )}
    </>
  );
}
