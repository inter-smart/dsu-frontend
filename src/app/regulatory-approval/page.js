import { redirectToSlug, getPageSlugs } from "@/lib/page-routes";
import InnerHero from "@/components/layout/common/InnerHero";
import RegulatoryApprovalList from "@/components/sections/regulatory-approval/approval-list";
import { getRegulatoryApprovalPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadRegulatoryApprovalPage = cache(getRegulatoryApprovalPage);



const DEFAULT_HERO = {
  title: "Regulatory Approvals",
  breadcrumb: [
    { label: "Home", href: "/" },
    { label: "Why DSU", href: "/why-dsu" },
    { label: "Regulatory Approvals" },
  ],
};

export async function generateMetadata() {
  const pageData = await loadRegulatoryApprovalPage();

  return {
    title:
      pageData?.seo?.metaTitle ||
      "Regulatory Approvals | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/${(await getPageSlugs())?.["regulatory-approval"] || "regulatory-approval"}`).alternates,
  };
}

export default async function Page({ viaSlug } = {}) {
  await redirectToSlug("regulatory-approval", viaSlug);
  const pageData = await loadRegulatoryApprovalPage();

  return (
    <>
      {pageData?.hero && <InnerHero data={pageData.hero} className="leadership-detail-hero" />}
      {pageData?.listSection && (
        <RegulatoryApprovalList items={pageData.listSection} />
      )}
    </>
  );
}
