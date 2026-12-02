import { notFound } from "next/navigation";
import AlumniTemplate from "@/components/sections/alumni/alumni-template";
import { getAlumniLandingPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAlumniLandingPage = cache(getAlumniLandingPage);



export async function generateMetadata() {
  const { pageData } = await loadAlumniLandingPage();

  return {
    title: pageData?.seo?.metaTitle || "Alumni | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, "/alumni").alternates,
  };
}

export default async function Page() {
  const { pageData } = await loadAlumniLandingPage();

  if (!pageData) notFound();

  return <AlumniTemplate pageData={pageData} />;
}
