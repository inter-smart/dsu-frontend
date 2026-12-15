import { notFound } from "next/navigation";
import ExaminationTemplate from "@/components/sections/examination/examination-template";
import { getExaminationBySlug, getExaminations } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadExaminationBySlug = cache(getExaminationBySlug);

// fetchAPI uses no-store fetches; without this the route throws "static to dynamic" at runtime
export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const entries = (await getExaminations()) || [];
  return entries
    .filter((item) => item.slug)
    .map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pageData = await loadExaminationBySlug(slug);

  return {
    title:
      pageData?.seo?.metaTitle || "Examination | Dayananda Sagar University",
    description: pageData?.seo?.metaDescription || undefined,
    alternates: buildMetadata(pageData?.seo, `/examination/${slug}`).alternates,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const pageData = await loadExaminationBySlug(slug);

  if (!pageData) notFound();

  return <ExaminationTemplate pageData={pageData} />;
}
