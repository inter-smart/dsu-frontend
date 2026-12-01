import { notFound } from "next/navigation";
import CmsPageView from "@/components/flexible/CmsPageView";
import { getLibraryBySlug } from "@/lib/api/library";
import { seoMetadata, buildMetadata } from "@/lib/seo";
import { libraryMenu } from "@/lib/library-menu";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadLibraryBySlug = cache(getLibraryBySlug);

// Library sub-page "constituent-libraries": a "Library" entry with this slug (template: Constituent Libraries)
const SLUG = "constituent-libraries";

export async function generateMetadata() {
    const page = await loadLibraryBySlug(SLUG);
    const metadata = seoMetadata(page?.seo, page?.hero?.title || page?.title || "Library");
    metadata.alternates = buildMetadata(page?.seo, "/constituent-libraries").alternates;
    return metadata;
}

export default async function Page() {
    const page = await loadLibraryBySlug(SLUG);
    if (!page) notFound();

    return <CmsPageView page={{ ...page, sidebar: libraryMenu(page.menu) }} sidebarLayout={page.template === "flexible-page"} />;
}
