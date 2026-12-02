import { notFound, redirect } from "next/navigation";
import CmsPageView from "@/components/flexible/CmsPageView";
import { getFlexiblePageBySlug } from "@/lib/api/flexible-page";
import { getPdfReportPageBySlug } from "@/lib/api/pdf-report-page";
import { getAboutPage, getAccreditationBySlug, getFacultyBySlug } from "@/lib/api";
import FacultyPage, { generateMetadata as facultyMetadata } from "@/components/sections/faculty/faculty-detail-page";
import AccreditationPage, { generateMetadata as accreditationMetadata } from "../accreditions/[slug]/page";
import AboutPageView from "@/components/sections/about/about-page-view";
import { getPageModuleBySlug } from "@/lib/page-routes";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadFlexiblePageBySlug = cache(getFlexiblePageBySlug);
const loadPdfReportPageBySlug = cache(getPdfReportPageBySlug);
const loadAboutPage = cache(getAboutPage);
const loadAccreditationBySlug = cache(getAccreditationBySlug);
const loadFacultyBySlug = cache(getFacultyBySlug);

// A Pdf Reports entry is built like a Flexible Page and shown at /<slug> too
// (Doctoral Research entries live at /research-innovation/<slug>)
async function getCmsPageBySlug(slug) {
    return (await loadFlexiblePageBySlug(slug)) ?? (await loadPdfReportPageBySlug(slug));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const apiData = await getCmsPageBySlug(slug);
    if (!apiData) {
        const about = await loadAboutPage();
        if (about?.slug !== slug) {
            const pageModule = await getPageModuleBySlug(slug);
            if (!pageModule && (await loadAccreditationBySlug(slug))) {
                return accreditationMetadata({ params: Promise.resolve({ slug }) });
            }
            if (!pageModule && (await loadFacultyBySlug(slug))) {
                return facultyMetadata({ params: Promise.resolve({ slug }) });
            }
            return pageModule?.generateMetadata ? pageModule.generateMetadata() : {};
        }
        return buildMetadata(about.seo, `/${slug}`);
    }

    // entries owned by a school, department or programme redirect there, so that is the final URL
    let path = `/${slug}`;
    if (apiData.school?.slug) {
        path = `/schools/${apiData.school.slug}/${apiData.slug}`;
    } else if (apiData.department?.slug && apiData.department.school?.slug) {
        path = `/schools/${apiData.department.school.slug}/${apiData.department.slug}/${apiData.slug}`;
    } else if (apiData.programme?.slug) {
        path = `/schools/${apiData.programme.school.slug}/programs/${apiData.programme.slug}/${apiData.slug}`;
    }
    return buildMetadata(apiData.seo, path);
}

// A Flexible Page entry (a new common page built from any mix of sections) is shown at /<slug>;
// the About page keeps its slug as the fallback.
export default async function page({ params }) {
    const { slug } = await params;
    const apiData = await getCmsPageBySlug(slug);

    if (!apiData) {
        const about = await loadAboutPage();
        if (about?.slug !== slug) {
            // a page whose slug was set in the CMS
            const pageModule = await getPageModuleBySlug(slug);
            if (!pageModule) {
                // an Accredition entry (NAAC, NBA ...) whose slug was set in the CMS
                if (await loadAccreditationBySlug(slug)) {
                    return <AccreditationPage params={Promise.resolve({ slug })} />;
                }
                // a faculty member, shown at /<slug>
                if (await loadFacultyBySlug(slug)) {
                    return <FacultyPage params={Promise.resolve({ slug })} />;
                }
                notFound();
            }
            const PageView = pageModule.default;
            return <PageView viaSlug />;
        }
        return <AboutPageView pageData={about} />;
    }

    // a school's page lives under the school
    if (apiData.school?.slug) redirect(`/schools/${apiData.school.slug}/${apiData.slug}`);

    if (apiData.department?.slug && apiData.department.school?.slug) {
        redirect(`/schools/${apiData.department.school.slug}/${apiData.department.slug}/${apiData.slug}`);
    }

    if (apiData.programme?.slug) {
        redirect(`/schools/${apiData.programme.school.slug}/programs/${apiData.programme.slug}/${apiData.slug}`);
    }

    return <CmsPageView page={apiData} />;
}
