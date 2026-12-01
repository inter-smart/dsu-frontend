import InnerHero from "@/components/layout/common/InnerHero";
import ProfessionalAccredition from "@/components/sections/professional-accredition/professional-accredition";
import { getAccreditationPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAccreditationPage = cache(getAccreditationPage);



const DEFAULT_HERO = {
  heroMedia: {
    alternativeText: "Accreditations",
    mime: "image/jpg",
    // if video - mime: "video/mp4",
    url: "/images/ugc/ugc-banner.jpg",
  },
  title: "Accreditations",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Why DSU", href: "/why-dsu" },
    { label: "Recognition, Accreditation & Rankings", href: "/" },
    { label: "Accreditations" },
  ],
};

export async function generateMetadata() {
  const pageData = await loadAccreditationPage();

  return {
    title:
      pageData?.seo?.metaTitle ||
      "Accreditations | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, "/accreditions").alternates,
  };
}

export default async function Page() {
  const pageData = await loadAccreditationPage();

  // keep the local banner until one is uploaded in Strapi
  const hero = {
    ...DEFAULT_HERO,
    ...pageData?.hero,
    heroMedia: pageData?.hero?.heroMedia || DEFAULT_HERO.heroMedia,
  };

  return (
    <>
      <InnerHero data={hero} className="leadership-detail-hero" />
      {/* accreditationsData.cards: [{ id, title, logo, description, link }] */}
      {pageData?.accreditationsData?.cards?.length > 0 && (
        <ProfessionalAccredition data={pageData.accreditationsData} />
      )}
    </>
  );
}
