import { notFound } from "next/navigation";
import { getInternationalPageBySlug } from "@/lib/api/international";
import InternationalPageView from "@/components/sections/international/international-page-view";
import { internationalMetadata } from "../metadata";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadInternationalPageBySlug = cache(getInternationalPageBySlug);

// Every other International entry (a second International Admission design or a Flexible Page) lives at /internationals/<slug>
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const entry = await loadInternationalPageBySlug(slug);
    // the admission template is the same page as /internationals
    const path = entry?.template === "international-admission" ? "/internationals" : `/internationals/${slug}`;
    return internationalMetadata(entry, path);
}

export default async function Page({ params }) {
    const { slug } = await params;
    const page = await loadInternationalPageBySlug(slug);
    if (!page) notFound();

    return <InternationalPageView page={page} />;
}
