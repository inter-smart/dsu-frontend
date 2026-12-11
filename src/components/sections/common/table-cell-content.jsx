import { BlocksRenderer } from "@/components/ui/blocks-renderer";

// One cell of a Committee / Accordion With Table row.
// Cells are rich text (Blocks) in Strapi. The API sends `row.cells` as plain text (for layout, badges,
// alt text) and `row.richCells[idx]` only when that cell uses formatting (bold, links, lists...).
// Formatted cells render as rich text; every other cell renders `children` (the plain-text output).
export default function TableCellContent({ row, idx, children }) {
    const rich = row?.richCells?.[idx];
    if (!Array.isArray(rich) || !rich.length) return children;
    return (
        <div className="[&_p]:m-0 [&_p+p]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-left [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:text-left [&_a]:text-(--basecolor) [&_a]:underline [&_code]:font-mono">
            <BlocksRenderer content={rich} />
        </div>
    );
}
