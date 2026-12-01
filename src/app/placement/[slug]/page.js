import { notFound } from "next/navigation";
import placementTemplates from "@/components/sections/placements/templates/registry";
import { getPlacementBySlug } from "@/lib/api/placement";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadPlacementBySlug = cache(getPlacementBySlug);

export const revalidate = 60;

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const page = await loadPlacementBySlug(slug);

    return {
        title: page?.seo?.metaTitle || "Placement | Dayananda Sagar University",
        description: page?.seo?.metaDescription || undefined,
        alternates: buildMetadata(page?.seo, `/placement/${slug}`).alternates,
    };
}

export default async function Page({ params }) {
    const { slug } = await params;
    const page = await loadPlacementBySlug(slug);

    // a missing entry, or one whose template is not in the registry, is a 404
    const Template = placementTemplates[page?.template];
    if (!Template) notFound();

    return <Template data={page} />;
}
