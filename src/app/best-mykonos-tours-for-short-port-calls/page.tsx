import { notFound } from "next/navigation";
import { getGuideBySlug } from "@/data/guides";
import { GuideContentPage } from "@/components/ContentPage";
import { guidePageMetadata } from "@/lib/seo";

const slug = "best-mykonos-tours-for-short-port-calls";
const guide = getGuideBySlug(slug);

export const metadata = guide
  ? guidePageMetadata(slug, guide.seoTitle, guide.metaDescription, guide.imageKey)
  : {};

export default function Page() {
  if (!guide) notFound();
  return <GuideContentPage guide={guide} />;
}
