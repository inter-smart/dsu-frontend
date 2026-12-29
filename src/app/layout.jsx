import "./globals.css";
import { Roboto, Noto_Sans_Kannada } from "next/font/google";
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
import GoogleAnalytics from "@/components/providers/google-analytics";
import Plumb5 from "@/components/providers/plumb5";
import { defaultOpenGraph } from "@/lib/seo";

const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
});

const notoSansKannada = Noto_Sans_Kannada({
  variable: "--font-kannada",
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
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

export default async function RootLayout({ children }) {
  const [header, footer, programmes, floatingAction] = await Promise.all([
    getHeader(),
    getFooter(),
    getProgrammes().catch(() => []),
    getFloatingAction(),
  ]);
  // Every programme with a brochure is listed. Whether the file really exists is not checked here: the
  // server cannot reliably reach its own public /uploads URL (from inside it answers "not found" for every
  // file), which hid all brochures. The footer tells the visitor when a file turns out to be missing.
  const brochures = (Array.isArray(programmes) ? programmes : [])
    .filter((p) => p?.brochure?.url)
    .map((p) => ({ id: String(p.documentId || p.id), title: p.title, url: p.brochure.url }));

  return (
    <html
      lang="en"
      className={`${roboto.variable} ${notoSansKannada.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Sets the theme class before hydration to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||"light";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=1350011903830911&ev=PageView&noscript=1"
          />
        </noscript>
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider defaultTheme="light">
          {/* First in <body> so the loader is parsed before the page and covers it from the first paint */}
          <PageLoader />
          <SmoothScrollProvider>
            <Header data={header ?? undefined} />
            <main className="flex-1">{children}</main>
            <Footer data={footer ?? undefined} brochures={brochures} />
            <ScrollReveal />
            <SidebarWidget {...floatingAction} />
            <FileLinkTarget />
            <PreviewBanner />
          </SmoothScrollProvider>
        </ThemeProvider>

        {/* Third-party scripts that change the DOM load after hydration, to avoid mismatches */}

        {/* Google Analytics: every page except "Page not found" */}
        <GoogleAnalytics />

        {/* Meta Pixel: loaded when the browser is idle so it does not block the page */}
        <Script
          id="meta-pixel"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1350011903830911');
fbq('track', 'PageView');`,
          }}
        />

        {/* Plumb5: tracking and popup forms, run again on every page */}
        <Plumb5 />
      </body>
    </html>
  );
}
  