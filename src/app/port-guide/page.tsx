import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { getGuideImage } from "@/lib/images";
import { portGuideContent } from "@/data/port-guide";

const path = "/port-guide";

export const metadata = buildMetadata({
  title: "Mykonos Cruise Port & Tender Guide",
  description: portGuideContent.intro,
  path,
  keywords: [
    "Mykonos cruise port",
    "Mykonos tender",
    "Mykonos New Port",
    "Mykonos port guide",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Port guide", path },
];

export default function PortGuidePage() {
  const image = getGuideImage("cruise-port");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          faqSchema(portGuideContent.faqs),
          webPageSchema({
            title: portGuideContent.title,
            description: portGuideContent.intro,
            path,
          }),
        ]}
      />
      <PageHero
        title={portGuideContent.title}
        subtitle={portGuideContent.subtitle}
        image={image}
        compact
      />

      <section className="section-padding">
        <div className="container-wide max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-8 overflow-x-auto rounded-xl border border-limestone-200">
            <table className="min-w-full divide-y divide-limestone-200 text-sm">
              <thead className="bg-ionian-800 text-white">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Harbour context</th>
                  <th className="px-4 py-3 text-left font-semibold">Where</th>
                  <th className="px-4 py-3 text-left font-semibold">Access notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-limestone-100 bg-white">
                {portGuideContent.terminals.map((t) => (
                  <tr key={t.name}>
                    <td className="px-4 py-3 font-medium text-volcanic-900">{t.name}</td>
                    <td className="px-4 py-3 text-volcanic-600">{t.quay}</td>
                    <td className="px-4 py-3 text-volcanic-600">{t.cityAccess}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prose-body mt-10">
            {portGuideContent.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </section>
            ))}

            <h2>Keep planning</h2>
            <ul>
              <li>
                <Link href="/mykonos-return-to-ship-guide">Return to ship guide</Link>
              </li>
              <li>
                <Link href="/cruise-planner">Mykonos cruise planner</Link>
              </li>
              <li>
                <Link href="/best-mykonos-shore-excursions">Best Mykonos shore excursions</Link>
              </li>
              <li>
                <Link href="/mykonos-town-vs-island-tour">Town or island tour?</Link>
              </li>
              <li>
                <Link href="/shore-excursions">All Mykonos excursions</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FAQSection faqs={portGuideContent.faqs} heading="Mykonos cruise port FAQs" />
    </>
  );
}
