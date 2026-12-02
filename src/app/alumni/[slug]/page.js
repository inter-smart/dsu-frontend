import { notFound } from "next/navigation";
import AlumniTemplate from "@/components/sections/alumni/alumni-template";
import { getAlumniBySlug } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAlumniBySlug = cache(getAlumniBySlug);

// Alumni entries that have no fixed route (e.g. the "flexible-page" template) are shown here.
// /alumni/events, /alumni/newsletter and /alumni/contact keep their own routes.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadAlumniBySlug(slug);

  return {
    title: pageData?.seo?.metaTitle || "Alumni | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/alumni/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadAlumniBySlug(slug);

  if (!pageData) notFound();

  return <AlumniTemplate pageData={pageData} />;
}
