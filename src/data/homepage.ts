import type { FAQ } from "./types";

export const homepageTagline = "Mykonos Shore Excursions";

export const destinationLine =
  "Whitewashed lanes, Aegean light and more than the famous waterfront.";

export const homepageIntro =
  "Compare Mykonos shore excursions designed around your time in port, from Old Town and island highlights to ancient Delos, beach cruises, food experiences and private touring.";

export const inspirationIntro =
  "Mykonos rewards cruise passengers who choose deliberately: town and island highlights, the sacred island of Delos, a beach or sailing day, food and farms, or a private pace — not a nightlife checklist.";

export const experiencePaths = [
  {
    id: "essentials",
    eyebrow: "Mykonos Essentials",
    title: "Town, Windmills and Island Highlights",
    description:
      "Combine Mykonos Town with beaches, viewpoints and inland island life for the clearest first-time overview.",
    who: "First-time visitors · standard port calls · photography",
    time: "About 4 hours",
    pace: "Moderate walking in town lanes and at scenic stops",
    bestFor: [
      "First visits",
      "Standard port calls",
      "Photography",
      "Visitors wanting more than Mykonos Town alone",
    ],
    planningNote:
      "A four-hour island highlights format usually leaves residual time for town atmosphere if your call allows.",
    guideHref: "/excursions/exclusive-mykonos-old-and-new",
    secondaryHrefs: [
      { label: "Compare shore excursions", href: "/compare-mykonos-shore-excursions" },
      { label: "Mykonos Town guide", href: "/mykonos-town" },
    ],
    imageKey: "windmills",
  },
  {
    id: "delos",
    eyebrow: "Ancient Delos",
    title: "Mythology, Archaeology and the Sacred Island",
    description:
      "Travel by boat to one of Greece’s most important archaeological sites, subject to sailing schedules and sea conditions.",
    who: "History lovers · archaeology · longer calls",
    time: "About 5 hours",
    pace: "Moderate walking on uneven archaeological terrain",
    bestFor: [
      "History lovers",
      "Archaeology",
      "Repeat Greek-island visitors",
      "Longer calls",
    ],
    planningNote:
      "Boat schedules, shade, uneven ground and return timing must fit your all-aboard before you commit.",
    guideHref: "/excursions/ancient-delos",
    secondaryHrefs: [
      { label: "Delos from Mykonos", href: "/delos-from-mykonos" },
      { label: "Mykonos vs Delos", href: "/mykonos-vs-delos-for-cruise-passengers" },
    ],
    imageKey: "delos",
  },
  {
    id: "beaches",
    eyebrow: "Beaches and Sailing",
    title: "Aegean Water, Southern Beaches and Rhenia",
    description:
      "Choose a beach transfer or sailing experience when swimming and time on the water matter more than conventional sightseeing.",
    who: "Warmer months · longer calls · relaxed travellers",
    time: "About 4–6+ hours depending on product",
    pace: "Easy to moderate; swimming ability matters on boat stops",
    bestFor: [
      "Warmer months",
      "Longer calls",
      "Relaxed travellers",
      "Families where product conditions allow",
    ],
    planningNote:
      "Longer sailings use most of the port day — confirm duration and return against your ship.",
    guideHref: "/excursions/southern-beaches-cruise",
    secondaryHrefs: [
      { label: "Beach break vs boat cruise", href: "/mykonos-beach-break-vs-boat-cruise" },
      { label: "Mykonos beaches guide", href: "/mykonos-beaches" },
    ],
    imageKey: "beach",
  },
  {
    id: "food",
    eyebrow: "Food and Local Life",
    title: "Farms, Cooking and Authentic Mykonos",
    description:
      "Discover the quieter side of Mykonos through food, Ano Mera, farming traditions and local hosts.",
    who: "Food lovers · repeat visitors · cultural immersion",
    time: "About 3–5 hours",
    pace: "Easy to moderate depending on farm or cooking format",
    bestFor: [
      "Food lovers",
      "Repeat visitors",
      "Cultural immersion",
      "Visitors avoiding the busiest waterfront areas",
    ],
    planningNote:
      "Food experiences trade postcard waterfront time for a quieter inland day — choose deliberately.",
    guideHref: "/excursions/mykonos-souvlaki-experience",
    secondaryHrefs: [
      { label: "Food guide", href: "/mykonos-food-guide" },
      { label: "Farm experiences", href: "/mykonos-farm-experiences" },
    ],
    imageKey: "food",
  },
  {
    id: "private",
    eyebrow: "Private Mykonos",
    title: "Your Island, Your Pace",
    description:
      "Choose a private guide, vehicle or combined walking-and-driving experience for a more personal day.",
    who: "Families · couples · small parties · flexibility",
    time: "About 3.5–4 hours for typical half-day formats",
    pace: "Customisable within published product constraints",
    bestFor: [
      "Families",
      "Couples",
      "Small parties",
      "Limited time",
      "Flexibility",
    ],
    planningNote:
      "Clarify whether you need a private guide, a private vehicle, or both — they are not the same product.",
    guideHref: "/excursions/private-mykonos-island-and-walking",
    secondaryHrefs: [
      { label: "Private vs group", href: "/mykonos-private-vs-group-tour" },
      { label: "Best private tours", href: "/best-private-mykonos-tours" },
    ],
    imageKey: "private",
  },
  {
    id: "town-short",
    eyebrow: "Mykonos Town in a Few Hours",
    title: "An Easy Day Close to Port",
    description:
      "Focus on the windmills, Little Venice, Paraportiani and pedestrian lanes when time is limited.",
    who: "Short calls · independent visitors · stay close to ship",
    time: "About 2 hours guided, or flexible independent time",
    pace: "Moderate walking on uneven lanes and steps",
    bestFor: [
      "Short calls",
      "Independent visitors",
      "Passengers wanting to remain closer to the ship",
    ],
    planningNote:
      "Town walking is the strongest guided fit when hours ashore are tight or you prefer not to leave Chora.",
    guideHref: "/excursions/mykonos-town-walking-discovery",
    secondaryHrefs: [
      { label: "Short port call guide", href: "/mykonos-short-port-call" },
      { label: "Without an excursion", href: "/mykonos-without-an-excursion" },
    ],
    imageKey: "mykonos-town",
  },
] as const;

export const visitorTypes = [
  {
    id: "first-time",
    label: "First-time visitors",
    shortLabel: "First visit",
    description:
      "Start with Exclusive Mykonos Old and New unless your timings clearly favour Town walking or Delos.",
    href: "/mykonos-for-first-time-visitors",
    cta: "First-time guide",
  },
  {
    id: "families",
    label: "Travelling with family",
    shortLabel: "Families",
    description:
      "Check walking conditions in town lanes, swimming requirements on boat stops, and heat planning for children.",
    href: "/mykonos-for-families",
    cta: "Family planning",
  },
  {
    id: "short-call",
    label: "Shorter port call",
    shortLabel: "Short call",
    description:
      "Favour Town Walking Discovery or a concise private half-day over Delos and long sailings.",
    href: "/mykonos-short-port-call",
    cta: "Short-call advice",
  },
] as const;

export const coreSections = [
  {
    number: "01",
    title: "Compare Mykonos excursions",
    description: "Island highlights, Town, Delos, beach days and private touring.",
    href: "/compare-mykonos-shore-excursions",
  },
  {
    number: "02",
    title: "Port and tender guide",
    description: "New Port, Old Port context, tender uncertainty and return planning.",
    href: "/mykonos-cruise-port",
  },
  {
    number: "03",
    title: "Cruise planner",
    description: "Match time ashore, mobility and preferences to an experience.",
    href: "/cruise-planner",
  },
  {
    number: "04",
    title: "Town or island tour?",
    description: "Stay in Chora or see Ano Mera and the wider island.",
    href: "/mykonos-town-vs-island-tour",
  },
] as const;

export const honestAdvice = [
  {
    title: "Island highlights for most first visits",
    body: "Exclusive Mykonos Old and New is our Editor’s Choice because it balances iconic town imagery with inland island context in a format that fits many port calls.",
  },
  {
    title: "Town walking for short calls",
    body: "When hours are limited, Mykonos Town Walking Discovery keeps you close to Chora without committing the day to a boat schedule.",
  },
  {
    title: "Delos needs schedule honesty",
    body: "Ancient Delos is extraordinary archaeology — and a boat-dependent day with limited shade. Only choose it when return timing clearly works.",
  },
  {
    title: "Beach days consume the clock",
    body: "Southern sailings and longer coastal cruises can be wonderful on a long call. On a tight day, prefer a shorter beach break or stay in town.",
  },
] as const;

export function getHomepageFaqs(): FAQ[] {
  return [
    {
      question: "What is the best Mykonos shore excursion for first-time visitors?",
      answer:
        "Our Editor’s Choice is Exclusive Mykonos Old and New — roughly four hours combining recognisable Mykonos Town landmarks with inland island context. Choose Town Walking Discovery on a short call, or Ancient Delos when archaeology is the clear priority and timings fit.",
    },
    {
      question: "Is Mykonos a tender port?",
      answer:
        "Some cruise calls involve tendering; others use different berthing arrangements around the New Port or harbour context. Confirm your ship’s instructions and final tender or all-aboard time before independent exploring or fixed boat departures.",
    },
    {
      question: "Should I stay in Mykonos Town or take an island tour?",
      answer:
        "Stay in town for windmills, Little Venice and pedestrian atmosphere on a short call. Choose an island highlights tour when you want Ano Mera, viewpoints and more than the famous waterfront in one organised half-day.",
    },
    {
      question: "Can I visit Delos during a cruise call?",
      answer:
        "Yes, via organised boat excursions, provided published departure and return times align with your ship. Delos is not a casual walk from the cruise landing — weather, admission arrangements and uneven terrain all matter.",
    },
  ];
}
