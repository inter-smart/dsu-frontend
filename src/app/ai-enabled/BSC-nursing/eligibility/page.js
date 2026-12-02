import InnerHero from "@/components/layout/common/InnerHero"; 
import AcademicContact from "@/components/sections/academics/academic-contact";  
import AiBSCMenubar from "@/components/sections/ai-enabled/BSC-nursing/bsc-Menubar";
import Aieligibility from "@/components/sections/ai-enabled/BSC-nursing/eligibility";
import { buildMetadata } from "@/lib/seo";

const local_data = {
    id: 24,
    documentId: "a67zp5r21a35cb8qlzrjp54s",
    createdAt: "2026-06-05T05:56:45.609Z",
    updatedAt: "2026-06-11T06:26:08.249Z",
    publishedAt: "2026-06-11T06:26:08.337Z",
    seo: {
        id: 21,
        metaTitle: "Eligibility page title",
        metaDescription: "Eligibility page description ",
        canonicalUrl: null,
    },
    hero: {
        id: 25,
        heroMedia: {
            alternativeText: "Eligibility page title",
            mime: "image/jpg",
            // if video - mime: "video/mp4",
            url: "/images/academic-banner.jpg",
        },
        title: "Basic B. Sc Nursing",
        breadcrumb: [
            {
                label: "Home",
                href: "/",
            },
            {
                label: "AI Enabled Academics",
                href: "/",
            },
            {
                label: "School of Health Sciences",
                href: "/",
            },
            {
                label: "College of Nursing Sciences",
                href: "/",
            },
            {
                label: "Basic B. Sc Nursing",
                href: "/",
            },
            {
                label: "Eligibility",
                href: "/",
            },
        ],
        AiBscmenuBar: true
    },
    eligibility: {
        heading: "Seats & Eligibility",
        description: [
            {
                type: "paragraph",
                children: [
                    {
                        type: "text",
                        text: "Our nursing programmes are designed to develop competent, compassionate and skilled professionals who can deliver safe, ethical and evidence-based care across diverse healthcare settings.",
                    },
                ],
            },
        ],
        seatsSection: {
            heading: "Seats:",
            tableHeaders: ["Programme", "Level", "Duration", "Intake", "Eligibility"],
            tableRows: [
                {
                    id: 1,
                    programme: "B.Sc Nursing",
                    level: "UG",
                    duration: "4 Years",
                    intake: "200",
                    eligibility: "Pass in 10+2, A Level, IB, American 12th grade or equivalent with Physics, Chemistry, Biology and English and a minimum of 45% marks taken together in Physics, Chemistry, Biology and English",
                },
            ],
        },
    },
    contact: {
        pageTitle: "Contact",
        formTitle: "Enquire Now for More",
        info: {
            title: "Start Your Journey With Us",
            description: "Take the next step toward a future-ready education supported by innovation, research, and industry collaboration.",
            address: "Gate 2, 6th Floor, University Building, Dental Block, Kumaraswamy Layout, Bengaluru - 560 111",
            mapUrl: "https://maps.google.com/?q=Dayananda+Sagar+University+Kumaraswamy+Layout+Bengaluru",
            email: "admissions@dsu.edu.in",
            helpline: "080 46461800 / 080 49092800",
            accreditations: "NAAC A+ Accredited  |  UGC Recognized",
        },
    },

}

export default function page() {
    return (
        <>
            <InnerHero data={local_data.hero} />
            <AiBSCMenubar className="lg:!hidden block" />
            <Aieligibility data={local_data.eligibility} />
            <AcademicContact data={local_data.contact} />
        </>
    )
}

export const metadata = {
    title: "Eligibility | B.Sc Nursing | Dayananda Sagar University",
    description: "Eligibility – B.Sc Nursing at Dayananda Sagar University.",
    alternates: buildMetadata(null, "/ai-enabled/BSC-nursing/eligibility").alternates,
};
