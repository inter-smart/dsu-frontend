"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

// Loads Google Analytics on every page except "Page not found".
// The root layout cannot tell on the server that a page will end in notFound(), so the tags wait in the
// browser until the loading screen (data-page-loading in app/loading.js) is replaced, then are skipped if
// the 404 page (data-not-found in app/not-found.jsx) took its place. A visitor who continues from the 404
// page to a real one gets the tags there.
export default function GoogleAnalytics() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (enabled) return;

    const check = () => {
      if (document.querySelector("[data-page-loading]")) return false;
      if (!document.querySelector("[data-not-found]")) setEnabled(true);
      return true;
    };

    const observer = new MutationObserver(() => {
      if (check()) observer.disconnect();
    });
    const frame = requestAnimationFrame(() => {
      if (!check()) observer.observe(document.body, { childList: true, subtree: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Google Analytics 4 */}
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-SRLEQFR0SN" strategy="afterInteractive" />
      <Script
        id="google-analytics-4"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-SRLEQFR0SN');`,
        }}
      />

      {/* Google Analytics (Universal Analytics) */}
      <Script
        id="google-universal-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');
  ga('create', 'UA-62364370-1', 'auto');
  ga('send', 'pageview');`,
        }}
      />
    </>
  );
}
