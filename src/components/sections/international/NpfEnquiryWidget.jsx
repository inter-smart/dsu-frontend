"use client";

import { useEffect } from "react";

const NPF_SCRIPT_SRC = "https://widgets.in8.nopaperforms.com/emwgts.js";

// NoPaperForms enquiry widget. The script scans the page for .npf_wgts divs when it runs,
// so it is appended on every mount (also after client-side navigation), as the vendor snippet does.
export default function NpfEnquiryWidget({ widgetId = "f3162f9d0da45b80ccb6342d22a3c1cb", height = "710px", className = "" }) {
    useEffect(() => {
        const s = document.createElement("script");
        s.type = "text/javascript";
        s.async = true;
        s.src = NPF_SCRIPT_SRC;
        document.body.appendChild(s);
        return () => {
            s.remove();
        };
    }, []);

    return (
        <div className={`overflow-hidden rounded bg-white ${className}`}>
            <div className="bg-[#103F6D] px-5 py-3">
                <span className="inline-block text-[24px] font-bold text-white">Enquire Now</span>
            </div>
            <div className="npf_wgts" data-height={height} data-w={widgetId}></div>
        </div>
    );
}
