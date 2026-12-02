import SchoolTabShell from "@/components/sections/academics/school-tab-shell";
import DeanMessage from "@/components/sections/academics/dean-message";
import { hasContent, loadSchoolTabData, schoolTabMetadata } from "@/lib/schools/tab-page";
import { buildMetadata } from "@/lib/seo";

const TAB = "dean-message";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const metadata = await schoolTabMetadata(slug, TAB);
    if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/${TAB}`).alternates;
    return metadata;
}

export default async function Page({ params }) {
    const { slug } = await params;
    const { data, hero, hasDepartments } = await loadSchoolTabData(slug, TAB);

    return (
        <SchoolTabShell hero={hero} slug={slug} hasDepartments={hasDepartments}>
            {hasContent(data.messageFromDean) && <DeanMessage data={data.messageFromDean} />}
        </SchoolTabShell>
    );
}
