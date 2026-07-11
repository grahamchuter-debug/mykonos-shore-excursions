import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "How Mykonos Shore Excursions earns from Shore Excursions Group affiliate links, and how that relates to editorial recommendations.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Affiliate disclosure", path: "/affiliate-disclosure" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl prose-body">
          <Breadcrumbs items={crumbs} />
          <h1 className="section-title">Affiliate disclosure</h1>
          <p>
            Some links on {SITE.name} are affiliate or partner links. If you book through them, we
            may earn a commission at no additional cost to you.
          </p>
          <p>
            <strong>Shore Excursions Group (SEG)</strong> is our affiliate partner for the Mykonos
            shore excursions featured on this site. We may earn a commission on qualifying bookings
            made via those product links. Commission terms are a business arrangement; we do not
            require publishing commission percentages on customer-facing pages.
          </p>
          <p>
            Commercial relationships do not change our editorial tests. Exclusive Mykonos Old and New
            is Editor&apos;s Choice because it fits many first visits well — not because it pays the
            most. Delos and longer sailings remain timing-dependent recommendations, and Town walking
            remains the right path when hours ashore are short.
          </p>
          <p>
            Read more in our <Link href="/methodology">methodology</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
