/**
 * Editorial badge hierarchy for World 2.0 Mykonos.
 * Signature Tour is reserved and currently disabled — do not display it.
 */
export type EditorialBadge =
  | "signature-tour"
  | "editors-choice"
  | "best-first-time"
  | "best-authentic"
  | "best-short-call"
  | "best-history"
  | "best-history-sailing"
  | "best-beach-day"
  | "best-sailing"
  | "best-coastal"
  | "best-beach-break"
  | "best-food"
  | "best-premium-food"
  | "best-local-life"
  | "best-active"
  | "best-private"
  | "best-private-flexible"
  | "best-private-delos"
  | "best-value"
  | "best-repeat"
  | "best-long-call";

export const editorialBadgeLabels: Record<EditorialBadge, string> = {
  "signature-tour": "Signature Tour",
  "editors-choice": "Editor's Choice",
  "best-first-time": "Best for First-Time Visitors",
  "best-authentic": "Best Authentic Experience",
  "best-short-call": "Best Short Port Call",
  "best-history": "Best for History",
  "best-history-sailing": "Best History and Sailing Combination",
  "best-beach-day": "Best Beach Day",
  "best-sailing": "Best Sailing Experience",
  "best-coastal": "Best Shorter Coastal Experience",
  "best-beach-break": "Best Beach Break",
  "best-food": "Best for Food Lovers",
  "best-premium-food": "Best Premium Food Experience",
  "best-local-life": "Best Local Life Experience",
  "best-active": "Best Active Adventure",
  "best-private": "Best Private Option",
  "best-private-flexible": "Best Private Flexible Option",
  "best-private-delos": "Best Private Delos Option",
  "best-value": "Best Value",
  "best-repeat": "Best for Repeat Visitors",
  "best-long-call": "Best for Longer Port Calls",
};

/** Badges safe to show on customer-facing cards while Signature Tour is disabled. */
export function isPublicBadge(badge: EditorialBadge | undefined): boolean {
  return Boolean(badge) && badge !== "signature-tour";
}
