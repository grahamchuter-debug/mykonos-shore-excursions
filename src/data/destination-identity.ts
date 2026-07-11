/**
 * World 2.0 destination identity — Mykonos.
 * Logo concept: restrained windmill sail forming a minimal M.
 */
export type LogoConcept = "windmill-m" | "harbour-arch" | "cycladic-wall";
export type LogoVariant = "full" | "compact" | "mark";
export type LogoTone = "default" | "on-dark";

export const destinationIdentity = {
  destination: "Mykonos",
  descriptor: "Shore Excursions",
  strapline: "Beyond the Whitewashed Lanes",
  accessibleName: "Mykonos Shore Excursions",
  accent: "aegean-blue" as const,
  logoConcept: "windmill-m" as LogoConcept,
  iconStyle: "windmill-m" as const,
} as const;
