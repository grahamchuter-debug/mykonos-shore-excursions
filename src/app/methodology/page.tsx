import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { methodologyContent } from "@/data/methodology";

export const metadata = buildMetadata({
  title: "How We Recommend Mykonos Shore Excursions",
  description:
    "Our methodology for Mykonos recommendations — cruise schedules, tender uncertainty, fixed versus flexible timing, mobility, weather and distinctiveness.",
  path: "/methodology",
});

export default function MethodologyPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Methodology", path: "/methodology" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <section className="section-padding">
        <div className="container-wide max-w-3xl prose-body">
          <Breadcrumbs items={crumbs} />
          <h1 className="section-title">{methodologyContent.title}</h1>
          <p>{methodologyContent.intro}</p>

          <h2>What we weigh</h2>
          <ul>
            {methodologyContent.criteria.map((c) => (
              <li key={c.id}>
                <strong>{c.label}.</strong> {c.detail}
              </li>
            ))}
          </ul>

          <h2>Editor&apos;s Choice</h2>
          <p>{methodologyContent.editorsChoice}</p>

          <h2>Affiliate transparency</h2>
          <p>{methodologyContent.affiliateTransparency.summary}</p>
          <ul>
            {methodologyContent.affiliateTransparency.partners.map((p) => (
              <li key={p.name}>
                <strong>{p.name}.</strong> {p.role} {p.note}
              </li>
            ))}
          </ul>

          <h2>What we do not invent</h2>
          <ul>
            {methodologyContent.whatWeDoNotInvent.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p>
            See also our <Link href="/affiliate-disclosure">affiliate disclosure</Link> and{" "}
            <Link href="/shore-excursions">shore excursions hub</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
