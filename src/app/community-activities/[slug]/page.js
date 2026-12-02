import { notFound, permanentRedirect } from "next/navigation";
import InnerHero from "@/components/layout/common/InnerHero";
import NewsEventsDetail from "@/components/sections/news-events/news-events-detail";
import {
  getCommunityActivities,
  getCommunityActivityBySlug,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadCommunityActivityBySlug = cache(getCommunityActivityBySlug);



const COMMUNITY_TYPE = "Community Activities";

// Shared inner-page hero, used when Strapi has no banner for the entry
const DEFAULT_HERO_MEDIA = {
  url: "/images/media-coverage-hero-644103.png",
  alternativeText: "DSU campus",
  mime: "image/png",
};

// fetchAPI uses no-store fetches; without this the route throws "static to dynamic" at runtime
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const items = (await getCommunityActivities()) || [];
  return items
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadCommunityActivityBySlug(slug);

  return {
    title: pageData?.seo?.metaTitle || undefined,
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/community-activities/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadCommunityActivityBySlug(slug);

  if (!pageData) notFound();
  // only News & Event entries with type "Community Activities" belong here
  const type = pageData.newsEventsDetail?.type;
  if (type !== COMMUNITY_TYPE) {
    permanentRedirect(type === "Alumni"
      ? `/alumni/events/${encodeURIComponent(slug)}`
      : type === "Announcement"
        ? `/announcements/${encodeURIComponent(slug)}`
        : `/news-events/${encodeURIComponent(slug)}`);
  }

  const hero = pageData.hero && {
    ...pageData.hero,
    heroMedia: pageData.hero.heroMedia?.url
      ? pageData.hero.heroMedia
      : DEFAULT_HERO_MEDIA,
  };

  return (
    <>
      {hero && <InnerHero data={hero} />}
      {pageData.newsEventsDetail && (
        <NewsEventsDetail
          data={pageData.newsEventsDetail}
          backHref="/community-activities"
          backLabel="Back to Community Activities"
        />
      )}
    </>
  );
}
