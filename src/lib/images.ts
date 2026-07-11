export interface SiteImage {
  src: string;
  alt: string;
  base: string;
  caption?: string;
}

const B = "/images";

function img(base: string, alt: string, caption?: string): SiteImage {
  return { base, src: `${B}/${base}.jpg`, alt, caption };
}

export const siteImages = {
  hero: img(
    "hero-home",
    "Kato Mili windmills above Mykonos Town and the Aegean",
    "Mykonos Town is largely pedestrian, making footwear and heat planning important during a summer port call.",
  ),
  ogDefault: img(
    "og-default",
    "Mykonos shore excursions — island tours, Delos and beaches for cruise passengers",
  ),
  logo: {
    base: "logo-mark",
    src: `${B}/logo-mark.svg`,
    alt: "Mykonos Shore Excursions",
  },
  port: img(
    "cruise-port",
    "Harbour and cruise context at Mykonos",
    "Confirm your ship’s berthing or tender arrangements before travelling.",
  ),
} as const;

/** Subject keys used by homepage paths, guides and cards. */
export const subjectImages: Record<string, SiteImage> = {
  "hero-home": img(
    "hero-home",
    "Mykonos Town windmills overlooking the Aegean",
  ),
  windmills: img(
    "windmills",
    "White Kato Mili windmills on the hill above Mykonos",
    "Explore the windmills earlier where possible, before peak crowds and stronger afternoon heat.",
  ),
  "little-venice": img(
    "little-venice",
    "Colourful balconies of Little Venice hanging over the Aegean",
  ),
  "mykonos-town": img(
    "mykonos-town",
    "Narrow whitewashed pedestrian lane in Mykonos Town",
    "Mykonos Town is largely pedestrian, making footwear and heat planning important during a summer port call.",
  ),
  paraportiani: img(
    "paraportiani",
    "Whitewashed Panagia Paraportiani church complex in Mykonos Town",
  ),
  delos: img(
    "delos",
    "Ancient marble columns and ruins on Delos beside the sea",
    "Delos requires a boat journey and fixed operating schedule, so departure and return times should be checked carefully against your ship.",
  ),
  beach: img(
    "beach",
    "Quiet Mykonos shoreline and clear Aegean water",
  ),
  elia: img(
    "elia",
    "Sandy beach context for an Elia Beach break from Mykonos Town",
  ),
  sailing: img(
    "sailing",
    "Small boat on calm Aegean water off Mykonos",
    "Longer sailings can use most of the port day — confirm return timing before booking.",
  ),
  rhenia: img(
    "rhenia",
    "Aegean swimming context for Rhenia Island boat days from Mykonos",
    "Rhenia stops often involve swimming from the boat — check swimming ability and sea conditions.",
  ),
  food: img(
    "food",
    "Greek salad and Mediterranean flavours typical of a Mykonos food day",
  ),
  harbour: img(
    "harbour",
    "Boats moored in Mykonos harbour under blue sky",
  ),
  "cruise-port": img(
    "cruise-port",
    "Mykonos harbour with cruise ship context",
    "Confirm your ship’s berthing or tender arrangements before travelling.",
  ),
  countryside: img(
    "countryside",
    "Dry hills and coastline on rural Mykonos",
    "Inland landscapes around Ano Mera reveal a quieter side of the island beyond the waterfront.",
  ),
  "ano-mera": img(
    "ano-mera",
    "Marble bell tower of Panagia Tourliani monastery in Ano Mera",
  ),
  lighthouse: img(
    "lighthouse",
    "Armenistis Lighthouse on the northwest cape of Mykonos",
  ),
  family: img(
    "family",
    "Visitors walking a quiet sandy Mykonos beach",
  ),
  compare: img(
    "compare",
    "White chapel overlooking Mykonos harbour — comparing shore excursion options",
  ),
  private: img(
    "private",
    "Rural Mykonos coastline for private island touring",
  ),
  walking: img(
    "walking",
    "Pedestrian whitewashed lanes in Mykonos Town",
  ),
  port: img(
    "cruise-port",
    "Mykonos cruise landing and harbour context",
  ),
  og: img(
    "og-default",
    "Mykonos shore excursions for cruise passengers",
  ),
};

function pick(key: string): SiteImage {
  return subjectImages[key] ?? siteImages.ogDefault;
}

const excursionImageKeys: Record<string, string> = {
  "exclusive-mykonos-old-and-new": "windmills",
  "highlights-of-mykonos": "little-venice",
  "authentic-mykonos": "countryside",
  "mykonos-town-walking-discovery": "mykonos-town",
  "ancient-delos": "delos",
  "ancient-delos-and-rhenia": "rhenia",
  "southern-beaches-cruise": "sailing",
  "little-venice-agios-stefanos-cruise": "little-venice",
  "mykonos-beach-break": "elia",
  "mykonos-souvlaki-experience": "food",
  "mykonos-cooking-class": "food",
  "mykonian-farm-and-monastery": "ano-mera",
  "panoramic-mykonos-4x4": "countryside",
  "private-mykonos-island-and-walking": "private",
  "private-vehicle-half-day": "private",
  "private-ancient-delos": "delos",
  "grand-tour-of-mykonos": "ano-mera",
  "private-guided-half-day": "windmills",
  "executive-wine-tasting": "food",
  "armenistis-lighthouse": "lighthouse",
};

export function getExcursionImage(slug: string): SiteImage {
  return pick(excursionImageKeys[slug] ?? "windmills");
}

export const excursionsHubImage = pick("windmills");

const guideImageKeys: Record<string, string> = {
  "mykonos-cruise-port": "cruise-port",
  "mykonos-in-one-day": "hero-home",
  "mykonos-without-an-excursion": "mykonos-town",
  "mykonos-for-first-time-visitors": "windmills",
  "mykonos-for-families": "family",
  "mykonos-for-limited-mobility": "harbour",
  "mykonos-short-port-call": "walking",
  "mykonos-long-port-call": "sailing",
  "mykonos-tender-port-guide": "cruise-port",
  "mykonos-return-to-ship-guide": "harbour",
  "mykonos-heat-and-wind-guide": "countryside",
  "mykonos-boat-tour-planning": "sailing",
  "mykonos-town": "mykonos-town",
  "little-venice": "little-venice",
  "mykonos-windmills": "windmills",
  "paraportiani-church": "paraportiani",
  "ano-mera": "ano-mera",
  "panagia-tourliani-monastery": "ano-mera",
  "armenistis-lighthouse": "lighthouse",
  "mykonos-beaches": "beach",
  "elia-beach": "elia",
  "agios-stefanos": "beach",
  "delos-from-mykonos": "delos",
  "rhenia-island": "rhenia",
  "mykonos-food-guide": "food",
  "mykonos-farm-experiences": "countryside",
  "best-mykonos-shore-excursions": "compare",
  "best-mykonos-tours-for-short-port-calls": "walking",
  "best-mykonos-tours-for-long-port-calls": "sailing",
  "best-private-mykonos-tours": "private",
  "best-mykonos-food-tours": "food",
  "best-mykonos-beach-excursions": "beach",
  "best-way-to-see-mykonos-in-one-day": "hero-home",
  "your-day-ashore": "windmills",
  "port-guide": "cruise-port",
  "cruise-planner": "compare",
};

const comparisonImageKeys: Record<string, string> = {
  "compare-mykonos-shore-excursions": "compare",
  "mykonos-town-vs-island-tour": "mykonos-town",
  "mykonos-vs-delos-for-cruise-passengers": "delos",
  "delos-tour-vs-delos-and-rhenia": "rhenia",
  "mykonos-beach-break-vs-boat-cruise": "beach",
  "mykonos-private-vs-group-tour": "private",
  "authentic-mykonos-vs-highlights-tour": "countryside",
  "mykonos-island-tours-compared": "ano-mera",
};

export function getComparisonImage(slug: string): SiteImage {
  return pick(comparisonImageKeys[slug] ?? "compare");
}

export function getGuideImage(key: string): SiteImage {
  const normalized = key.replace(/^\//, "");
  return pick(guideImageKeys[normalized] ?? normalized);
}

export function getHighlightImage(slug: string): SiteImage {
  return getGuideImage(slug);
}

export function getHotelImage(): SiteImage {
  return siteImages.ogDefault;
}

export function getTransferImage(): SiteImage {
  return pick("cruise-port");
}
