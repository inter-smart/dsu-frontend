import JsonLd, { departmentStructuredData } from "@/components/seo/JsonLd";

// Every page of a department listed in components/seo/JsonLd.jsx (Overview, Vision & Mission, People, ...
// and Flexible Pages under it) carries that department's structured data. Any other page on this URL
// pattern matches no entry and gets nothing.
export default async function DepartmentLayout({ params, children }) {
    const { slug, pageSlug } = await params;
    return (
        <>
            <JsonLd data={departmentStructuredData(slug, pageSlug)} />
            {children}
        </>
    );
}
