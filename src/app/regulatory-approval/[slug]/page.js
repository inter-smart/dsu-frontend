import { notFound } from "next/navigation";
import InnerHero from "@/components/layout/common/InnerHero";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import OtherApproval from "@/components/sections/regulatory-approval/other-approval";
import UgcRegnition from "@/components/sections/regulatory-approval/ugc-recognition";
import {
  getRegulatoryApprovalBySlug,
  getRegulatoryApprovals,
} from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadRegulatoryApprovalBySlug = cache(getRegulatoryApprovalBySlug);



// fetchAPI uses no-store fetches; without this the route throws "static to dynamic" at runtime
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const menu = (await getRegulatoryApprovals()) || [];
  return menu
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadRegulatoryApprovalBySlug(slug);

  return {
    title:
      pageData?.seo?.metaTitle ||
      "Regulatory Approvals | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/regulatory-approval/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const [pageData, menu] = await Promise.all([
    loadRegulatoryApprovalBySlug(slug),
    getRegulatoryApprovals(),
  ]);

  if (!pageData) notFound();

  return (
    <>
      {pageData.hero && <InnerHero data={pageData.hero} className="leadership-detail-hero" />}
      {pageData.ugcRecognition && (
        <UgcRegnition data={pageData.ugcRecognition} menu={menu || []} />
      )}
      {pageData.otherApproval && (
        <OtherApproval data={pageData.otherApproval} menu={menu || []} />
      )}
      {pageData.template === "flexible-page" && (
        <FlexibleSections
          sections={pageData.flexiblePage?.sections}
          menu={menu || []}
        />
      )}
    </>
  );
}
