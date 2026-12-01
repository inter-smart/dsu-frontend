import ExploreCentres from "@/components/sections/center-of-excellence/ExploreCentres";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import HomeHeroSlider from "@/components/sections/center-of-excellence/HomeHeroSlider";
import IdeaToExecution from "@/components/sections/center-of-excellence/IdeaToExecution";
import InnovationEcosystem from "@/components/sections/center-of-excellence/InnovationEcosystem";
import TakeIdeasForward from "@/components/sections/center-of-excellence/TakeIdeasForward";
import WhoCanEngage from "@/components/sections/center-of-excellence/WhoCanEngage";
import { getCentresPage } from "@/lib/api";
import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import { hasContent } from "@/lib/has-content";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadCentresPage = cache(getCentresPage);

export async function generateMetadata() {
  const pageData = await loadCentresPage();

  return {
    title: pageData?.seo?.metaTitle || "Centres of Excellence | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["centres-of-excellence"] || "centres-of-excellence"}`).alternates,
  };
}

export default async function Page({ viaSlug } = {}) {
  await redirectToSlug("centres-of-excellence", viaSlug);
  const pageData = await loadCentresPage();
  if (!pageData) return null;

  const { heroSlider, innovationEcosystem, exploreCentres, ideaToExecution, whoCanEngage, takeIdeasForward } = pageData;

  return (
    <>
      {heroSlider?.slides?.length > 0 && <HomeHeroSlider
          data={heroSlider}
          variant="homeBanner"
          pageHero
          breadcrumb={[{ label: "Home", href: "/" }, { label: "Centres of Excellence" }]}
        />}
      {hasContent(innovationEcosystem) && <InnovationEcosystem data={innovationEcosystem} />}
      {hasContent(exploreCentres) && <ExploreCentres data={exploreCentres} />}
      {hasContent(ideaToExecution) && <IdeaToExecution data={ideaToExecution} />}
      {hasContent(whoCanEngage) && <WhoCanEngage data={whoCanEngage} />}
      {hasContent(takeIdeasForward) && <TakeIdeasForward data={takeIdeasForward} />}
      <FlexibleSections sections={pageData.sections} />
    </>
  );
}
