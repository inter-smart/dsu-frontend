import DepartmentLibraryPage, { libraryPageMetadata } from "@/components/sections/academics/department-library-page";
import { buildMetadata } from "@/lib/seo";

// /schools/[school]/[department]/library/[sub-page]
export async function generateMetadata({ params }) {
    const { slug, pageSlug, page } = await params;
    const metadata = await libraryPageMetadata(slug, pageSlug, page);
    if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/${pageSlug}/library/${page}`).alternates;
    return metadata;
}

export default async function Page({ params }) {
    const { slug, pageSlug, page } = await params;
    return <DepartmentLibraryPage schoolSlug={slug} departmentSlug={pageSlug} pageSlug={page} />;
}
