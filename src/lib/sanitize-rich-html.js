import DOMPurify from "isomorphic-dompurify";
import { normalizeHeadings } from "@/lib/normalize-headings";

// Sanitizes CKEditor HTML from Strapi. CKEditor "HTML snippet" iframes (PDF, video, map) are kept.
// srcdoc is not allowed: it would run arbitrary markup with this site's origin.
// headingFrom: highest heading level the content may use, so its headings continue the page outline (no skipped levels).
export function sanitizeRichHtml(html, headingFrom = 2) {
    const clean = DOMPurify.sanitize(html || "", {
        USE_PROFILES: { html: true },
        ADD_TAGS: ["iframe"],
        ADD_ATTR: ["target", "allow", "allowfullscreen", "frameborder", "loading", "referrerpolicy"],
        FORBID_TAGS: ["style", "form", "input", "button"],
    });
    return normalizeHeadings(clean, headingFrom);
}
