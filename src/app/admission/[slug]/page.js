import { notFound } from "next/navigation";
import AdmissionTemplate from "@/components/sections/admission/admission-template";
import { getAdmissionBySlug, getAdmissions } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadAdmissionBySlug = cache(getAdmissionBySlug);

// fetchAPI uses no-store fetches; without this the route throws "static to dynamic" at runtime
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const entries = (await getAdmissions()) || [];
  return entries
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadAdmissionBySlug(slug);

  return {
    title: pageData?.seo?.metaTitle || "Admission | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/admission/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadAdmissionBySlug(slug);

  if (!pageData) return null;

  return <AdmissionTemplate pageData={pageData} />;
}
