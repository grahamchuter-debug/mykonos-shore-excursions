"use client";

import { useState, type FormEvent } from "react";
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

export function MykonosCruisePlanner() {
  const [input, setInput] = useState<PlannerInput>(initialInput);
  const [result, setResult] = useState<PlannerResult | null>(null);

  function update<K extends keyof PlannerInput>(key: K, value: PlannerInput[K]) {
    setInput((prev) => ({ ...prev, [key]: value }));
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

  return (
    <div className="mt-10 space-y-10">
      <form onSubmit={onSubmit} className="card-feature space-y-8">
        <fieldset className="space-y-3">
          <legend className="font-display text-lg font-semibold text-volcanic-900">
            Usable hours ashore
          </legend>
          <p className="text-sm text-volcanic-600">
            Use time after disembarkation and before all-aboard — not the brochure sailing window.
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            {HOURS_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm ${
                  input.availableHours === opt.value
                    ? "border-coastal-500 bg-coastal-50 text-coastal-900"
                    : "border-coastal-100 bg-white text-volcanic-700"
                }`}
              >
                <input
                  type="radio"
                  className="sr-only"
                  name="hours"
                  checked={input.availableHours === opt.value}
                  onChange={() => update("availableHours", opt.value)}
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
