import { notFound } from "next/navigation";
import AlumniTemplate from "@/components/sections/alumni/alumni-template";
import { getAlumniEventsPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAlumniEventsPage = cache(getAlumniEventsPage);



export async function generateMetadata() {
  const { pageData } = await loadAlumniEventsPage();

  return {
    title:
      pageData?.seo?.metaTitle ||
      "Alumni Events | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, "/alumni/events").alternates,
  };
}

export default async function Page() {
  const { pageData } = await loadAlumniEventsPage();

  if (!pageData) notFound();

  return <AlumniTemplate pageData={pageData} />;
}
