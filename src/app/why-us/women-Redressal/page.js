import InnerHero from "@/components/layout/common/InnerHero";
import DSUWomenRedressal from "@/components/sections/why-us/DSU-womenredressal";
import { getWomenRedressalPage } from "@/lib/api/women-redressal";
import { getStudentSupportMenu } from "@/lib/api/women-redressal";
import { hasContent } from "@/lib/has-content";
import { buildMetadata } from "@/lib/seo";
import { cache } from "react";

// Shared by the metadata and the page so Strapi is queried once per request.
const loadWomenRedressalPage = cache(getWomenRedressalPage);

export const revalidate = 60;

export async function generateMetadata() {
    const apiData = await loadWomenRedressalPage();
    return {
        title: apiData?.seo?.metaTitle || "Women Redressal Cell | Dayananda Sagar University",
        description: apiData?.seo?.metaDescription || undefined,
        alternates: buildMetadata(apiData?.seo, "/why-us/women-Redressal").alternates,
    };
}
const local_data = {
    id: 24,
    documentId: "a67zp5r21a35cb8qlzrjp54s",
    createdAt: "2026-06-05T05:56:45.609Z",
    updatedAt: "2026-06-11T06:26:08.249Z",
    publishedAt: "2026-06-11T06:26:08.337Z",
    seo: {
        id: 21,
        metaTitle: "Women Redressal Cell page title",
        metaDescription: "Women Redressal Cell page description ",
        canonicalUrl: null,
    },
    hero: {
        id: 25,
        heroMedia: {
            alternativeText: "Women Redressal Cell",
            mime: "image/jpg",
            // if video - mime: "video/mp4",
            url: "/images/ugc/ugc-banner.jpg",
        },
        title: "Women Redressal Cell",
        breadcrumb: [
            {
                label: "Home",
                href: "/",
            },
            {
                label: "Why DSU",
                href: "/why-dsu",
            },
            {
                label: "Student Support & Welfare",
                href: "/",
            },
            {
                label: "Women Redressal Cell",
                href: "/",
            },
        ],
    },
    womenRedressalCell: {
        heading: "Women Redressal Cell",
        intro: [
            {
                type: "paragraph",
                children: [
                    {
                        type: "text",
                        text: "There are various problems faced by female members in an organization. Especially, due to the lack of awareness amongst females, they become an easy target of harassment and face problems. To strive towards enabling women to achieve equality and equal participation in all spheres of life by securing her due rights and entitlements through suitable policy formulation, legislative measures, effective enforcement of laws, implementation of schemes/policies and devising strategies for solution of specific problems/situations arising out of discrimination and atrocities against women.",
                    },
                ],
            },
            {
                type: "paragraph",
                children: [
                    {
                        type: "text",
                        text: "In coherence with the UGC recommendations, Dayanand Sagar University(DSU) have established a women Redressal Cell to promote a culture of respect and gender equality. The Cell is required to work in the direction of providing help to any female complaining of discrimination, either gender discrimination or otherwise, any kind of abuse, loneliness, peer pressure, groupism, home sickness, insecurity and/or inferiority complex in terms of physical appearance, hostel issues, harassment from room-mates, adjusting and adopting to the new environment, etc.",
                    },
                ],
            },
        ],
        quote: {
            text: "Where the mind is without fear and the head is held high",
            author: "Rabindranath Tagore",
        },
        sections: [
            {
                id: 1,
                heading: "Objectives",
                description: [
                    {
                        type: "paragraph",
                        children: [
                            {
                                type: "text",
                                text: "A women redressel cell is constituted at the university level with the following objectives:",
                            },
                        ],
                    },
                ],
                points: [
                    {
                        id: 1,
                        text: "To promote a culture of respect and equality for female gender",
                    },
                    {
                        id: 2,
                        text: "The provision of opportunities and programs for female gender to be financially, mentally and emotionally empowered so as to promote their growth as individuals in their own right",
                    },
                    {
                        id: 3,
                        text: "To conduct seminar, workshop to impart knowledge of opportunities and tools available and train the women",
                    },
                    {
                        id: 4,
                        text: "To inculcate entrepreneurial attitude among young girls, at the earliest so that they can be \"job givers\" rather than \"job takers\"",
                    },
                    {
                        id: 5,
                        text: "To make women understand that Empowered and educated women are less likely to fall prey to sexual abuse, workplace harassment, domestic abuse many more",
                    },
                    {
                        id: 6,
                        text: "To imbibe the idea that child marriage, dowry killings, discrimination, female feticide, etc., and other harmful acts can be stopped by women empowerment",
                    },
                ],
            },
            {
                id: 2,
                heading: "Roles & Responsibilities of Members",
                description: [
                    {
                        type: "paragraph",
                        children: [
                            {
                                type: "text",
                                text: "The members are to ensure that no act or incident as mentioned hereinabove, and reported is ignored. The members must go to the roots of the harassments faced by students and sort out the matter harmoniously. The members to ensure that the students feel free to discuss such issues and rest assured that the members shall be by them to tackle such issues",
                            },
                        ],
                    },
                ],
                points: [],
            },
            {
                id: 3,
                heading: "Functions of Women Redressel Cell",

                points: [
                    {
                        id: 1,
                        text: "Promote a healthy working environment for all our female staff, students and faculty.",
                    },
                    {
                        id: 2,
                        text: "Work towards building a gender-sensitized environment at our university.",
                    },
                    {
                        id: 3,
                        text: "Organize workshops and awareness programmes at regular intervals towards building a gender-neutral workplace.",
                    },
                    {
                        id: 4,
                        text: "Celebrating women's day and other important events.",
                    },
                    {
                        id: 5,
                        text: "Dissemination of information pertaining to women related issues.",
                    },
                    {
                        id: 6,
                        text: "To create a formal and informal procedure to resolve the matters pertaining to academic, personal and work place issues.",
                    },
                    {
                        id: 7,
                        text: "To do proper documentation related to various events, lectures etc.",
                    },
                ],
            },
        ],
        coreCommitteeMembers: {
            heading: "Core Committee Members",
            description: [
                {
                    type: "paragraph",
                    children: [
                        {
                            type: "text",
                            text: "Senior faculty who can be approached directly and confidentially.",
                        },
                    ],
                },
            ],
            columns: ["Name of Members", "School/Designation", "Contact No.", "Email ID"],
            rows: [
                {
                    id: 1,
                    name: "Dr. Punith Cariappa",
                    designation: "Dean",
                    contact: "094484 92983",
                    email: "dean-scms@dsu.edu.in",
                },
                {
                    id: 2,
                    name: "Dr. Preeti Kulshrestha",
                    designation: "Associate Professor",
                    contact: "99531 86389",
                    email: "preeti.kul-socm@dsu.edu.in",
                },
                {
                    id: 3,
                    name: "Dr. Shanaz Banu",
                    designation: "Associate Professor",
                    contact: "99456 40087",
                    email: "shanaz2906@gmail.com",
                },
                {
                    id: 4,
                    name: "Prof. Meghana H R",
                    designation: "Associate Professor",
                    contact: "99165 07225",
                    email: "meg.hr12@gmail.com",
                },
                {
                    id: 5,
                    name: "Prof. Sinjitha Nambiar",
                    designation: "Associate Professor",
                    contact: "87226 37989",
                    email: "sinjitha@dsu.edu.in",
                },
            ],
        },
        activitiesAndAchievements: {
            heading: "Activities & Achievements",
            description: [
                {
                    type: "paragraph",
                    children: [
                        {
                            type: "text",
                            text: "No specific events were provided in the source content — add real dates and details here once available.",
                        },
                    ],
                },
            ],
            items: [
                {
                    id: 1,
                    title: "Workshop: \"Know Your Rights\" — POSH Awareness Session",
                    date: "14th Feb 2026",
                    content: "Details for this event have not been provided yet. Add a description covering what the workshop will cover, who should attend, and any registration details.",
                    readMoreLink: {
                        label: "Read More >>",
                        url: "/activities/know-your-rights-posh-awareness-session",
                    },
                },
                {
                    id: 2,
                    title: "International Women's Day Observance",
                    date: "10th Mar 2026",
                    content: "Join us for an exciting campus celebration featuring a dynamic panel of accomplished alumnae who will share their inspiring journeys. Experience a thrilling self-defense demonstration that empowers participants with essential skills. Additionally, we will honor and recognize the remarkable achievements of women in our community, celebrating their contributions and successes. Don't miss this opportunity to connect, learn, and be inspired!",
                    readMoreLink: {
                        label: "Read More >>",
                        url: "/activities/international-womens-day-observance",
                    },
                },
                {
                    id: 3,
                    title: "Seminar: Financial Literacy & Independence for Women",
                    date: "14th Feb 2026",
                    content: "Details for this event have not been provided yet. Add a description covering the seminar's focus areas, speakers, and takeaways for attendees.",
                    readMoreLink: {
                        label: "Read More >>",
                        url: "/activities/financial-literacy-independence-seminar",
                    },
                },
                {
                    id: 4,
                    title: "Peer Support & Buddy Programme",
                    date: "14th Feb 2026",
                    content: "Details for this event have not been provided yet. Add a description covering how the buddy programme works and how students can get involved.",
                    readMoreLink: {
                        label: "Read More >>",
                        url: "/activities/peer-support-buddy-programme",
                    },
                },
            ],
        },
        documentsAndReachOut: {
            documentsSection: {
                heading: "Documents / Reports",
                description: [
                    {
                        type: "paragraph",
                        children: [
                            {
                                type: "text",
                                text: "No files were provided in the source content — link the actual PDFs here.",
                            },
                        ],
                    },
                ],
                documents: [
                    {
                        id: 1,
                        label: "Women Redressal Cell — Constitution",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-constitution.pdf",
                        },
                    },
                    {
                        id: 2,
                        label: "Women Redressal Cell — Objectives",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-objectives.pdf",
                        },
                    },
                    {
                        id: 3,
                        label: "Women Redressal Cell — Structure",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-structure.pdf",
                        },
                    },
                    {
                        id: 4,
                        label: "Women Redressal Cell — Functions",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-functions.pdf",
                        },
                    },
                    {
                        id: 5,
                        label: "Women Redressal Cell — Complaints Procedure",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-complaints-procedure.pdf",
                        },
                    },
                    {
                        id: 6,
                        label: "Women Redressal Cell — Contact Information",
                        file: {
                            mime: "application/pdf",
                            url: "/documents/women-redressal-cell-contact-information.pdf",
                        },
                    },
                ],
            },
            reachOutSection: {
                heading: "Reach Out",
                description: [
                    {
                        type: "paragraph",
                        children: [
                            {
                                type: "text",
                                text: "The Cell is a good, interactive platform for every female faculty member, staff member and student to discuss problems and get them resolved.",
                            },
                        ],
                    },
                ],
                contact: {
                    name: "Dr. Punith Cariappa, Coordinator",
                    phone: "+91 94484 92983",
                    email: "dean-scms@dsu.edu.in",
                },
                note: "Every conversation with the Women Redressal Cell is treated with care and confidentiality. Whether it's a formal complaint or simply someone to talk to — the Cell is here to listen and act.",
            },
        }
    }
}
export default async function Page() {
    const apiData = await loadWomenRedressalPage();
    const menu = await getStudentSupportMenu();

    // API data when the entry exists, otherwise the static local_data
    const hero = apiData ? apiData.hero : local_data.hero;
    const womenRedressal = apiData ? apiData.womenRedressalCell : local_data.womenRedressalCell;

    return (
        <>
            {hasContent(hero) && <InnerHero data={hero} />}
            {hasContent(womenRedressal) && <DSUWomenRedressal data={womenRedressal} menu={menu} />}
        </>
    )
}
