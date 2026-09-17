"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  INTEREST_OPTIONS,
  generateMykonosPlan,
  type GuidedPreference,
  type HoursBand,
  type PlannerInput,
  type PlannerResult,
  type TenderOrDock,
  type WalkingTolerance,
} from "@/data/planner";
import { analyticsEvents, trackEvent } from "@/lib/analytics";
import { getScheduleEntries } from "@/data/schedules";
import { getEntriesForDate } from "@/lib/schedule-utils";
import type { ScheduleEntry } from "@/data/types";

const HOURS_OPTIONS: { value: HoursBand; label: string }[] = [
  { value: "under-4", label: "Under 4 hours usable ashore" },
  { value: "4-6", label: "About 4–6 hours" },
  { value: "6-plus", label: "6+ hours" },
];

const TENDER_OPTIONS: { value: TenderOrDock; label: string }[] = [
  { value: "dock", label: "Dock / berth (as far as you know)" },
  { value: "tender", label: "Tender expected" },
  { value: "unknown", label: "Not sure yet" },
];

const WALKING_OPTIONS: { value: WalkingTolerance; label: string }[] = [
  { value: "easy", label: "Easy — prefer limited walking" },
  { value: "moderate", label: "Moderate — town lanes and short scenic stops are fine" },
  { value: "active", label: "Active — happy with longer walks and uneven ground" },
];

const GUIDED_OPTIONS: { value: GuidedPreference; label: string }[] = [
  { value: "either", label: "Either guided or private" },
  { value: "guided", label: "Prefer a shared / guided product" },
  { value: "private", label: "Prefer private" },
  { value: "independent", label: "Prefer independent exploring" },
];

const initialInput: PlannerInput = {
  availableHours: "4-6",
  tenderOrDock: "unknown",
  firstVisit: true,
  preference: "unsure",
  swimmingInterest: false,
  walkingTolerance: "moderate",
  limitedMobility: false,
  familyTravel: false,
  guidedPreference: "either",
  comfortWithFixedBoat: true,
  stayCloseToPort: false,
  foodInterest: false,
};

function realTime(value: string | undefined): string {
  const v = (value || "").trim();
  if (!v || v === "00:00" || v === "0:00") return "";
  return v;
}

/** Usable hours from published arrival/departure only — never invent times. */
function usableHoursFromTimes(arrival: string, departure: string): number | null {
  const a = realTime(arrival);
  const d = realTime(departure);
  if (!a || !d) return null;
  const [ah, am] = a.split(":").map(Number);
  const [dh, dm] = d.split(":").map(Number);
  const elapsed = dh * 60 + dm - ah * 60 - am;
  if (!Number.isFinite(elapsed) || elapsed <= 0) return null;
  return Math.max(0, elapsed / 60 - 1.5);
}

export function MykonosCruisePlanner() {
  const schedule = useMemo(() => getScheduleEntries("mykonos"), []);
  const dates = useMemo(() => [...new Set(schedule.map((e) => e.date))].sort(), [schedule]);

  const [callDate, setCallDate] = useState("");
  const [shipName, setShipName] = useState("");
  const [hoursFromSchedule, setHoursFromSchedule] = useState(false);
  const [manualHours, setManualHours] = useState(false);
  const [input, setInput] = useState<PlannerInput>(initialInput);
  const [result, setResult] = useState<PlannerResult | null>(null);

  const shipsOnDate: ScheduleEntry[] = useMemo(() => {
    if (!callDate) return [];
    return getEntriesForDate(schedule, callDate);
  }, [schedule, callDate]);

  function update<K extends keyof PlannerInput>(key: K, value: PlannerInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  function applyShipSelection(date: string, ship: string) {
    setCallDate(date);
    setShipName(ship);
    const matches = getEntriesForDate(schedule, date).filter((e) => e.ship === ship);
    if (matches.length === 1) {
      const hours = usableHoursFromTimes(matches[0].arrival, matches[0].departure);
      if (hours != null) {
        update("availableHours", hours);
        setHoursFromSchedule(true);
        setManualHours(false);
      } else {
        setHoursFromSchedule(false);
        setManualHours(true);
        update("availableHours", "4-6");
      }
    } else {
      setHoursFromSchedule(false);
      setManualHours(true);
      update("availableHours", "4-6");
    }
  }

  function onDateChange(date: string) {
    setCallDate(date);
    setShipName("");
    setResult(null);
    setHoursFromSchedule(false);
    const matches = date ? getEntriesForDate(schedule, date) : [];
    if (matches.length === 1) {
      applyShipSelection(date, matches[0].ship);
    } else if (matches.length === 0) {
      setManualHours(true);
      update("availableHours", "4-6");
    } else {
      setManualHours(false);
      update("availableHours", "4-6");
    }
  }

  function onShipChange(ship: string) {
    if (!callDate) return;
    if (!ship) {
      setShipName("");
      setHoursFromSchedule(false);
      setManualHours(true);
      update("availableHours", "4-6");
      return;
    }
    applyShipSelection(callDate, ship);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const plan = generateMykonosPlan(input);
    setResult(plan);
    trackEvent(analyticsEvents.cruisePlannerRecommendation, {
      recommended: plan.recommended.href,
      preference: input.preference,
      hours: String(input.availableHours),
      tender: input.tenderOrDock,
    });
  }

  const noMatch = Boolean(callDate) && shipsOnDate.length === 0;

  return (
    <div className="mt-10 space-y-10">
      <form onSubmit={onSubmit} className="card-feature space-y-8">
        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Your Mykonos port call
          </legend>
          <p className="text-sm text-volcanic-600">
            Choose a published call date to pre-fill usable hours from real arrival and departure
            times. Berth versus tender is not invented here — tell us what you know below.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-volcanic-700">Port call date</label>
              <input
                type="date"
                value={callDate}
                onChange={(e) => onDateChange(e.target.value)}
                list="mykonos-call-dates"
                className="w-full rounded-lg border border-coastal-100 px-3 py-2 text-sm"
              />
              <datalist id="mykonos-call-dates">
                {dates.map((d) => (
                  <option key={d} value={d} />
                ))}
              </datalist>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-volcanic-700">Ship</label>
              <select
                value={shipName}
                onChange={(e) => onShipChange(e.target.value)}
                disabled={!callDate || shipsOnDate.length === 0}
                className="w-full rounded-lg border border-coastal-100 px-3 py-2 text-sm disabled:bg-gray-50"
              >
                <option value="">
                  {!callDate
                    ? "Choose a date first"
                    : shipsOnDate.length === 0
                      ? "No published match — estimate hours manually"
                      : shipsOnDate.length === 1
                        ? shipsOnDate[0].ship
                        : "Choose your ship"}
                </option>
                {shipsOnDate.map((e) => (
                  <option key={`${e.date}-${e.ship}`} value={e.ship}>
                    {e.ship} ({e.cruiseLine})
                  </option>
                ))}
              </select>
            </div>
          </div>
          {(manualHours || noMatch || !callDate) && (
            <div className="rounded-lg border border-amber-100 bg-amber-50/80 px-3 py-2 text-xs text-amber-950">
              {noMatch
                ? "No published ship for that date — estimate usable hours manually below."
                : manualHours && shipName
                  ? "Published times are incomplete for this call — estimate usable hours manually or confirm with your cruise line."
                  : "Select your date and ship to derive hours from published times, or estimate hours manually."}
            </div>
          )}
          {hoursFromSchedule && typeof input.availableHours === "number" ? (
            <p className="text-sm text-volcanic-700">
              About <strong>{input.availableHours.toFixed(1)} usable hours</strong> from published
              arrival and departure (after a return buffer). Adjust the band below if your cruise
              line times differ.
            </p>
          ) : null}
          <p className="text-xs text-volcanic-500">
            <Link href="/ship-schedules/mykonos" className="font-semibold text-ionian-700 hover:underline">
              Browse Mykonos ship schedules
            </Link>
          </p>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Usable hours ashore
          </legend>
          <p className="text-sm text-volcanic-600">
            Use time after disembarkation and before all-aboard — not the brochure sailing window.
            On tender days, leave extra contingency. Hours are derived from published times only when
            both arrival and departure are known (00:00 is treated as unknown).
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {HOURS_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.availableHours === opt.value ||
                  (typeof input.availableHours === "number" &&
                    ((opt.value === "under-4" && input.availableHours < 4) ||
                      (opt.value === "4-6" && input.availableHours >= 4 && input.availableHours < 6) ||
                      (opt.value === "6-plus" && input.availableHours >= 6)))
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="hours"
                  checked={
                    input.availableHours === opt.value ||
                    (typeof input.availableHours === "number" &&
                      ((opt.value === "under-4" && input.availableHours < 4) ||
                        (opt.value === "4-6" &&
                          input.availableHours >= 4 &&
                          input.availableHours < 6) ||
                        (opt.value === "6-plus" && input.availableHours >= 6)))
                  }
                  onChange={() => {
                    setManualHours(true);
                    setHoursFromSchedule(false);
                    update("availableHours", opt.value);
                  }}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Dock or tender?
          </legend>
          <p className="text-sm text-volcanic-600">
            Published schedules here do not invent berth or terminal fields. Confirm docking versus
            tender with your cruise line.
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {TENDER_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.tenderOrDock === opt.value
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="tender"
                  checked={input.tenderOrDock === opt.value}
                  onChange={() => update("tenderOrDock", opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            What interests you most?
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {INTEREST_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.preference === opt.id
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="preference"
                  checked={input.preference === opt.id}
                  onChange={() => update("preference", opt.id)}
                />
                <span className="font-medium">{opt.label}</span>
                <span className="mt-1 block text-xs text-volcanic-500">{opt.description}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Walking comfort
          </legend>
          <div className="grid gap-2">
            {WALKING_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.walkingTolerance === opt.value
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="walking"
                  checked={input.walkingTolerance === opt.value}
                  onChange={() => update("walkingTolerance", opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Guided or private?
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {GUIDED_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.guidedPreference === opt.value
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="guided"
                  checked={input.guidedPreference === opt.value}
                  onChange={() => update("guidedPreference", opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Other details
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ["firstVisit", "First visit to Mykonos"],
                ["swimmingInterest", "Swimming / beach day interest"],
                ["comfortWithFixedBoat", "Comfortable with fixed boat check-in"],
                ["stayCloseToPort", "Prefer to stay close to port / town"],
                ["foodInterest", "Food and local life interest"],
                ["familyTravel", "Travelling with family"],
                ["limitedMobility", "Limited mobility considerations"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-coastal-100 bg-white px-4 py-3 text-sm text-volcanic-700"
              >
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={Boolean(input[key])}
                  onChange={(e) => update(key, e.target.checked)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button type="submit" className="btn-accent">
          Get Mykonos recommendations
        </button>
      </form>

      {result ? (
        <div className="space-y-6" aria-live="polite">
          <div className="card-feature">
            <p className="section-eyebrow">Recommended</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-volcanic-900">
              {result.recommended.title}
            </h2>
            <p className="mt-3 text-volcanic-700">{result.recommended.summary}</p>
            <p className="mt-4 text-sm text-volcanic-600">
              <strong>Duration guidance:</strong> {result.durationGuidance}
            </p>
            <p className="mt-2 text-sm text-volcanic-600">
              <strong>Timing concern:</strong> {result.keyTimingConcern}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-volcanic-700">
              {result.whyMatches.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <Link href={result.recommended.href} className="btn-accent mt-6 inline-flex">
              View recommended excursion
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="card-feature">
              <p className="section-eyebrow">Alternative</p>
              <h3 className="mt-2 font-display text-xl font-semibold">{result.alternative.title}</h3>
              <p className="mt-2 text-sm text-volcanic-700">{result.alternative.summary}</p>
              <Link
                href={result.alternative.href}
                className="mt-4 inline-block text-sm font-semibold text-ionian-700"
              >
                View alternative →
              </Link>
            </div>
            {result.optionalAddon ? (
              <div className="card-feature">
                <p className="section-eyebrow">Also useful</p>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  {result.optionalAddon.title}
                </h3>
                <p className="mt-2 text-sm text-volcanic-700">{result.optionalAddon.summary}</p>
                <Link
                  href={result.optionalAddon.href}
                  className="mt-4 inline-block text-sm font-semibold text-ionian-700"
                >
                  Read guide →
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
