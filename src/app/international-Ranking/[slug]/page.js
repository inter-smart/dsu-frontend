import { notFound } from "next/navigation";
import InnerHero from "@/components/layout/common/InnerHero";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import NIRFRanking from "@/components/sections/NIRF/NIRF-ranking";
import {
  getInternationalRankingBySlug,
  getInternationalRankings,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadInternationalRankingBySlug = cache(getInternationalRankingBySlug);



const BASE_PATH = "/international-Ranking";

// fetchAPI uses no-store fetches; without this the route throws "static to dynamic" at runtime
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const menu = (await getInternationalRankings()) || [];
  return menu
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadInternationalRankingBySlug(slug);

  return {
    title:
      pageData?.seo?.metaTitle ||
      "International Rankings | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/international-Ranking/${slug}`).alternates,
  };
}

// template: "nirf" (default) | "flexible-page"
export default async function Page({ params }) {
  const { slug } = await params;
  const [pageData, menu] = await Promise.all([
    loadInternationalRankingBySlug(slug),
    getInternationalRankings(),
  ]);

  if (!pageData) notFound();

  return (
    <>
      {pageData.hero && <InnerHero data={pageData.hero} className="leadership-detail-hero" />}
      {pageData.template === "flexible-page" ? (
        <FlexibleSections sections={pageData.flexiblePage?.sections} menu={menu || []} />
      ) : pageData.collegeRanking && (
        <NIRFRanking
          data={{ ...pageData.collegeRanking, title: "" }}
          menu={menu || []}
          basePath={BASE_PATH}
        />
      )}
    </>
  );
}
