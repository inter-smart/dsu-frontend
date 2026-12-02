import { FALLBACK_HERO_MEDIA } from "@/lib/schools/entity";
﻿import InnerHero from "@/components/layout/common/InnerHero";
import AcademicCollaboration from "@/components/sections/academics/academic-collaboration";
import AcademicHomeOverview from "@/components/sections/academics/academic-home-overview";
import AcademicPartners from "@/components/sections/academics/academic-partners";
import AcademicMenubar from "@/components/sections/academics/academicMenubar";
import AcademicVisionMission from "@/components/sections/academics/academic-vision-mission";
import DeanMessage from "@/components/sections/academics/dean-message";
import AcademicWhychoose from "@/components/sections/academics/academic-whychoose";
import AcademicProgram from "@/components/sections/academics/academic-program";
import AcademicContact from "@/components/sections/academics/academic-contact";
import AcademicNews from "@/components/sections/academics/academic-news";
import AcademicInfrastructure from "@/components/sections/academics/academic-infrastructure";
import { notFound } from "next/navigation";
import { hasContent, usesDepartments } from "@/lib/schools/tab-page";
import { getSchoolBySlug } from "@/lib/api";
import { seoMetadata, buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadSchoolBySlug = cache(getSchoolBySlug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const school = await loadSchoolBySlug(slug);
  if (!school?.slug) return {};
  const metadata = seoMetadata(school.seo, school.name);
  metadata.alternates = buildMetadata(school.seo, `/schools/${slug}`).alternates;
  return metadata;
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadSchoolBySlug(slug);
  // hero/seo come from the school, the home sections from its Main Page tab (`home`)
  if (!pageData?.slug) notFound();
  const data = { ...pageData, ...pageData.home };
  const hasDepartments = usesDepartments(pageData);

  return (
    <>
      <InnerHero
        data={{
          ...data.hero,
          heroMedia: data.hero?.heroMedia?.url ? data.hero.heroMedia : FALLBACK_HERO_MEDIA,
          slug,
          hasDepartments,
          menuBar: true,
        }}
      />
      <AcademicMenubar
        className="lg:!hidden block"
        slug={slug}
        hasDepartments={hasDepartments}
      />
      {hasContent(data.programOverviewSection) && (
        <AcademicHomeOverview data={data.programOverviewSection} />
      )}
      {hasContent(data.visionMissionSection) && (
        <div id="vision-mission" className="scroll-mt-[100px]">
          <AcademicVisionMission data={data.visionMissionSection} />
        </div>
      )}
      {hasContent(data.messageFromDean) && (
        <DeanMessage
          data={{
            ...data.messageFromDean,
            // static button: always opens the full Dean / HoD message tab
            cta: { label: "Read More", url: `/schools/${slug}/dean-message` },
          }}
          hideSignature
        />
      )}
      {hasContent(data.whyChooseThisSchool) && (
        <AcademicWhychoose data={data.whyChooseThisSchool} />
      )}

      {hasContent(data.computerApplicationsPrograms) && (
        <AcademicProgram data={data.computerApplicationsPrograms} />
      )}

      {hasContent(data.industryCollaborationsSection) && (
        <AcademicCollaboration
          data={data.industryCollaborationsSection}
          varient="home"
        />
      )}

      {hasContent(data.partnersSection) && (
        <AcademicPartners data={data.partnersSection} varient="home" />
      )}
      {hasContent(data.modernSpacesSection) && (
        <AcademicInfrastructure data={data.modernSpacesSection} />
      )}

      {hasContent(data.newsEvents) && <AcademicNews data={data.newsEvents} />}
      {hasContent(data.contact) && <AcademicContact data={data.contact} />}
    </>
  );
}
