import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Contact Mykonos Shore Excursions",
  description:
    "Ask for help comparing Mykonos shore excursions — island tours, Delos, beach sailings, food experiences or private touring — for your cruise port call.",
  path: "/contact",
});

export default function ContactPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={crumbs} />
          <p className="section-eyebrow">Enquiry</p>
          <h1 className="section-title mt-2">Contact us</h1>
          <p className="section-subtitle">
            Request help comparing town, island, Delos, beach and private options for your Mykonos
            call. We reply by email.
          </p>

          <div className="mt-10 card-feature">
            <h2 className="font-display text-xl font-semibold">Email</h2>
            <p className="mt-3 text-volcanic-700">
              <a
                className="font-semibold text-ionian-700 underline-offset-2 hover:underline"
                href={`mailto:${SITE.email}`}
              >
                {SITE.email}
              </a>
            </p>
            <p className="mt-4 text-sm text-volcanic-600">
              Please include your cruise line, ship name, Mykonos call date, party size and whether
              you are leaning toward island highlights, Town walking, Delos, a beach day or private
              touring.
            </p>
          </div>

          <div className="prose-body mt-10">
            <h2>What happens next</h2>
            <p>
              We can help you compare formats against your usable hours ashore, tender uncertainty
              and interests. Live prices and availability sit on the supplier pages — Shore
              Excursions Group for the featured Mykonos products.
            </p>
            <p>
              We do not invent sailing times or guarantee Delos routing. Confirm check-in and return
              details for your date before you book a fixed-schedule boat day.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
