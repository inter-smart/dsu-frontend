import { permanentRedirect } from "next/navigation";

// Faculty profiles now live at /<slug>
export default async function Page({ params }) {
  const { slug } = await params;
  permanentRedirect(`/${slug}`);
}
