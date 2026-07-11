import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { FAQSection } from "@/components/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, travelGuideSchema } from "@/lib/schema";
import {
  destinationLine,
  getHomepageFaqs,
  homepageIntro,
  homepageTagline,
  experiencePaths,
  coreSections,
} from "@/data/homepage";
import { getFeaturedExcursions } from "@/data/excursions";
import { siteImages, getExcursionImage, getGuideImage } from "@/lib/images";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { PreloadImage } from "@/components/PreloadImage";
import { CruiseHeroTrust } from "@/components/CruiseHeroTrust";
import { YourDayAshore } from "@/components/YourDayAshore";
import { ExperiencePaths } from "@/components/ExperiencePaths";
import { HonestAdvice } from "@/components/HonestAdvice";
import { EditorialBadge } from "@/components/EditorialBadge";
import { cruisePositioning } from "@/data/cruise-positioning";
import { SITE } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Mykonos Shore Excursions | Island Tours, Delos & Beaches",
  description: SITE.description,
  path: "/",
  keywords: [
    "mykonos shore excursions",
    "Delos tour",
    "Mykonos cruise port",
    "Mykonos island tour",
    "Mykonos Town walking",
    "Mykonos beach cruise",
  ],
});

const PLANNING_IMAGE_KEYS: Record<string, string> = {
  "/compare-mykonos-shore-excursions": "compare",
  "/mykonos-cruise-port": "cruise-port",
  "/cruise-planner": "compare",
  "/mykonos-town-vs-island-tour": "mykonos-town",
};

function planningImageKey(href: string): string {
  if (PLANNING_IMAGE_KEYS[href]) return PLANNING_IMAGE_KEYS[href];
  const stripped = href.replace(/^\//, "");
  if (stripped === "compare" || stripped.startsWith("compare-")) return "compare";
  if (stripped.includes("cruise-port")) return "cruise-port";
  if (stripped.includes("cruise-planner")) return "compare";
  if (stripped.includes("mykonos-town")) return "mykonos-town";
  return stripped || "compare";
}

function pathCta(id: string): string {
  if (id === "delos" || id === "beaches") return "Check Cruise Timing";
  return "View Excursion Details";
}

export default function HomePage() {
  const faqs = getHomepageFaqs();
  const featured = getFeaturedExcursions().slice(0, 4);

  const pathCards = experiencePaths.map((p) => ({
    slug: p.id,
    title: p.title,
    tagline: p.description,
    highlights: [p.eyebrow, p.who, p.time, p.planningNote],
    cta: pathCta(p.id),
    href: p.guideHref,
    imageKey: p.imageKey,
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Home", path: "/" }]),
          faqSchema(faqs),
          travelGuideSchema({
            title: "Mykonos Shore Excursions — Island Tours, Delos & Beaches",
            description: homepageIntro,
            path: "/",
          }),
        ]}
      />

      <PreloadImage base={siteImages.hero.base} role="hero" />

      <section className="home-hero">
        <ResponsiveImage
          image={siteImages.hero}
          role="hero"
          priority
          className="absolute inset-0 block h-full w-full"
          imgClassName="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="container-wide relative z-10 px-4 sm:px-6 lg:px-8">
          <p className="section-eyebrow mb-2 text-citrus-300 animate-fade-up">
            {cruisePositioning.eyebrow}
          </p>
          <h1 className="home-hero-heading animate-fade-up-delay">{homepageTagline}</h1>
          <CruiseHeroTrust />
          <p className="mt-3 max-w-2xl text-lg font-medium text-white/95 animate-fade-up-delay">
            {destinationLine}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg animate-fade-up-delay">
            {homepageIntro}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 animate-fade-up-delay-2">
            <Link href="/shore-excursions" className="btn-accent">
              Explore Mykonos Excursions
            </Link>
            <Link
              href="/your-day-ashore"
              className="btn-secondary bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              Plan Your Day Ashore
            </Link>
          </div>
        </div>
      </section>

      <YourDayAshore />

      <ExperiencePaths
        paths={pathCards}
        eyebrow="Experience paths"
        heading="How would you like to experience Mykonos?"
        subtitle="Five genuine paths for a Cycladic cruise call — town and island highlights, ancient Delos, beaches and sailing, food and farms, or private touring — plus a short town option when hours are tight."
      />

      <HonestAdvice />

      <section className="section-padding bg-ionian-900 text-white">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-citrus-300">Featured excursions</p>
            <h2 className="section-title mt-2 text-white">Mykonos shore excursions to compare</h2>
            <p className="mt-4 text-white/75">
              Editorial picks spanning island highlights, Delos, beaches and private touring — chosen
              for cruise-day fit, not supplier listing order.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((ex) => {
              const image = getExcursionImage(ex.slug);
              return (
                <Link
                  key={ex.slug}
                  href={`/excursions/${ex.slug}`}
                  className="card-editorial group bg-white text-volcanic-900"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ResponsiveImage
                      image={image}
                      role="card"
                      className="absolute inset-0 block h-full w-full"
                      imgClassName="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    {ex.badge ? (
                      <div className="mb-2">
                        <EditorialBadge badge={ex.badge} />
                      </div>
                    ) : null}
                    <h3 className="font-display text-xl font-semibold">{ex.title}</h3>
                    <p className="mt-2 text-sm text-volcanic-600">{ex.tagline}</p>
                    <p className="mt-3 text-xs text-volcanic-500">
                      {ex.duration}
                      {ex.groupType ? ` · ${ex.groupType}` : ""}
                    </p>
                    <span className="mt-4 inline-block text-sm font-semibold text-ionian-700">
                      {ex.ctaLabel ?? "View Excursion Details"} →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-8">
            <Link
              href="/shore-excursions"
              className="btn-secondary bg-white/10 text-white border-white/25 hover:bg-white/20"
            >
              Compare all Mykonos excursions
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="section-eyebrow">Plan your call</p>
            <h2 className="section-title mt-2">Cruise-day planning</h2>
            <p className="section-subtitle">
              Start with comparison and port logistics, then tighten timing with the cruise planner.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreSections.map((card) => (
              <Link key={card.href} href={card.href} className="nav-card">
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl">
                  <ResponsiveImage
                    image={getGuideImage(planningImageKey(card.href))}
                    role="thumbnail"
                    className="absolute inset-0 block h-full w-full"
                    imgClassName="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-volcanic-500">
                  {card.number}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-volcanic-600">{card.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} heading="Mykonos shore excursion FAQs" />
    </>
  );
}
