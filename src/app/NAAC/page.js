import AccreditationPage, { generateMetadata as accreditationMetadata } from "../accreditions/[slug]/page";
import { buildMetadata } from "@/lib/seo";

// /NAAC renders the Strapi "naac" accreditation entry (same data as /accreditions/naac)
const params = Promise.resolve({ slug: "naac" });

export const generateMetadata = async () => {
    const metadata = await accreditationMetadata({ params });
    // a CMS canonical URL wins; otherwise this page lives at /NAAC
    if (metadata.alternates.canonical === "/accreditions/naac") {
        metadata.alternates = buildMetadata(null, "/NAAC").alternates;
    }
    return metadata;
};

export default function page() {
    return <AccreditationPage params={params} />;
}
