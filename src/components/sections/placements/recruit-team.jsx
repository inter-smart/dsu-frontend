import PlacementConnect from "@/components/sections/placements/placement-connect";

// Recruit page "Recruitment Team" ({ heading, description, team: [{ name, designation, post, details }] })
// rendered as contact cards.
export default function RecruitTeam({ data }) {
    if (!data) return null;

    const contacts = (data.team || []).map((member) => ({
        ...member,
        designation: [member.designation, member.post]
            .map((part) => (part || "").trim())
            .filter(Boolean)
            .join(" "),
    }));

    return (
        <PlacementConnect
            data={{
                heading: data.heading || "",
                description: data.description,
                contactGroups: contacts.length ? [{ id: "team", contacts }] : [],
            }}
        />
    );
}
