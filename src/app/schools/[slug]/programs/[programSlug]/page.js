import { redirect } from "next/navigation";
import { programMetadata } from "@/components/sections/academics/program-page";

// Bare programme URL redirects to the canonical Overview tab: /schools/[school]/programs/[programme]/overview
export async function generateMetadata({ params }) {
    const { slug, programSlug } = await params;
    return programMetadata(slug, programSlug);
}

export default async function Page({ params }) {
    const { slug, programSlug } = await params;
    redirect(`/schools/${slug}/programs/${programSlug}/overview`);
}
