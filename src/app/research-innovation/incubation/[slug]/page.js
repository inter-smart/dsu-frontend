import { notFound } from "next/navigation";
import CmsPageView from "@/components/flexible/CmsPageView";
import { getIncubationBySlug, incubationDetailPath } from "@/lib/api/incubation";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadIncubationBySlug = cache(getIncubationBySlug);

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const cms = await loadIncubationBySlug(slug);
    return cms ? { title: cms.seo?.metaTitle || cms.title, description: cms.seo?.metaDescription, alternates: buildMetadata(cms.seo, incubationDetailPath(slug)).alternates } : {};
}

// A published "Incubation & Entrepreneurship" entry, built like a Flexible Page
export default async function Page({ params }) {
    const { slug } = await params;
    const cms = await loadIncubationBySlug(slug);
    if (!cms) notFound();
    return <CmsPageView page={cms} />;
}
