import { notFound } from "next/navigation";
import InnerHero from "@/components/layout/common/InnerHero";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import GovernanceFinancecommittte from "@/components/sections/governance/governance-financecommittte";
import { getGovernancePageBySlug, getGovernancePages } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadGovernancePageBySlug = cache(getGovernancePageBySlug);



export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadGovernancePageBySlug(slug);
  const seo = pageData?.seo;

  return {
    title: seo?.metaTitle || pageData?.name || "Governance | DSU",
    ...(seo?.metaDescription ? { description: seo.metaDescription } : {}),
    alternates: buildMetadata(seo, `/governance/${slug}`).alternates,
  };
}

export default async function GovernancePage({ params }) {
  const { slug } = await params;

  const [pageData, governancePages] = await Promise.all([
    loadGovernancePageBySlug(slug),
    getGovernancePages(),
  ]);


  if (!pageData) notFound();

  return (
    <>
      {pageData.hero && <InnerHero data={pageData.hero} className="leadership-detail-hero" />}
      {pageData.template === "flexible-page" ? (
        <FlexibleSections
          sections={pageData.flexiblePage?.sections}
          governancePages={governancePages || []}
        />
      ) : (
        <GovernanceFinancecommittte
          data={pageData.financeCommitteeData}
          title={pageData.name}
          governancePages={governancePages || []}
        />
      )}
    </>
  );
}