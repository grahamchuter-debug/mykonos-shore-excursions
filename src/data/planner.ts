/**
 * Mykonos day-ashore planner — matches time, tender risk, mobility and preference
 * to town/island, Delos, beach, food or private options without inventing fares or berths.
 */

export type HoursBand = "under-4" | "4-6" | "6-plus";

export type TenderOrDock = "tender" | "dock" | "unknown";

export type PlannerPreference =
  | "town-island"
  | "delos"
  | "beaches"
  | "food"
  | "private"
  | "unsure";

export type WalkingTolerance = "easy" | "moderate" | "active";

export type GuidedPreference = "guided" | "private" | "independent" | "either";

export interface PlannerInput {
  /** Numeric usable hours ashore, or a coarse band when exact times are unknown. */
  availableHours: number | HoursBand;
  tenderOrDock: TenderOrDock;
  firstVisit: boolean;
  preference: PlannerPreference;
  swimmingInterest: boolean;
  walkingTolerance: WalkingTolerance;
  limitedMobility: boolean;
  familyTravel: boolean;
  guidedPreference: GuidedPreference;
  comfortWithFixedBoat: boolean;
  stayCloseToPort: boolean;
  foodInterest: boolean;
}

export interface PlannerRecommendation {
  title: string;
  href: string;
  summary: string;
}

export interface PlannerResult {
  recommended: PlannerRecommendation;
  alternative: PlannerRecommendation;
  durationGuidance: string;
  keyTimingConcern: string;
  whyMatches: string[];
  optionalAddon?: PlannerRecommendation;
}

export const INTEREST_OPTIONS = [
  {
    id: "town-island" as const,
    label: "Town & island highlights",
    description: "Chora, windmills, Ano Mera and a flexible half-day overview.",
  },
  {
    id: "delos" as const,
    label: "Ancient Delos",
    description: "Boat to the sacred archaeological island when timings align.",
  },
  {
    id: "beaches" as const,
    label: "Beaches & sailing",
    description: "Southern beaches, coastal cruises or a simpler beach break.",
  },
  {
    id: "food" as const,
    label: "Food & local life",
    description: "Cooking classes, farms and quieter inland Mykonos.",
  },
  {
    id: "private" as const,
    label: "Private touring",
    description: "Private guide, vehicle or combined island-and-walking day.",
  },
  {
    id: "unsure" as const,
    label: "Not sure yet",
    description: "We will favour the most flexible cruise-day fit for your hours.",
  },
] as const;

const EXCLUSIVE: PlannerRecommendation = {
  title: "Exclusive Mykonos Old and New",
  href: "/excursions/exclusive-mykonos-old-and-new",
  summary:
    "About four hours combining iconic Mykonos Town landmarks with inland island context — our Editor’s Choice for many first visits.",
};

const WALKING: PlannerRecommendation = {
  title: "Mykonos Town Walking Discovery",
  href: "/excursions/mykonos-town-walking-discovery",
  summary:
    "About two hours of guided Chora context — windmills, Little Venice and pedestrian lanes without leaving town.",
};

const DELOS: PlannerRecommendation = {
  title: "Ancient Delos",
  href: "/excursions/ancient-delos",
  summary:
    "Boat to Delos for a focused archaeology day — memorable when published return times clearly fit your ship.",
};

const SOUTHERN: PlannerRecommendation = {
  title: "Cruise to the Southern Beaches of Mykonos",
  href: "/excursions/southern-beaches-cruise",
  summary:
    "A longer water-and-beach day with swimming stops — best when your call comfortably covers about six hours.",
};

const BEACH_BREAK: PlannerRecommendation = {
  title: "Mykonos Beach Break",
  href: "/excursions/mykonos-beach-break",
  summary:
    "Organised transfer to Elia Beach in about four hours — simpler than a full coastal sailing.",
};

const SOUVLAKI: PlannerRecommendation = {
  title: "Mykonos Souvlaki Experience",
  href: "/excursions/mykonos-souvlaki-experience",
  summary:
    "A compact farm cooking class with lunch in about three hours — approachable food focus for a cruise day.",
};

const PRIVATE_WALKING: PlannerRecommendation = {
  title: "Private Mykonos Island and Walking Tour",
  href: "/excursions/private-mykonos-island-and-walking",
  summary:
    "Private half-day balance of inland Mykonos and a guided Chora walk — strong personal-pace option.",
};

const PORT_GUIDE_ADDON: PlannerRecommendation = {
  title: "Mykonos cruise port & tender guide",
  href: "/port-guide",
  summary:
    "New Port and Old Port context, tender uncertainty, meeting points and return planning before you commit to a fixed sailing.",
};

const TOWN_ADDON: PlannerRecommendation = {
  title: "Mykonos Town guide",
  href: "/mykonos-town",
  summary:
    "Windmills, Little Venice and pedestrian-lane practicality if you keep residual time in Chora.",
};

function resolveHours(availableHours: number | HoursBand): {
  band: HoursBand;
  numeric: number | null;
} {
  if (typeof availableHours === "number") {
    if (availableHours < 4) return { band: "under-4", numeric: availableHours };
    if (availableHours < 6) return { band: "4-6", numeric: availableHours };
    return { band: "6-plus", numeric: availableHours };
  }
  const midpoint: Record<HoursBand, number> = {
    "under-4": 3,
    "4-6": 5,
    "6-plus": 7,
  };
  return { band: availableHours, numeric: midpoint[availableHours] };
}

function isTimeTooShortForLongBoat(band: HoursBand, numeric: number | null): boolean {
  if (band === "under-4" || band === "4-6") return true;
  if (numeric !== null && numeric < 6) return true;
  return false;
}

export function canRecommendDelos(input: PlannerInput): boolean {
  const { band, numeric } = resolveHours(input.availableHours);

  if (band === "under-4") return false;
  if (input.limitedMobility) return false;
  if (input.walkingTolerance === "easy") return false;
  if (!input.comfortWithFixedBoat) return false;
  if (input.stayCloseToPort) return false;
  if (input.tenderOrDock === "tender" && band !== "6-plus") return false;
  if (input.tenderOrDock === "tender" && numeric !== null && numeric < 6.5) return false;
  if (isTimeTooShortForLongBoat(band, numeric) && band !== "4-6") {
    // 4-6 can still attempt Delos (~5h) if docked and comfortable with boats
  }
  if (band === "4-6" && input.tenderOrDock === "tender") return false;
  return true;
}

export function canRecommendLongSailing(input: PlannerInput): boolean {
  const { band, numeric } = resolveHours(input.availableHours);

  if (isTimeTooShortForLongBoat(band, numeric)) return false;
  if (input.limitedMobility) return false;
  if (!input.comfortWithFixedBoat) return false;
  if (!input.swimmingInterest) return false;
  if (input.stayCloseToPort) return false;
  if (input.tenderOrDock === "tender" && numeric !== null && numeric < 7) return false;
  return true;
}

function timingConcern(input: PlannerInput, band: HoursBand): string {
  if (input.tenderOrDock === "tender") {
    return "Confirm the ship’s tender instructions, last tender and all-aboard before joining any fixed boat check-in or travelling independently from town.";
  }
  if (input.tenderOrDock === "unknown") {
    return "Some Mykonos calls tender; others use different berthing arrangements. Confirm whether you dock or tender, and build buffer before any fixed-schedule excursion.";
  }
  if (band === "under-4") {
    return "A short call favours Town Walking Discovery or a concise private half-day — avoid Delos and long sailings.";
  }
  if (band === "6-plus" && (input.preference === "delos" || input.preference === "beaches")) {
    return "Even on a long call, verify published boat departure and return times against your all-aboard before booking.";
  }
  return "Plan backwards from all-aboard (earlier than published departure) and keep a conservative return buffer.";
}

function durationGuidanceFor(
  choice:
    | "exclusive"
    | "walking"
    | "delos"
    | "southern"
    | "beach-break"
    | "souvlaki"
    | "private",
  band: HoursBand,
  input: PlannerInput,
): string {
  switch (choice) {
    case "walking":
      return "About two hours guided in Mykonos Town — useful on short calls or when you want residual free time in Chora.";
    case "delos":
      return "About five hours including boat time — only book when confirmed sailing and return clearly fit your ship and tender schedule.";
    case "southern":
      return "About six hours on a fixed coastal sailing — treat it as a full port-day commitment once check-in and return buffers are included.";
    case "beach-break":
      return "About four hours to Elia Beach and back — simpler than a long sailing, but still confirm return logistics.";
    case "souvlaki":
      return "About three hours with lunch included — leaves more of the port day free than a six-hour boat experience.";
    case "private":
      return "About three and a half hours privately — confirm pickup relative to your landing and keep all-aboard visible to the operator.";
    case "exclusive":
    default:
      if (band === "under-4") {
        return "Exclusive Old and New is listed at about four hours; on a very short call, prefer Town Walking Discovery at about two hours.";
      }
      if (input.tenderOrDock === "tender") {
        return "About four hours, plus tender time — usually easier to fit than Delos or a six-hour sailing.";
      }
      return "About four hours, leaving more of the port day free than longer boat or Delos products.";
  }
}

/**
 * Editorial cruise-day matching for Mykonos.
 * Editor’s Choice is not always the recommendation — short calls, Delos, beaches,
 * food and private preferences can lead elsewhere.
 */
export function generateMykonosPlan(input: PlannerInput): PlannerResult {
  const { band } = resolveHours(input.availableHours);
  const whyMatches: string[] = [];

  let recommended: PlannerRecommendation;
  let alternative: PlannerRecommendation;
  let choice:
    | "exclusive"
    | "walking"
    | "delos"
    | "southern"
    | "beach-break"
    | "souvlaki"
    | "private";

  const wantsClose =
    input.stayCloseToPort ||
    input.guidedPreference === "independent" ||
    band === "under-4";

  // Limited mobility: avoid moderate town circuits and Delos uneven terrain as lead picks
  if (input.limitedMobility) {
    choice = "souvlaki";
    recommended = SOUVLAKI;
    alternative = BEACH_BREAK;
    whyMatches.push(
      "Limited mobility makes pedestrian Chora circuits and Delos archaeology a poor default — a shorter food experience or beach transfer is usually gentler, though access still varies by product.",
    );
    whyMatches.push(
      "Confirm boarding, vehicle entry and ground conditions with the supplier before booking; many Mykonos products are not wheelchair accessible.",
    );
  } else if (
    (input.preference === "private" || input.guidedPreference === "private") &&
    !wantsClose
  ) {
    choice = "private";
    recommended = PRIVATE_WALKING;
    alternative =
      input.preference === "delos" && canRecommendDelos(input) ? DELOS : EXCLUSIVE;
    whyMatches.push(
      "A private island-and-walking format gives personal pacing while still covering inland Mykonos and Chora highlights.",
    );
  } else if (
    (wantsClose || input.preference === "town-island") &&
    (band === "under-4" || input.stayCloseToPort)
  ) {
    choice = "walking";
    recommended = WALKING;
    alternative = input.foodInterest ? SOUVLAKI : EXCLUSIVE;
    whyMatches.push(
      "A short call or a preference to stay close to port favours guided Mykonos Town walking over Delos or long sailings.",
    );
    if (band === "under-4") {
      whyMatches.push("Two hours guided leaves margin on a tight port day.");
    }
  } else if (input.preference === "delos" && canRecommendDelos(input)) {
    choice = "delos";
    recommended = DELOS;
    alternative = canRecommendLongSailing(input) ? SOUTHERN : EXCLUSIVE;
    whyMatches.push(
      "Archaeology is the clearer priority and your hours, walking tolerance and boat comfort support a Delos day.",
    );
    whyMatches.push(
      "Shade is limited and terrain is uneven — carry water and confirm admission arrangements on the product page.",
    );
  } else if (input.preference === "delos" && !canRecommendDelos(input)) {
    choice = input.stayCloseToPort || band === "4-6" ? "walking" : "exclusive";
    // Prefer town walking when Delos is ruled out on mid-length calls or stay-close preference;
    // Exclusive remains available when hours are long but other Delos constraints failed.
    if (band === "6-plus" && !input.stayCloseToPort) {
      choice = "exclusive";
    }
    recommended = choice === "walking" ? WALKING : EXCLUSIVE;
    alternative = SOUVLAKI;
    whyMatches.push(
      "Delos is appealing, but tender timing, walking tolerance, mobility or fixed-boat comfort rules it out as a safe recommendation today.",
    );
  } else if (
    input.preference === "beaches" &&
    canRecommendLongSailing(input) &&
    input.swimmingInterest
  ) {
    choice = "southern";
    recommended = SOUTHERN;
    alternative = BEACH_BREAK;
    whyMatches.push(
      "Your call looks long enough for a fixed beach sailing and swimming is a clear priority.",
    );
  } else if (input.preference === "beaches") {
    choice = "beach-break";
    recommended = BEACH_BREAK;
    alternative = input.firstVisit ? EXCLUSIVE : WALKING;
    whyMatches.push(
      "Beach interest is clear, but a full southern sailing is not the safest fit for your hours or constraints — a simpler beach break is the better cruise-day match.",
    );
  } else if (input.preference === "food" || (input.foodInterest && !input.firstVisit)) {
    choice = "souvlaki";
    recommended = SOUVLAKI;
    alternative = EXCLUSIVE;
    whyMatches.push(
      "Food and local hosting are the stronger fit — a compact cooking class fits more cruise days than a long sailing.",
    );
  } else if (
    input.preference === "private" ||
    input.guidedPreference === "private"
  ) {
    choice = "private";
    recommended = PRIVATE_WALKING;
    alternative = WALKING;
    whyMatches.push(
      "Private pacing is the priority — island driving paired with a Chora walk is the strongest half-day balance.",
    );
  } else {
    // Default / unsure / town-island — short calls already handled above via wantsClose
    if (input.stayCloseToPort) {
      choice = "walking";
      recommended = WALKING;
      alternative = SOUVLAKI;
      whyMatches.push(
        "A stay-close preference makes Town Walking Discovery the clearest guided fit.",
      );
    } else {
      choice = "exclusive";
      recommended = EXCLUSIVE;
      if (canRecommendDelos(input) && input.preference === "unsure" && !input.firstVisit) {
        alternative = DELOS;
      } else if (canRecommendLongSailing(input) && input.swimmingInterest) {
        alternative = SOUTHERN;
      } else if (input.foodInterest) {
        alternative = SOUVLAKI;
      } else {
        alternative = WALKING;
      }

      if (input.firstVisit) {
        whyMatches.push(
          "For a first visit, Exclusive Mykonos Old and New covers town icons and inland island life without consuming the entire port day.",
        );
      } else {
        whyMatches.push(
          "Island highlights remain a flexible all-round fit when you want more than Chora alone.",
        );
      }
      if (band === "4-6") {
        whyMatches.push(
          "Your available hours favour a three-to-four-hour format over Delos-plus-boat or a six-hour sailing.",
        );
      }
    }
  }

  if (input.walkingTolerance === "easy" && (choice === "exclusive" || choice === "delos")) {
    whyMatches.push(
      "Even with an easy walking preference, expect some uneven paving in town or on site — discuss pacing with the supplier.",
    );
  }

  if (input.familyTravel && (choice === "delos" || choice === "southern")) {
    whyMatches.push(
      "Travelling with family: confirm heat tolerance, swimming confidence and any age guidance on the product page.",
    );
  }

  if (whyMatches.length === 0) {
    whyMatches.push(
      "This option best balances Mykonos’s character with a realistic cruise-day return.",
    );
  }

  const optionalAddon =
    input.tenderOrDock !== "dock" || choice === "delos" || choice === "southern"
      ? PORT_GUIDE_ADDON
      : TOWN_ADDON;

  return {
    recommended,
    alternative,
    durationGuidance: durationGuidanceFor(choice, band, input),
    keyTimingConcern: timingConcern(input, band),
    whyMatches,
    optionalAddon,
  };
}
