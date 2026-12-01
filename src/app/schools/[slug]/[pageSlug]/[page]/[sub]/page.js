import DepartmentLibraryPage, { libraryPageMetadata } from "@/components/sections/academics/department-library-page";
import { buildMetadata } from "@/lib/seo";

// A Library sub-page owned by a Flexible Page (template "library") of the department:
// /schools/[school]/[department]/[flexible-page]/[sub-page]
export async function generateMetadata({ params }) {
    const { slug, pageSlug, page, sub } = await params;
    const metadata = await libraryPageMetadata(slug, pageSlug, sub, page);
    if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/${pageSlug}/${page}/${sub}`).alternates;
    return metadata;
}

export default async function Page({ params }) {
    const { slug, pageSlug, page, sub } = await params;
    return <DepartmentLibraryPage schoolSlug={slug} departmentSlug={pageSlug} pageSlug={sub} flexSlug={page} />;
}
