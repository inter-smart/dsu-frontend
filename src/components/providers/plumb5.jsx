"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SRC = "https://src.plumb5.com/dsu_edu_in.js";
// What Plumb5 adds to the page for a popup, its backdrop and an in-page form
const ADDED = '[id^="Plumb5FromCampaign_"], #dvPlumb5AppendExtraDivForBackground, [id^="dvPlumb5InPageScript"]';

// Plumb5 reads the page URL once, when its script runs, and moving between pages here does not reload
// the document. So the script is run again on every page, or forms set for programme, department and
// school pages would only show to visitors who open such a page directly.
export default function Plumb5() {
  const pathname = usePathname();

  useEffect(() => {
    let timer;
    let script;

    // Waits for the loading screen to go, so the new page's title and content are in place
    const load = () => {
      if (document.querySelector("[data-page-loading]")) {
        timer = setTimeout(load, 300);
        return;
      }
      script = document.createElement("script");
      script.src = SRC;
      script.async = true;
      document.body.appendChild(script);
    };
    timer = setTimeout(load, 1000);

    return () => {
      clearTimeout(timer);
      script?.remove();
      document.querySelectorAll(ADDED).forEach((el) => el.remove());
    };
  }, [pathname]);

  return null;
}
