import { SchoolLibrarySubpage, schoolLibraryPageMetadata } from "@/components/sections/academics/school-library-page";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
    const { slug, page } = await params;
    const metadata = await schoolLibraryPageMetadata(slug, page);
    if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/library/${page}`).alternates;
    return metadata;
}

export default async function Page({ params }) {
    const { slug, page } = await params;
    return <SchoolLibrarySubpage slug={slug} pageSlug={page} />;
}
