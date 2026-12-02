import "./globals.css";
import { Roboto } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import SmoothScrollProvider from "@/components/providers/smooth-scroll-provider";
import { getHeader, getFooter, getFloatingAction } from "@/lib/api/layout";
import { getProgrammes } from "@/lib/api/academics";
import FileLinkTarget from "@/components/providers/file-link-target";
import PreviewBanner from "@/components/layout/common/preview-banner";
import ScrollReveal from "@/components/providers/scroll-reveal";
import SidebarWidget from "@/components/layout/common/sidebar-widget";
import PageLoader from "@/components/providers/PageLoader";
import { defaultOpenGraph } from "@/lib/seo";

const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://dsu.edu.in"),
  title: "Dayananda Sagar University",
  description: "Dayananda Sagar University, Bengaluru: AI-driven programmes, research and innovation, industry collaborations and placements.",
  openGraph: defaultOpenGraph,
  robots:
    process.env.SITE_INDEXABLE === "true"
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noarchive: true } },
};

// Whether a brochure file is really in storage, remembered for 10 minutes so pages do not wait on it.
// Only a definite "not found" (404 / 403 from the bucket) hides a brochure; if storage cannot be reached
// the brochure stays listed.
const BROCHURE_TTL = 10 * 60_000;
const brochureChecks = new Map();

async function brochureExists(url) {
  const hit = brochureChecks.get(url);
  if (hit && Date.now() - hit.at < BROCHURE_TTL) return hit.ok;
  let ok = true;
  try {
    const abs = /^https?:\/\//i.test(url) ? url : new URL(url, "https://dsu.edu.in").href;
    const res = await fetch(abs, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(3000) });
    ok = res.status !== 404 && res.status !== 403;
  } catch {
    ok = hit?.ok ?? true;
  }
  brochureChecks.set(url, { at: Date.now(), ok });
  return ok;
}

export default async function RootLayout({ children }) {
  const [header, footer, programmes, floatingAction] = await Promise.all([
    getHeader(),
    getFooter(),
    getProgrammes().catch(() => []),
    getFloatingAction(),
  ]);
  const listed = (Array.isArray(programmes) ? programmes : [])
    .filter((p) => p?.brochure?.url)
    .map((p) => ({ id: String(p.documentId || p.id), title: p.title, url: p.brochure.url }));
  // a brochure whose file is missing from storage (media entry left without its file) is left out of the list
  const exists = await Promise.all(listed.map((b) => brochureExists(b.url)));
  const brochures = listed.filter((_, i) => exists[i]);

  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the theme class before hydration to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||"light";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`,
          }}
        />

        {/* Google Analytics 4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-SRLEQFR0SN" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-SRLEQFR0SN');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider defaultTheme="light">
          <SmoothScrollProvider>
            <Header data={header ?? undefined} />
            <main className="flex-1">{children}</main>
            <Footer data={footer ?? undefined} brochures={brochures} />
            <ScrollReveal />
            <SidebarWidget {...floatingAction} />
            <FileLinkTarget />
            <PreviewBanner />
          </SmoothScrollProvider>
          <PageLoader />
        </ThemeProvider>

        {/* Third-party scripts that change the DOM load after hydration, to avoid mismatches */}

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

        {/* Plumb5 */}
        <Script src="https://src.plumb5.com/dsu_edu_in.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
  