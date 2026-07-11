import { signatureTour } from "@/data/signature-tour";

/**
 * Signature Tour homepage feature — reserved for a future Mykonos product.
 * Currently disabled; render nothing so no Signature Tour marketing appears live.
 */
export function SignatureTourFeature() {
  if (!signatureTour.enabled) return null;
  return null;
}
