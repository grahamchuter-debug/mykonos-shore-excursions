import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { YourDayAshore } from "@/components/YourDayAshore";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { getGuideImage } from "@/lib/images";
import { dayAshoreItems } from "@/data/cruise-positioning";
import { SITE } from "@/lib/site";

const path = "/your-day-ashore";

export const metadata = buildMetadata({
  title: "Your Day Ashore in Mykonos",
  description:
    "Plan a Mykonos cruise day ashore — time in port, ideal excursion length, walking level, tender buffers and the town-versus-island decision.",
  path,
  keywords: [
    "Mykonos day ashore",
    "Mykonos cruise day",
    "Mykonos shore excursion planning",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Your day ashore", path },
];

export default function YourDayAshorePage() {
  const image = getGuideImage("your-day-ashore");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: "Your Day Ashore in Mykonos",
            description:
              "Cruise-day planning for Mykonos — time ashore, walking level and town versus island.",
            path,
          }),
        ]}
      />
      <PageHero
        title="Your Day Ashore in Mykonos"
        subtitle={`${SITE.philosophy} Match hours in port, mobility and interests to town, Delos, beaches or private touring.`}
        image={image}
        compact
      />

      <section className="section-padding pb-0">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <div className="prose-body mt-8">
            <p>
              A strong Mykonos day starts with usable time ashore — not the brochure sailing window.
              Some calls involve tendering; fixed boat check-ins need buffer; pedestrian lanes ask
              for sensible footwear and heat planning.
            </p>
            <p>
              Use the planning cards below, then decide whether island highlights, Town walking,
              Delos, a beach day or private touring is the right primary experience.
            </p>
          </div>
        </div>
      </section>

      <YourDayAshore />

      <section className="section-padding pt-0">
        <div className="container-wide max-w-3xl prose-body">
          <h2>At a glance</h2>
          <ul>
            {dayAshoreItems.map((item) => (
              <li key={item.id}>
                <strong>{item.title}.</strong> {item.body}
              </li>
            ))}
          </ul>

          <h2>Next steps</h2>
          <ul>
            <li>
              <Link href="/mykonos-town-vs-island-tour">Compare town vs island tour</Link>
            </li>
            <li>
              <Link href="/port-guide">Mykonos cruise port &amp; tender guide</Link>
            </li>
            <li>
              <Link href="/cruise-planner">Cruise planner</Link>
            </li>
            <li>
              <Link href="/shore-excursions">Compare Mykonos excursions</Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
