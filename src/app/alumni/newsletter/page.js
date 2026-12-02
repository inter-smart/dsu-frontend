import { notFound } from "next/navigation";
import AlumniTemplate from "@/components/sections/alumni/alumni-template";
import { getAlumniNewsletterPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAlumniNewsletterPage = cache(getAlumniNewsletterPage);



export async function generateMetadata() {
  const { pageData } = await loadAlumniNewsletterPage();

  return {
    title:
      pageData?.seo?.metaTitle ||
      "Alumni Newsletter | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, "/alumni/newsletter").alternates,
  };
}

export default async function Page() {
  const { pageData } = await loadAlumniNewsletterPage();

  if (!pageData) notFound();

  return <AlumniTemplate pageData={pageData} />;
}
