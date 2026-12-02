import { buildMetadata } from "@/lib/seo";

// Page metadata of an International entry (shared by /internationals and /internationals/[slug])
export function internationalMetadata(page, path) {
    const metadata = {
        title: page?.seo?.metaTitle || page?.title || "International Admission",
    };
    if (page?.seo?.metaDescription) metadata.description = page.seo.metaDescription;
    metadata.alternates = buildMetadata(page?.seo, path).alternates;
    return metadata;
}
