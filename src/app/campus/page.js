import FlexibleSections from "@/components/flexible/FlexibleSections";
import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import { getCampusPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadCampusPage = cache(getCampusPage);

// The Campus page comes from the "Campus Page" single type. Every section is a block of its "Sections"
// dynamic zone (Campus category: Hero, Overview, Smart Campus, Facility Section, Green Campus, Sustainability,
// Locations), shown in the order set in the admin.
export async function generateMetadata() {
    const pageData = await loadCampusPage();

    return {
        title: pageData?.seo?.metaTitle || `${pageData?.title || "Campus"} | Dayananda Sagar University`,
        description: pageData?.seo?.metaDescription || "Campus – A smart, sustainable campus at Dayananda Sagar University.",
        alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["campus"] || "campus"}`).alternates,
    };
}

export default async function Page({ viaSlug } = {}) {
    await redirectToSlug("campus", viaSlug);
    const pageData = await loadCampusPage();
    if (!pageData) return null;

    return <FlexibleSections sections={pageData.sections} slug={pageData.slug} />;
}
