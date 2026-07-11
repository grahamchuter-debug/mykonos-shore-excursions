import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { excursions } from "@/data/excursions";
import { ExcursionCard } from "@/components/ExcursionCard";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Mykonos Shore Excursions — Compare Island Tours & Delos",
  description:
    "Compare Mykonos shore excursions for your day ashore: island highlights, Town walking, Ancient Delos, beach sailings, food experiences and private touring.",
  path: "/shore-excursions",
  keywords: [
    "Mykonos shore excursions",
    "compare Mykonos tours",
    "Delos tour",
    "Exclusive Mykonos Old and New",
  ],
});

export default function ShoreExcursionsPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Shore excursions", path: "/shore-excursions" },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema({
            name: "Mykonos shore excursions",
            description:
              "Editorial selection of Mykonos cruise excursions — town, island, Delos, beaches and private",
            path: "/shore-excursions",
            items: excursions.map((e) => ({
              name: e.title,
              path: `/excursions/${e.slug}`,
            })),
          }),
        ]}
      />

      <section className="section-padding pb-8">
        <div className="container-wide">
          <Breadcrumbs items={crumbs} />
          <p className="section-eyebrow">Mykonos cruise excursions</p>
          <h1 className="section-title mt-2">Shore excursions from Mykonos</h1>
          <p className="section-subtitle">
            {SITE.name} keeps the range lean on purpose. Compare island highlights and Town walking,
            Delos when timings align, beach and sailing days, food experiences and private formats —
            then choose the path that fits your hours ashore.
          </p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-wide">
          <div className="mb-10 grid gap-6 md:grid-cols-2">
            <div className="card-feature">
              <p className="section-eyebrow">By land</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-volcanic-900">
                Island highlights, Town walking &amp; private touring
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-volcanic-700">
                Shared and private land formats cover Chora landmarks, Ano Mera and inland island
                context in roughly two to four hours — easier to fit around tender arrivals than a
                fixed sailing.
              </p>
              <Link
                href="/mykonos-town-vs-island-tour"
                className="mt-4 inline-block text-sm font-semibold text-ionian-700"
              >
                Town or island tour? →
              </Link>
            </div>
            <div className="card-feature">
              <p className="section-eyebrow">By boat</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-volcanic-900">
                Delos &amp; beach sailings
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-volcanic-700">
                Ancient Delos and southern beach cruises are the standout water days when published
                departure and return times clearly fit your ship. Fixed check-in — not suitable for
                every call.
              </p>
              <Link
                href="/excursions/ancient-delos"
                className="mt-4 inline-block text-sm font-semibold text-ionian-700"
              >
                View Delos excursion →
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {excursions.map((ex) => (
              <ExcursionCard key={ex.slug} excursion={ex} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
