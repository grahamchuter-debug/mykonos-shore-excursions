export const cruisePositioning = {
  enabled: true,
  eyebrow: "Designed for Cruise Passengers",
  message: "Helping cruise passengers make every hour ashore count.",
  showDayAshoreSection: true,
  activeVariant: "A" as "A" | "B",
  variants: {
    A: {
      eyebrow: "Designed for Cruise Passengers",
      message: "Helping cruise passengers make every hour ashore count.",
    },
    B: {
      eyebrow: "Built Around Your Port Call",
      message:
        "Clear choices for Mykonos Town, Delos, beaches and private touring — timed for your day ashore.",
    },
  },
} as const;

export const dayAshoreIntro =
  "The essentials cruise passengers should know before exploring Mykonos.";

export function getCruiseTrustMessage(variant?: "A" | "B"): string {
  const key = variant ?? cruisePositioning.activeVariant;
  return cruisePositioning.variants[key].message;
}

export type DayAshoreIcon =
  | "clock"
  | "route"
  | "walk"
  | "sunrise"
  | "viewpoint"
  | "food";

export interface DayAshoreItem {
  id: string;
  title: string;
  body: string;
  icon: DayAshoreIcon;
}

export const dayAshoreItems: DayAshoreItem[] = [
  {
    id: "time-in-port",
    title: "Typical time in port",
    body: "Mykonos port calls vary considerably, and some ships may use tender services. Confirm your actual arrival and all-aboard time before choosing Delos or a longer sailing.",
    icon: "clock",
  },
  {
    id: "excursion-length",
    title: "Ideal excursion length",
    body: "A four-hour island tour usually leaves time for Mykonos Town, while six-hour boat and beach experiences may use most of the port day.",
    icon: "route",
  },
  {
    id: "walking",
    title: "Walking level",
    body: "Moderate. Mykonos Town has narrow pedestrian lanes, steps, uneven surfaces and limited shade.",
    icon: "walk",
  },
  {
    id: "early-stop",
    title: "Best early stop",
    body: "Explore the windmills, Little Venice and quieter Old Town lanes earlier where possible, before peak crowds and stronger afternoon heat.",
    icon: "sunrise",
  },
  {
    id: "do-not-miss",
    title: "Do not miss",
    body: "The contrast between Mykonos Town’s whitewashed streets and the less-visited inland landscapes around Ano Mera.",
    icon: "viewpoint",
  },
  {
    id: "local-flavour",
    title: "Local flavour",
    body: "Look for kopanisti cheese, louza, local pastries or a Greek lunch away from the busiest waterfront restaurants.",
    icon: "food",
  },
];
