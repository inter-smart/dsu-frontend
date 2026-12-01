import { SchoolLibraryOverview, schoolLibraryMetadata } from "@/components/sections/academics/school-library-page";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const metadata = await schoolLibraryMetadata(slug);
    if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/library`).alternates;
    return metadata;
}

export default async function Page({ params }) {
    const { slug } = await params;
    return <SchoolLibraryOverview slug={slug} />;
}
