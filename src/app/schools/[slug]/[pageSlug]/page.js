import { FALLBACK_HERO_MEDIA } from "@/lib/schools/entity";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { departmentMetadata } from "@/components/sections/academics/department-page";
import { resolveSchoolChild } from "@/lib/schools/route";
import SchoolTabShell from "@/components/sections/academics/school-tab-shell";
import FlexibleSections from "@/components/flexible/FlexibleSections";
import { getFlexiblePageBySlug } from "@/lib/api/flexible-page";
import { getSchoolBySlug } from "@/lib/api";
import { schoolLibrarySidebarItems } from "@/lib/schools/items";
import { usesDepartments } from "@/lib/schools/tab-page";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadFlexiblePageBySlug = cache(getFlexiblePageBySlug);

// /schools/<school>/<x>: a department of the school (Overview tab), or a Flexible Page that belongs to the school
// (<x> = the page slug, shown with the school's tab menu).
async function load(slug, pageSlug) {
    const page = await loadFlexiblePageBySlug(pageSlug, "school", slug);
    if (!page?.school?.slug) notFound();
    // wrong school in the URL: send to the page's real address instead of a 404
    if (page.school.slug !== slug) redirect(`/schools/${page.school.slug}/${pageSlug}`);
    const school = await getSchoolBySlug(slug);
    return { page, school };
}

export async function generateMetadata({ params }) {
    const { slug, pageSlug } = await params;
    const target = await resolveSchoolChild(slug, pageSlug);
    if (target.kind === "department") {
        // redirects to the Overview tab
        const metadata = await departmentMetadata(slug, pageSlug);
        if (!metadata.alternates) metadata.alternates = buildMetadata(null, `/schools/${slug}/${pageSlug}/overview`).alternates;
        return metadata;
    }
    if (target.kind === "other-school") return {};
    const page = await loadFlexiblePageBySlug(pageSlug, "school", slug);
    if (!page || page.school?.slug !== slug) return {};
    return buildMetadata(page.seo, `/schools/${slug}/${pageSlug}`);
}

export default async function Page({ params }) {
    const { slug, pageSlug } = await params;
    const target = await resolveSchoolChild(slug, pageSlug);
    // bare department URL -> canonical /overview URL
    if (target.kind === "department") redirect(`/schools/${slug}/${pageSlug}/overview`);
    if (target.kind === "other-school") permanentRedirect(`/schools/${target.schoolSlug}/${pageSlug}`);
    const { page, school } = await load(slug, pageSlug);

    const hero = {
        ...page.hero,
        heroMedia: page.hero?.heroMedia?.url ? page.hero.heroMedia : FALLBACK_HERO_MEDIA,
        breadcrumb: page.hero?.breadcrumb?.length
            ? page.hero.breadcrumb
            : [
                { label: "Home", href: "/" },
                { label: "Schools", href: "/schools" },
                { label: page.school.name, href: `/schools/${slug}` },
                { label: page.title, href: `/schools/${slug}/${pageSlug}` },
            ],
    };
    const sidebar = page.sidebar || [];
    // Library sections: this page's own sub-pages only; none = no side menu
    const libraryMenu = page.librarySubpages?.length ? schoolLibrarySidebarItems(slug, page.librarySubpages, pageSlug) : [];

    return (
        <SchoolTabShell hero={hero} slug={slug} hasDepartments={usesDepartments(school)}>
            <FlexibleSections sections={page.sections} sidebar={sidebar} menu={libraryMenu} slug={page.slug} />
        </SchoolTabShell>
    );
}
