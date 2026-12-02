import { notFound } from "next/navigation";
import AlumniTemplate from "@/components/sections/alumni/alumni-template";
import { getAlumniContactPage } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAlumniContactPage = cache(getAlumniContactPage);



export async function generateMetadata() {
  const { pageData } = await loadAlumniContactPage();

  return {
    title:
      pageData?.seo?.metaTitle || "Alumni Contact | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, "/alumni/contact").alternates,
  };
}

export default async function Page() {
  const { pageData } = await loadAlumniContactPage();

  if (!pageData) notFound();

  return <AlumniTemplate pageData={pageData} />;
}
