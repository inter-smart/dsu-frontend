// The global <PageLoader /> already covers loading, so this shows nothing. It only reserves a screen of height
// so the footer does not start at the top and jump down (a layout shift of ~1.0) when the page streams in.
export default function Loading() {
  // data-page-loading: google-analytics.jsx waits for this to be replaced by the page
  return <div data-page-loading className="min-h-screen" aria-hidden="true" />;
}
