import { redirect } from "next/navigation";
import { getAffiliateUrlForPage } from "@/lib/affiliate-links";

export default async function GoRedirect({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ src?: string | string[] }>;
}) {
  const { slug } = await params;
  const { src } = await searchParams;
  const url = getAffiliateUrlForPage(slug, Array.isArray(src) ? src[0] : src);

  if (!url) {
    redirect("/casinos");
  }

  redirect(url);
}
