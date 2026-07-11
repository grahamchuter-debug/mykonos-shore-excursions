/**
 * Named analytics events for future Signature Tour demand evaluation.
 * Wire these into whatever analytics the network already uses —
 * do not add a new vendor solely for Mykonos.
 *
 * Do not collect unnecessary personal data.
 */

export const analyticsEvents = {
  landTourClick: "mykonos_land_tour_click",
  boatTourClick: "mykonos_boat_tour_click",
  privateTourClick: "mykonos_private_tour_click",
  cruisePlannerRecommendation: "mykonos_cruise_planner_recommendation",
  sharedSmallGroupEnquiry: "mykonos_shared_small_group_enquiry",
  delosInterest: "mykonos_delos_interest",
  beachInterest: "mykonos_beach_interest",
  shipScheduleClick: "mykonos_ship_schedule_click",
  emailInterest: "mykonos_email_interest",
  whatsappInterest: "mykonos_whatsapp_interest",
} as const;

export type AnalyticsEventName =
  (typeof analyticsEvents)[keyof typeof analyticsEvents];

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

/**
 * Lightweight event emitter. No-ops until a network analytics bridge is present.
 * Safe to call from client components and CTA handlers.
 */
export function trackEvent(
  name: AnalyticsEventName,
  payload: AnalyticsPayload = {},
): void {
  if (typeof window === "undefined") return;
  const bridge = (
    window as Window & {
      mykonosAnalytics?: { track: (n: string, p: AnalyticsPayload) => void };
    }
  ).mykonosAnalytics;
  if (bridge?.track) {
    bridge.track(name, payload);
    return;
  }
  // Development visibility only — never send PII.
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug("[mykonos-analytics]", name, payload);
  }
}
