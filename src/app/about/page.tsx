import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "About Mykonos Shore Excursions",
  description:
    "Mykonos Shore Excursions helps cruise passengers compare island tours, Delos, beach sailings, food experiences and private touring — with honest cruise-day planning for the Cyclades.",
  path: "/about",
});

export default function AboutPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl prose-body">
          <Breadcrumbs items={crumbs} />
          <p className="section-eyebrow !mt-0">About</p>
          <h1 className="section-title mt-2">About {SITE.name}</h1>
          <p className="section-subtitle !mt-4">
            {SITE.philosophy} We publish cruise-specific planning for Mykonos — whitewashed lanes,
            inland island life, Delos and Aegean beaches — without turning the island into a nightlife
            directory.
          </p>
          <p>
            Mykonos rewards a clear choice more than a long list. Most cruise passengers are deciding
            between town and island highlights, a boat day to Delos, beaches and sailing, food and
            farms, or a private pace. This site exists to help you pick the best version of that day
            ashore.
          </p>
          <p>
            Our Editor&apos;s Choice for a typical first visit is{" "}
            <Link href="/excursions/exclusive-mykonos-old-and-new">
              Exclusive Mykonos Old and New
            </Link>
            .{" "}
            <Link href="/excursions/mykonos-town-walking-discovery">
              Mykonos Town Walking Discovery
            </Link>{" "}
            suits short calls.{" "}
            <Link href="/excursions/ancient-delos">Ancient Delos</Link> is the archaeology day when
            timings clearly fit. Beach sailings and private formats round out the lean catalogue.
          </p>
          <p>
            Read how we decide in our <Link href="/methodology">methodology</Link>, and see our{" "}
            <Link href="/affiliate-disclosure">affiliate disclosure</Link> for commercial
            relationships with Shore Excursions Group.
          </p>
        </div>
      </section>
    </>
  );
}
