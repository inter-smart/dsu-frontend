import { notFound } from "next/navigation";
import InnerHero from "@/components/layout/common/InnerHero";
import NAACAquarSection from "@/components/sections/NAAC/NAAC-AquarSection";
import NAACJourney from "@/components/sections/NAAC/NAAC-journey";
import NBAAccreditedProgram from "@/components/sections/NBA/NBA-accredited-program";
import NBABoard from "@/components/sections/NBA/NBA-board";
import ProfessionalAccredition from "@/components/sections/professional-accredition/professional-accredition";
import { getAccreditationBySlug } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAccreditationBySlug = cache(getAccreditationBySlug);



const DEFAULT_HERO_MEDIA = {
  alternativeText: "Accreditations",
  mime: "image/jpg",
  // if video - mime: "video/mp4",
  url: "/images/ugc/ugc-banner.jpg",
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadAccreditationBySlug(slug);

  return {
    title:
      pageData?.seo?.metaTitle || "Accreditations | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/accreditions/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadAccreditationBySlug(slug);

  if (!pageData) notFound();

  // keep the local banner until one is uploaded in Strapi
  const hero = pageData.hero && {
    ...pageData.hero,
    heroMedia: pageData.hero.heroMedia || DEFAULT_HERO_MEDIA,
  };


  return (
    <>
      {hero && <InnerHero data={hero} className="leadership-detail-hero" />}
      {pageData.template === "naac" ? (
        <>
          {pageData.naccAccreditationData && (
            <NBABoard data={pageData.naccAccreditationData} />
          )}
          {pageData.dsuNaacJourneyData && (
            <NAACJourney data={pageData.dsuNaacJourneyData} />
          )}
          {pageData.aqarSection && (
            <NAACAquarSection data={pageData.aqarSection} />
          )}
        </>
      ) : pageData.template === "nba" ? (
        <>
          {pageData.nbaAccreditationData && (
            <NBABoard data={pageData.nbaAccreditationData} />
          )}
          {pageData.nbaProgram && (
            <NBAAccreditedProgram data={pageData.nbaProgram} />
          )}
        </>
      ) : (
        pageData.accreditationsData && (
          <ProfessionalAccredition data={pageData.accreditationsData} />
        )
      )}
    </>
  );
}
