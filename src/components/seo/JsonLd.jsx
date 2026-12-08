import PROGRAMME_STRUCTURED_DATA from "@/data/structured-data/programmes";

// Department ("<school slug>/<department slug>") -> the programme ("<school slug>/<programme slug>" in
// data/structured-data/programmes.js) whose structured data (JSON-LD) is shown on all the department's pages.
// To show it on another department, add a line here; the data of all 12 B.Tech programmes is already there.
const DEPARTMENT_PROGRAMME = {
    "school-of-engineering/computer-science": "school-of-engineering/b-tech-computer-science-and-engineering",
    "school-of-engineering/computer-science-and-engineering-ai-and-ml": "school-of-engineering/b-tech-cse-ai-and-ml",
    "school-of-engineering/computer-science-and-engineering-artificial-intelligence":
        "school-of-engineering/b-tech-in-computer-science-and-engineering-artificial-intelligence",
    "school-of-engineering/computer-science-and-engineering-ai-and-data-science": "school-of-engineering/b-tech-cse-ai-and-data-science",
    "school-of-engineering/computer-science-and-engineering-data-science": "school-of-engineering/b-tech-in-cse-data-science",
    "school-of-engineering/computer-science-and-engineering-cyber-security": "school-of-engineering/b-tech-in-cse-cyber-security",
    "school-of-engineering/computer-science-and-medical-engineering":
        "school-of-engineering/b-tech-in-computer-science-and-medical-engineering-cs-and-me",
    // live address of the AI & Robotics department; "ai-and-robotics" is its address in older local databases
    "school-of-engineering/department-of-artificial-intelligence-and-robotics":
        "school-of-engineering/b-tech-in-artificial-intelligence-and-robotics",
    "school-of-engineering/ai-and-robotics": "school-of-engineering/b-tech-in-artificial-intelligence-and-robotics",
    "school-of-engineering/computer-science-and-technology": "school-of-engineering/b-tech-cst",
    "school-of-engineering/electronics-and-communication-engineering": "school-of-engineering/b-tech-electronics-and-communication-engineering",
    "school-of-engineering/mechanical-engineering": "school-of-engineering/b-tech-mechanical-engineering",
    "school-of-engineering/aerospace-engineering": "school-of-engineering/b-tech-in-aerospace-engineering",
};

export const departmentStructuredData = (schoolSlug, departmentSlug) => {
    const programme = DEPARTMENT_PROGRAMME[`${schoolSlug}/${departmentSlug}`];
    return (programme && PROGRAMME_STRUCTURED_DATA[programme]) || [];
};

// One <script type="application/ld+json"> per block, as the Next.js JSON-LD guide recommends;
// "<" is escaped so the text can never close the script tag.
export default function JsonLd({ data }) {
    if (!data?.length) return null;
    return data.map((block, i) => (
        <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
    ));
}
