import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { MykonosCruisePlanner } from "@/components/MykonosCruisePlanner";

const path = "/cruise-planner";
const description =
  "Build a personalised Mykonos cruise plan. Enter your hours ashore, tender or dock status, mobility and preferences for editorial recommendations across town, Delos, beaches, food and private touring.";

export const metadata = buildMetadata({
  title: "Mykonos Cruise Planner — Port Day Itinerary",
  description,
  path,
  keywords: [
    "Mykonos cruise planner",
    "Mykonos cruise day plan",
    "Mykonos port day itinerary",
    "Delos or Mykonos Town planner",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Mykonos Cruise Planner", path },
];

export default function CruisePlannerPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({ title: "Mykonos Cruise Planner", description, path }),
        ]}
      />
      <PageHero
        title="Mykonos Cruise Planner"
        subtitle="Tell us your hours ashore, whether you dock or tender, and what you want from the day — get editorial recommendations for town and island highlights, Delos, beaches, food experiences or private touring."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <MykonosCruisePlanner />
        </div>
      </section>
    </>
  );
}
