import type { ScheduleEntry, ShipSchedulePort } from "./types";
import {
  filterEntriesByMonth,
  filterEntriesByYear,
  getMonthsWithEntries,
  type ScheduleYear,
} from "@/lib/schedule-utils";
import mykonosSchedule from "./imported-schedules/mykonos.json";
import {
  FUTURE_2028_SCHEDULE_NOTE,
  PARTIAL_YEAR_SCHEDULE_NOTE,
  SCHEDULE_COVERAGE_NOTE,
} from "./schedule-wording";

const SCHEDULE_FAQS = [
  {
    question: "How accurate are Mykonos cruise ship schedules?",
    answer:
      "Schedules are compiled from published itineraries and updated as new calls are confirmed. Times can change — always confirm with your cruise line before booking excursions.",
  },
  {
    question: "Will my ship berth or tender in Mykonos?",
    answer:
      "It varies by ship, weather and port operations. Published schedules here do not invent berth or terminal assignments — confirm docking versus tender with your cruise line before you sail.",
  },
  {
    question: "Can I visit Delos on a short Mykonos port call?",
    answer:
      "Delos needs enough usable hours after tender or docking delays, plus a firm return buffer. Short or uncertain calls favour Mykonos Town over a fixed boat departure.",
  },
];

const SCHEDULE_TIPS = [
  "Confirm whether your call is tender or berth with your cruise line — do not assume a quay assignment from generic schedules",
  "Build extra contingency on tender days before committing to Delos or fixed boat check-ins",
  "Check how many ships share your Mykonos port day in peak summer",
  "Allow a firm return buffer to the ship, especially when tendering",
];

export const schedulePorts: ShipSchedulePort[] = [
  {
    slug: "mykonos",
    name: "Mykonos",
    country: "Greece",
    seoTitle: "Mykonos Cruise Ship Schedule — Town, Delos & Beach Port Calls",
    metaDescription:
      "Mykonos cruise ship schedule — see which ships call and plan town, Delos and beach shore excursions around published arrival and departure times. Berth vs tender varies — confirm with your cruise line.",
    intro:
      "Mykonos is a Cyclades cruise gateway for town lanes, beaches and Delos day trips. Published times here are indicative; berth versus tender is not invented in this schedule — confirm with your cruise line before booking fixed departures.",
    description:
      "Cyclades cruise gateway — Mykonos Town close to the harbour area, Delos by boat when timings allow, southern beaches further afield. Tender and berth conditions vary.",
    scheduleOverview:
      "Verified calls currently available begin July 2026, with strong 2027 coverage and a validated 2028 itinerary subset. Peak traffic is typically May to September.",
    planningTips: SCHEDULE_TIPS,
    faqs: SCHEDULE_FAQS,
  },
];

export { FUTURE_2028_SCHEDULE_NOTE, PARTIAL_YEAR_SCHEDULE_NOTE, SCHEDULE_COVERAGE_NOTE };

const scheduleData: Record<string, ScheduleEntry[]> = {
  mykonos: mykonosSchedule as ScheduleEntry[],
};

export function getSchedulePortBySlug(slug: string): ShipSchedulePort | undefined {
  return schedulePorts.find((p) => p.slug === slug);
}

export function getAllSchedulePortSlugs(): string[] {
  return schedulePorts.map((p) => p.slug);
}

export function getScheduleEntries(slug: string): ScheduleEntry[] {
  return scheduleData[slug] ?? [];
}

export function getScheduleEntryCount(slug: string): number {
  return getScheduleEntries(slug).length;
}

export function getScheduleEntriesForYear(slug: string, year: ScheduleYear): ScheduleEntry[] {
  return filterEntriesByYear(getScheduleEntries(slug), year);
}

export function getScheduleEntriesForMonth(slug: string, monthKey: string): ScheduleEntry[] {
  return filterEntriesByMonth(getScheduleEntries(slug), monthKey);
}

export function getVerifiedMonthKeys(slug: string): string[] {
  return getMonthsWithEntries(getScheduleEntries(slug));
}

export function searchSchedulesByShip(query: string): { portSlug: string; entries: ScheduleEntry[] }[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results: { portSlug: string; entries: ScheduleEntry[] }[] = [];
  for (const port of schedulePorts) {
    const matches = getScheduleEntries(port.slug).filter(
      (e) => e.ship.toLowerCase().includes(q) || e.cruiseLine.toLowerCase().includes(q),
    );
    if (matches.length) results.push({ portSlug: port.slug, entries: matches });
  }
  return results;
}

export function getTodayTomorrowEntries(slug: string): { today: ScheduleEntry[]; tomorrow: ScheduleEntry[] } {
  const entries = getScheduleEntries(slug);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    today: entries.filter((e) => e.date === fmt(today)),
    tomorrow: entries.filter((e) => e.date === fmt(tomorrow)),
  };
}
