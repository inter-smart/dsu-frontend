import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import InnerHero from "@/components/layout/common/InnerHero";
import CommunityActivities from "@/components/sections/community-activities/community-activities";
import GetInvolved from "@/components/sections/community-activities/get-involved";
import FloatingContactRail from "@/components/layout/common/floating-contact-rail";
import { getCommunityActivitiesPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadCommunityActivitiesPage = cache(getCommunityActivitiesPage);



// the Get Involved card background is static (not managed in the CMS)
const GET_INVOLVED_BACKGROUND = "/images/community-contact-card-bg.png";

export async function generateMetadata() {
  const pageData = await loadCommunityActivitiesPage();

  return {
    title: pageData?.seo?.metaTitle || undefined,
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["community-activities"] || "community-activities"}`).alternates,
  };
}

export default async function page({ viaSlug } = {}) {
  await redirectToSlug("community-activities", viaSlug);
  const pageData = await loadCommunityActivitiesPage();
  const getInvolved = pageData?.getInvolved;

  return (
    <>
      {pageData?.hero && <InnerHero data={pageData.hero} />}
      {pageData?.activities?.items?.length > 0 && (
        <CommunityActivities data={pageData.activities} />
      )}
      {(getInvolved?.title || getInvolved?.contacts?.length > 0) && (
        <GetInvolved
          data={{ ...getInvolved, backgroundImage: GET_INVOLVED_BACKGROUND }}
        />
      )}
      <FloatingContactRail />
    </>
  );
}
