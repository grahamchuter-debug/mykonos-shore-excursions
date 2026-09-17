import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { schedulePorts, getScheduleEntryCount } from "@/data/schedules";
import { SCHEDULE_YEARS, portYearPath, portHubPath } from "@/lib/schedule-utils";

const path = "/ship-schedules";

export const metadata = buildMetadata({
  title: "Mykonos Cruise Ship Schedules",
  description:
    "Mykonos cruise ship schedules by year and month. See which ships call before booking town, Delos or beach excursions. Berth vs tender varies — confirm with your cruise line.",
  path,
  keywords: ["Mykonos cruise ship schedule", "Mykonos cruise calendar", "Mykonos ship schedule"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Ship Schedules", path },
];

export default function ShipSchedulesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({
            title: "Mykonos Cruise Ship Schedules",
            description: "Mykonos cruise ship schedules by year and month.",
            path,
          }),
        ]}
      />
      <PageHero
        title="Mykonos Cruise Ship Schedules"
        subtitle="See which ships are in port at Mykonos before you book town, Delos or beach excursions. Times are indicative; berth versus tender is not invented here — confirm with your cruise line."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-5xl">
          <Breadcrumbs items={breadcrumbs} />
          {schedulePorts.map((port) => {
            const count = getScheduleEntryCount(port.slug);
            return (
              <div key={port.slug} className="card-editorial p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-gray-900">{port.name}</h2>
                    <p className="mt-2 text-gray-600">{port.scheduleOverview}</p>
                  </div>
                  {count > 0 && <span className="pill">{count} sample entries</span>}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={portHubPath(port.slug)} className="btn-primary text-sm">
                    Full schedule hub
                  </Link>
                  {SCHEDULE_YEARS.map((y) => (
                    <Link key={y} href={portYearPath(port.slug, y)} className="btn-secondary text-sm">
                      {y}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/port-guide" className="btn-secondary text-sm">
              Port Guide
            </Link>
            <Link href="/cruise-planner" className="btn-secondary text-sm">
              Cruise Planner
            </Link>
            <Link href="/shore-excursions" className="btn-secondary text-sm">
              Shore Excursions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
