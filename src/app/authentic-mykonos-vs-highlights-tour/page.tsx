import { notFound } from "next/navigation";
import { getComparisonBySlug } from "@/data/comparisons";
import { ComparisonContentPage } from "@/components/ContentPage";
import { comparisonPageMetadata } from "@/lib/seo";

const slug = "authentic-mykonos-vs-highlights-tour";
const comparison = getComparisonBySlug(slug);

export const metadata = comparison
  ? comparisonPageMetadata(slug, comparison.seoTitle, comparison.metaDescription)
  : {};

export default function Page() {
  if (!comparison) notFound();
  return <ComparisonContentPage comparison={comparison} />;
}
