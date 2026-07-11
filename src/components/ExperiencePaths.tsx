import Link from "next/link";
import { subjectImages, siteImages } from "@/lib/images";
import { ResponsiveImage } from "@/components/ResponsiveImage";

export interface ExperiencePath {
  slug: string;
  title: string;
  tagline: string;
  highlights: string[];
  cta: string;
  href: string;
  imageKey: string;
  wide?: boolean;
}

const DEFAULT_PATHS: ExperiencePath[] = [
  {
    slug: "essentials",
    title: "Town, Windmills and Island Highlights",
    tagline:
      "Combine Mykonos Town with beaches, viewpoints and inland island life for the clearest first-time overview.",
    highlights: [
      "First-time visitors · standard port calls · photography",
      "About 4 hours",
      "Moderate walking in town lanes and at scenic stops",
      "A four-hour island highlights format usually leaves residual time for town atmosphere if your call allows.",
    ],
    cta: "View Excursion Details",
    href: "/excursions/exclusive-mykonos-old-and-new",
    imageKey: "windmills",
  },
  {
    slug: "delos",
    title: "Mythology, Archaeology and the Sacred Island",
    tagline:
      "Travel by boat to one of Greece’s most important archaeological sites, subject to sailing schedules and sea conditions.",
    highlights: [
      "History lovers · archaeology · longer calls",
      "About 5 hours",
      "Moderate walking on uneven archaeological terrain",
      "Boat schedules, shade, uneven ground and return timing must fit your all-aboard before you commit.",
    ],
    cta: "Check Cruise Timing",
    href: "/excursions/ancient-delos",
    imageKey: "delos",
  },
  {
    slug: "beaches",
    title: "Aegean Water, Southern Beaches and Rhenia",
    tagline:
      "Choose a beach transfer or sailing experience when swimming and time on the water matter more than conventional sightseeing.",
    highlights: [
      "Warmer months · longer calls · relaxed travellers",
      "About 4–6+ hours depending on product",
      "Easy to moderate; swimming ability matters on boat stops",
      "Longer sailings use most of the port day — confirm duration and return against your ship.",
    ],
    cta: "Check Cruise Timing",
    href: "/excursions/southern-beaches-cruise",
    imageKey: "beach",
  },
];

export function ExperiencePaths({
  paths = DEFAULT_PATHS,
  eyebrow = "Experience paths",
  heading = "How would you like to experience Mykonos?",
  subtitle = "Five genuine paths for a Cycladic cruise call — town and island highlights, ancient Delos, beaches and sailing, food and farms, or private touring — plus a short town option when hours are tight.",
}: {
  paths?: ExperiencePath[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
}) {
  return (
    <section id="experience" className="section-padding bg-white">
      <div className="container-wide">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2 className="section-title mt-2 max-w-3xl">{heading}</h2>
        <p className="section-subtitle">{subtitle}</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {paths.map((path) => {
            const image =
              subjectImages[path.imageKey] ?? siteImages.hero ?? siteImages.ogDefault;
            return (
              <Link
                key={path.slug}
                href={path.href}
                className={`card-editorial group flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                  path.wide ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div
                  className={`relative overflow-hidden ${path.wide ? "aspect-[21/9]" : "aspect-[16/10]"}`}
                >
                  <ResponsiveImage
                    image={image}
                    role="card"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-coastal-900/85 via-coastal-900/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    {path.highlights[0]?.startsWith("See ") ||
                    path.highlights[0]?.startsWith("Discover ") ? (
                      <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-autumn-300">
                        {path.highlights[0]}
                      </p>
                    ) : null}
                    <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                      {path.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="text-base italic leading-relaxed text-gray-600">
                    &ldquo;{path.tagline}&rdquo;
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-gray-100 pt-5">
                    {path.highlights
                      .filter(
                        (item, idx) =>
                          !(idx === 0 && (item.startsWith("See ") || item.startsWith("Discover "))),
                      )
                      .map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                        <span
                          className="h-1 w-1 shrink-0 rounded-full bg-tile-500"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 text-sm font-semibold tracking-wide text-tile-600 group-hover:text-tile-500">
                    {path.cta} →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
