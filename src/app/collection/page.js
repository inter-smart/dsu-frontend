import { notFound } from "next/navigation";
import CmsPageView from "@/components/flexible/CmsPageView";
import { getLibraryBySlug } from "@/lib/api/library";
import { seoMetadata, buildMetadata } from "@/lib/seo";
import { libraryMenu } from "@/lib/library-menu";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadLibraryBySlug = cache(getLibraryBySlug);

// Library sub-page "collection": a "Library" entry with this slug (template: Collections)
const SLUG = "collection";

export async function generateMetadata() {
    const page = await loadLibraryBySlug(SLUG);
    const metadata = seoMetadata(page?.seo, page?.hero?.title || page?.title || "Library");
    metadata.alternates = buildMetadata(page?.seo, "/collection").alternates;
    return metadata;
}

export default async function Page() {
    const page = await loadLibraryBySlug(SLUG);
    if (!page) notFound();

    return <CmsPageView page={{ ...page, sidebar: libraryMenu(page.menu) }} sidebarLayout={page.template === "flexible-page"} />;
}
