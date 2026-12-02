import { plainTitle } from "./line-breaks";

// Site-wide share-card fields. Next replaces (not merges) `openGraph` between segments, so spread this
// into any page that sets its own `openGraph`, or that page loses the image.
export const defaultOpenGraph = {
    type: "website",
    siteName: "Dayananda Sagar University",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Dayananda Sagar University campus" }],
};

// Next.js metadata from a CMS `seo` component; a blank CMS field falls back to the page's own title / the site default.
export function seoMetadata(seo, fallbackTitle) {
    const title = seo?.metaTitle || plainTitle(fallbackTitle);
    const description = seo?.metaDescription || (title ? `${title} at Dayananda Sagar University.` : undefined);
    return {
        ...(title && { title }),
        description,
        alternates: seo?.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
        openGraph: { ...defaultOpenGraph, title, description },
    };
}

// Canonical URL plus the CMS meta title / description; a blank CMS field is left unset so the layout default applies.
export function buildMetadata(seo, path) {
    const metadata = { alternates: { canonical: path } };
    if (seo && seo.metaTitle) {
        metadata.title = seo.metaTitle;
    }
    if (seo && seo.metaDescription) {
        metadata.description = seo.metaDescription;
    }
    if (seo && seo.canonicalUrl) {
        metadata.alternates.canonical = seo.canonicalUrl;
    }
    return metadata;
}
