import { EditorialBadge } from "@/components/EditorialBadge";
import { signatureTour } from "@/data/signature-tour";

type SignatureTourBadgeProps = {
  className?: string;
  label?: string;
};

/**
 * Thin wrapper around EditorialBadge for the Signature Tour tier.
 *
 * The Signature Tour is the highest editorial tier — it must NEVER be shown
 * alongside an Editor's Choice badge. While `signatureTour.enabled` is false,
 * this component renders nothing.
 */
export function SignatureTourBadge({ className = "", label }: SignatureTourBadgeProps) {
  if (!signatureTour.enabled) return null;
  return <EditorialBadge badge="signature-tour" label={label} className={className} />;
}
