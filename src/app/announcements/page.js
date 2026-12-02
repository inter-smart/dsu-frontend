import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import InnerHero from "@/components/layout/common/InnerHero";
import Announcement from "@/components/sections/announcements/announcement";
import { getAnnouncementsPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAnnouncementsPage = cache(getAnnouncementsPage);



export async function generateMetadata() {
  const pageData = await loadAnnouncementsPage();

  return {
    title: pageData?.seo?.metaTitle || undefined,
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["announcements"] || "announcements"}`).alternates,
  };
}

export default async function Page({ viaSlug } = {}) {
  await redirectToSlug("announcements", viaSlug);
  const pageData = await loadAnnouncementsPage();

  const hero = pageData?.hero;
  const announcement = pageData?.announcement;

  return (
    <>
      {hero && <InnerHero data={hero} />}
      {announcement && <Announcement data={announcement} />}
    </>
  );
}
