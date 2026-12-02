import { notFound, redirect } from "next/navigation";
import { getProgrammeTab } from "@/lib/api";
import { programmeBase } from "@/lib/schools/items";

// Bare programme URL redirects to the programme's landing page: Overview, else the first page of its menu
// (/schools/[school]/programs/[programme]/<page>).
export default async function Page({ params }) {
    const { slug, programSlug } = await params;
    const res = await getProgrammeTab(programSlug, "shell");
    if (!res?.slug || res.school?.slug !== slug || !res.landingPage) notFound();
    redirect(`${programmeBase(slug, programSlug)}/${res.landingPage}`);
}
