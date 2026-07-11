/**
 * FUTURE SIGNATURE TOUR — Mykonos
 *
 * Disabled at launch. Reserved for a directly arranged, exclusive or
 * genuinely differentiated itinerary commercially controlled by this
 * business and designed around cruise timings.
 *
 * Current SEG affiliate products do not meet that definition.
 * Do not show a customer-facing coming-soon Signature Tour.
 */

import type { EditorialBadge } from "./badges";

export const SIGNATURE_TOUR_PATH = "/signature-tour";

export type BookingMode = "enquiry" | "external" | "direct" | null;

export interface SignatureTourConfig {
  enabled: false;
  status: "research";
  destination: "Mykonos";
  title: string;
  badge: "Signature Tour";
  editorialBadge: EditorialBadge;
  bookingMode: null;
  supplier: null;
  maxGuests: null;
  fixedOperatingCost: null;
  minimumGuests: null;
  workingConcept: string;
  researchThemes: string[];
  commercialQuestion: string;
  developmentNote: string;
}

export const signatureTour: SignatureTourConfig = {
  enabled: false,
  status: "research",
  destination: "Mykonos",
  title: "Mykonos Small-Group Island Highlights",
  badge: "Signature Tour",
  editorialBadge: "signature-tour",
  bookingMode: null,
  supplier: null,
  maxGuests: null,
  fixedOperatingCost: null,
  minimumGuests: null,
  workingConcept: "Mykonos Small-Group Island Highlights",
  researchThemes: [
    "Mykonos Town lanes",
    "Kato Mili windmills",
    "Little Venice",
    "Ano Mera",
    "Panagia Tourliani",
    "viewpoint overlooking Delos",
    "limited free time",
    "cruise-port pickup",
    "six-to-eight guests",
    "private vehicle operated as shared departure",
  ],
  commercialQuestion:
    "Can sufficient passengers be acquired per ship call to cover a fixed private vehicle cost while selling seats at shared-tour prices?",
  developmentNote:
    "A future Signature Tour may use a privately contracted vehicle or guide sold as individual shared seats, subject to demonstrated cruise search and enquiry demand. Do not invent itinerary or pricing.",
};

export function isSignatureTourPublic(): boolean {
  return Boolean(signatureTour.enabled);
}
